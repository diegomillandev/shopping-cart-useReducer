import type { Dispatch } from "react";
import type { IitemCart } from "../types";
import { ItemCart } from "./item-cart";
import type { CartActions } from "../reducers/cart-reducer";

interface CartProps {
  cart: IitemCart[] | undefined;
  dispatch: Dispatch<CartActions>;
}

export const Cart = ({ cart, dispatch }: CartProps) => {
  return (
    <div className="bg-slate-700 p-6 rounded text-white mx-2 md:mx-0 flex flex-col">
      <h2 className="text-2xl font-semibold mb-4">Shopping Cart</h2>

      <ul className="flex-grow">
        {cart?.length ? (
          cart.map((item) => (
            <ItemCart key={item.id} item={item} dispatch={dispatch} />
          ))
        ) : (
          <li className="mb-2 font-extralight">Your cart is empty.</li>
        )}
      </ul>

      <p className="text-lg mt-4 text-end">
        Total:{" "}
        <span className="font-bold">
          ${" "}
          {cart
            ?.reduce((acc, item) => acc + item.price * item.quantity, 0)
            .toFixed(2) || "0.00"}
        </span>
      </p>
    </div>
  );
};
