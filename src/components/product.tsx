import type { Dispatch } from "react";
import type { CartActions } from "../reducers/cart-reducer";

type ProductProps = {
  product: {
    id: number;
    name: string;
    price: number;
  };
  dispatch: Dispatch<CartActions>;
};

export const Product = ({ product, dispatch }: ProductProps) => {
  const handleAddToCart = () => {
    dispatch({
      type: "ADD_ITEM",
      payload: {
        newItemCart: {
          id: product.id.toString(),
          name: product.name,
          price: product.price,
          quantity: 1,
        },
      },
    });
  };

  return (
    <div className="flex gap-2 justify-between items-center">
      <h3>{product.name}</h3>
      <p>${product.price}</p>
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded cursor-pointer hover:bg-blue-600"
        onClick={handleAddToCart}
      >
        Add to Cart
      </button>
    </div>
  );
};
