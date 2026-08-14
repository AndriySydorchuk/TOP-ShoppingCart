import styles from "./ShopCard.module.css";
import { useState } from "react";

function ShopCard({ product }) {
  const [count, setCount] = useState(1);

  function increment() {
    setCount(count + 1);
  }

  function decrement() {
    setCount(count - 1);
  }

  function handleCountChange(e) {
    const newCount = Number(e.target.value);
    if (newCount <= 0) return;

    setCount(newCount);
  }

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
          <div className={styles.countBox}>
            <button
              aria-label="Decrease quantity"
              className={styles.countDecreaseBtn}
              onClick={decrement}
            >
              -
            </button>
            <input
              className={styles.countInput}
              name="countInput"
              min="1"
              type="number"
              value={count}
              onChange={handleCountChange}
            />
            <button
              aria-label="Increase quantity"
              className={styles.countIncreaseBtn}
              onClick={increment}
            >
              +
            </button>
          </div>
          <button className={styles.cartBtn}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
}

export default ShopCard;
