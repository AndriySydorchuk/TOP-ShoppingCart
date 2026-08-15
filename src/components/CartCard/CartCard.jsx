import QuantityCounter from "../QuantityCounter/QuantityCounter";
import styles from "./CartCard.module.css";
import { useState } from "react";

function CartCard({ cart, product }) {
  const quantity = cart.products.find(
    (p) => p.productId === product.id,
  ).quantity;
  const [count, setCount] = useState(quantity);

  return (
    <div className={styles.card}>
      <img src={product.image} className={styles.img} />
      <div className={styles.info}>
        <div className={styles.infoMain}>
          <h3 className={styles.title}>{product.title}</h3>
          <p className={styles.description}>{product.description}</p>
          <div className={styles.actions}>
            <QuantityCounter countState={[count, setCount]} />
            <button className={styles.removeBtn}>Remove</button>
          </div>
        </div>
        <p className={styles.price}>
          ${product.price % 1 !== 0 ? product.price.toFixed(2) : product.price}
        </p>
      </div>
    </div>
  );
}

export default CartCard;
