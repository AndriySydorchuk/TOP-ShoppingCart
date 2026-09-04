import CartCard from "../CartCard/CartCard";
import CartSummary from "../CartSummary/CartSummary";
import styles from "./CartContent.module.css";
import { useState, useEffect } from "react";

function useCartProducts(cart) {
  const [products, setProducts] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const productPromises = cart.products.map((product) => {
      const id = product.productId;
      return fetch(`https://fakestoreapi.com/products/${id}`).then(
        (response) => {
          if (!response.ok) {
            throw new Error(
              `A network error has occured on product fetching. Product id: ${id}`,
            );
          }

          return response.json();
        },
      );
    });

    Promise.all(productPromises)
      .then((response) => setProducts(response))
      .catch((error) => setError(error))
      .finally(() => setLoading(false));
  }, [cart.products]);

  return { products, loading, error };
}

function CartContent({ cart, setCart }) {
  const { products, loading, error } = useCartProducts(cart);

  return (
    <div className={styles.container}>
      {loading && <p>Loading...</p>}
      {error && <p>{error.message}</p>}

      {products && (
        <>
          <div className={styles.cards}>
            {products.map((product) => {
              return (
                <CartCard
                  cart={cart}
                  setCart={setCart}
                  product={product}
                  key={product.id}
                />
              );
            })}
          </div>

          <CartSummary cart={cart} products={products} />
        </>
      )}
    </div>
  );
}

export default CartContent;
