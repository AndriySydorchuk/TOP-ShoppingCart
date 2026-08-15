import styles from "./EmptyCart.module.css";
import { ShoppingCart, ArrowRight } from "lucide-react";
import { Link } from "react-router";

function EmptyCart() {
  return (
    <div className={styles.container}>
      <div className={styles.iconWrapper}>
        <ShoppingCart className={styles.icon} />
      </div>
      <h3 className={styles.title}>Your cart is empty</h3>
      <p className={styles.text}>
        Looks like you haven't added anything to your cart yet. Explore our
        collection and find something you love.
      </p>
      <Link to="/shop?category=all" className={styles.link}>
        <button className={styles.btn}>
          Continue Shopping <ArrowRight />
        </button>
      </Link>
    </div>
  );
}

export default EmptyCart;
