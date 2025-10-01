import type { Dispatch } from "react";
import type { CartActions } from "../reducers/cart-reducer";
import type { IitemCart } from "../types";

interface IitemCartProps {
  item: IitemCart;
  dispatch: Dispatch<CartActions>;
}

export const ItemCart = ({ item, dispatch }: IitemCartProps) => {
  const handleRemoveItem = () => {
    dispatch({ type: "REMOVE_ITEM", payload: { id: item.id } });
  };

  const handleIncreaseQuantity = () => {
    dispatch({ type: "INCREMENT_QUANTITY", payload: { id: item.id } });
  };

  const handleDecreaseQuantity = () => {
    dispatch({ type: "DECREMENT_QUANTITY", payload: { id: item.id } });
  };

  return (
    <div>
      <li className="mb-2 flex justify-between items-center">
        <div className="flex flex-col">
          <span className="font-semibold">{item.name}</span>
          <span className="font-extralight text-sm flex items-center gap-x-1">
            <span>${item.price}</span>
            <span>x</span>
            <span>{item.quantity}</span>
          </span>
        </div>
        <div className="flex items-center gap-x-1">
          <button
            className="bg-orange-500 hover:bg-orange-600 text-white px-1 py-1 rounded cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-400"
            onClick={handleDecreaseQuantity}
            disabled={item.quantity <= 1}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-minus-icon lucide-minus"
            >
              <path d="M5 12h14" />
            </svg>
          </button>
          <button
            className="bg-green-500 hover:bg-green-600 text-white px-1 py-1 rounded cursor-pointer"
            onClick={handleIncreaseQuantity}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-plus-icon lucide-plus"
            >
              <path d="M5 12h14" />
              <path d="M12 5v14" />
            </svg>
          </button>
          <button
            className="bg-red-500 hover:bg-red-600 text-white px-1 py-1 rounded cursor-pointer"
            onClick={handleRemoveItem}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-trash2-icon lucide-trash-2"
            >
              <path d="M10 11v6" />
              <path d="M14 11v6" />
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
              <path d="M3 6h18" />
              <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
            </svg>
          </button>
        </div>
        <span className="font-bold text-blue-500">
          ${(item.price * item.quantity).toFixed(1)}
        </span>
      </li>
    </div>
  );
};
