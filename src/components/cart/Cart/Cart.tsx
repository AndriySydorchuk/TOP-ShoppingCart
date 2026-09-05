import styles from "./Cart.module.css";
import EmptyCart from "../EmptyCart/EmptyCart";
import CartContent from "../CartContent/CartContent";
import { useCartContext } from "../../../hooks/useCartContext";

function Cart() {
  const [cart, setCart] = useCartContext();

  return (
    <main className={styles.main}>
      <div className={styles.hero}>
        <h2 className={styles.heroTitle}>Your Cart</h2>
        <p className={styles.heroText}>{cart.products.length} items</p>
      </div>

      {cart.products.length > 0 ? (
        <CartContent cart={cart} setCart={setCart} />
      ) : (
        <EmptyCart />
      )}
    </main>
  );
}

export default Cart;
