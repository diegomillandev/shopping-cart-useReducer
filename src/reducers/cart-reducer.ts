import type { IitemCart } from "../types";

export type CartActions =
  | {
      type: "ADD_ITEM";
      payload: { newItemCart: IitemCart };
    }
  | {
      type: "REMOVE_ITEM";
      payload: { id: string };
    }
  | {
      type: "INCREMENT_QUANTITY";
      payload: { id: string };
    }
  | {
      type: "DECREMENT_QUANTITY";
      payload: { id: string };
    };

type CartState = {
  cart: IitemCart[];
  totalItems: number;
  totalAmount: number;
};

const localStorageCart = (): IitemCart[] => {
  const cart = localStorage.getItem("cart");
  return cart ? (JSON.parse(cart) as IitemCart[]) : [];
};

export const initialState: CartState = {
  cart: localStorageCart(),
  totalItems: 0,
  totalAmount: 0,
};

export const cartReducer = (
  state: CartState = initialState,
  action: CartActions
) => {
  if (action.type === "ADD_ITEM") {
    const { newItemCart } = action.payload;
    const { cart } = state;
    const itemIndex = cart.findIndex((item) => item.id === newItemCart.id);

    const updatedCart =
      itemIndex !== -1
        ? cart.map((item, index) =>
            index === itemIndex
              ? { ...item, quantity: item.quantity + newItemCart.quantity }
              : item
          )
        : [...cart, newItemCart];

    return {
      ...state,
      cart: updatedCart,
      totalItems: updatedCart.length,
      totalAmount: state.totalAmount + newItemCart.price * newItemCart.quantity,
    };
  }
  if (action.type === "REMOVE_ITEM") {
    const { id } = action.payload;
    const { cart } = state;
    const cartFiltered = cart.filter((item) => item.id !== id);

    return {
      ...state,
      cart: cartFiltered,
      totalItems: cartFiltered.length,
      totalAmount: cartFiltered.reduce(
        (total, item) => total + item.price * item.quantity,
        0
      ),
    };
  }
  if (action.type === "INCREMENT_QUANTITY") {
    const { id } = action.payload;
    const { cart } = state;
    const updatedCart = cart.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    );

    return {
      ...state,
      cart: updatedCart,
      totalItems: updatedCart.length,
      totalAmount:
        state.totalAmount + updatedCart.find((item) => item.id === id)!.price,
    };
  }
  if (action.type === "DECREMENT_QUANTITY") {
    const { id } = action.payload;
    const { cart } = state;
    const item = cart.find((item) => item.id === id);

    if (!item || item.quantity <= 1) return state;

    const updatedCart = cart.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity - 1 } : item
    );

    return {
      ...state,
      cart: updatedCart,
      totalItems: updatedCart.length,
      totalAmount: state.totalAmount - item.price,
    };
  }
};
