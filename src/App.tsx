import { Cart } from "./components/cart";
import { Header } from "./components/header";
import { ProductList } from "./components/product-list";
import { useEffect, useReducer } from "react";
import { cartReducer, initialState } from "./reducers/cart-reducer";

export const App = () => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(state?.cart));
  }, [state?.cart]);

  return (
    <main>
      <Header totalItems={state?.totalItems} />

      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-y-2 md:gap-y-0 md:gap-x-4 container mx-auto">
        <ProductList dispatch={dispatch} />
        <Cart cart={state?.cart} dispatch={dispatch} />
      </div>
    </main>
  );
};
