import styles from "./CartSummary.module.css";
import { ArrowRight, LockKeyhole } from "lucide-react";
import { Link } from "react-router";
import { Cart, Product } from "../../../types";

interface CartSummaryProps {
  cart: Cart;
  products: Product[];
}

function CartSummary({ cart, products }: CartSummaryProps) {
  const subtotal = cart.products.reduce((acc, curr) => {
    const product = products.find((p) => p.id === curr.productId);
    if (!product) return acc;

    const total = product.price * curr.quantity;

    return acc + total;
  }, 0);

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Cart Summary</h3>
      <div className={styles.info}>
        <p className={styles.infoText}>
          <span>Subtotal</span>
          <span>${subtotal % 1 !== 0 ? subtotal.toFixed(2) : subtotal}</span>
        </p>
        <p className={styles.infoText}>
          <span>Shipping</span>
          <span>Calculated at checkout</span>
        </p>
        <p className={styles.infoText}>
          <span>Tax</span>
          <span>Calculated at checkout</span>
        </p>
        <p className={styles.infoTotal}>
          <span>Total</span>
          <span data-testid="totalValue">
            ${subtotal % 1 !== 0 ? subtotal.toFixed(2) : subtotal}
          </span>
        </p>
      </div>

      <Link to="/checkout" className={styles.checkoutLink}>
        Proceed to Checkout
        <ArrowRight />
      </Link>

      <p className={styles.addInfo}>
        <LockKeyhole />
        Secure Checkout
      </p>
    </div>
  );
}

export default CartSummary;
