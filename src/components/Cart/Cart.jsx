import styles from "./Cart.module.css";
import EmptyCart from "../EmptyCart/EmptyCart";
import CartContent from "../CartContent/CartContent";
import { useState, useEffect } from "react";

function useCart() {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://fakestoreapi.com/carts/1")
      .then((response) => {
        if (!response.ok) throw new Error("A network error has occured");

        return response.json();
      })
      .then((data) => setCart(data))
      .catch((error) => setError(error))
      .finally(() => setLoading(false));
  }, []);

  return { cart, loading, error };
}

function Cart() {
  const { cart, loading, error } = useCart();

  return (
    <main className={styles.main}>
      <div className={styles.hero}>
        <h2 className={styles.heroTitle}>Your Cart</h2>
        <p className={styles.heroText}>
          {cart ? cart.products.length : 0} items
        </p>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p>{error.message}</p>}

      {cart ? <CartContent cart={cart} /> : <EmptyCart />}
    </main>
  );
}

export default Cart;
