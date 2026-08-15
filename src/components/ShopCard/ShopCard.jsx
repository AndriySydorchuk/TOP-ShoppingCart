import QuantityCounter from "../QuantityCounter/QuantityCounter";
import styles from "./ShopCard.module.css";
import { useState } from "react";

function ShopCard({ product }) {
  const [count, setCount] = useState(1);

  return (
    <div className={styles.card} key={product.id}>
      <img src={product.image} className={styles.img} />
      <div className={styles.info}>
        <h3 className={styles.title}>{product.title}</h3>
        <p className={styles.description}>{product.description}</p>
        <p className={styles.price}>
          ${product.price % 1 !== 0 ? product.price.toFixed(2) : product.price}
        </p>
        <div className={styles.actions}>
          <QuantityCounter countState={[count, setCount]} />
          <button className={styles.cartBtn}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
}

export default ShopCard;
