import styles from "./QuantityCounter.module.css";
import { useState } from "react";

function QuantityCounter({ countState }) {
  const [count, setCount] = countState;
  const [inputVal, setInputVal] = useState(String(count));

  function decrement() {
    if (count < 2) return;

    const newCount = count - 1;
    setCount(newCount);
    setInputVal(String(newCount));
  }

  function increment() {
    const newCount = count + 1;
    setCount(newCount);
    setInputVal(String(newCount));
  }

  function handleCountChange(e) {
    const value = e.target.value;

    setInputVal(value);

    // Don't update count while the input is empty
    if (value === "") return;

    const newCount = Number(value);

    if (newCount >= 1) {
      setCount(newCount);
    }
  }

  function handleCountBlur() {
    if (inputVal === "" || Number(inputVal) < 1) {
      setCount(1);
      setInputVal("1");
    }
  }

  return (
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
        value={inputVal}
        onChange={handleCountChange}
        onBlur={handleCountBlur}
      />
      <button
        aria-label="Increase quantity"
        className={styles.countIncreaseBtn}
        onClick={increment}
      >
        +
      </button>
    </div>
  );
}

export default QuantityCounter;
