import type { Dispatch } from "react";
import { Product } from "./product";
import type { CartActions } from "../reducers/cart-reducer";

interface Product {
  id: number;
  name: string;
  price: number;
}

const products: Product[] = [
  {
    id: 1,
    name: "Product 1",
    price: 10,
  },
  {
    id: 2,
    name: "Product 2",
    price: 20,
  },
  {
    id: 3,
    name: "Product 3",
    price: 30,
  },
  {
    id: 4,
    name: "Product 4",
    price: 45,
  },
];

type ProductListProps = {
  dispatch: Dispatch<CartActions>;
};

export const ProductList = ({ dispatch }: ProductListProps) => {
  return (
    <div className="bg-slate-700 p-6 rounded text-white mx-2 md:mx-0">
      <h2 className="text-2xl font-semibold mb-4">Products</h2>
      <ul>
        {products.map((product) => (
          <li key={product.id} className="mb-4">
            <Product product={product} dispatch={dispatch} />
          </li>
        ))}
      </ul>
    </div>
  );
};
