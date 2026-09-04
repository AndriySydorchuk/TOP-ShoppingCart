import { Cart, Product } from "../../../types";
import styles from "./QuantityCounter.module.css";

interface QuantityCounterProps {
  count: number;
  setCount: React.Dispatch<React.SetStateAction<number>>;
  inputVal: string;
  setInputVal: React.Dispatch<React.SetStateAction<string>>;
  product: Product;
  cart: Cart;
  setCart: React.Dispatch<React.SetStateAction<Cart>>;
  isUpdateCart: boolean;
}

function QuantityCounter({
  count,
  setCount,
  inputVal,
  setInputVal,
  product,
  cart,
  setCart,
  isUpdateCart,
}: QuantityCounterProps) {
  function updateCart(newQuantity: number) {
    setCart({
      ...cart,
      products: cart.products.map(p => p.productId === product.id ? { ...p, quantity: newQuantity } : p),
    });
  }

  function decrement() {
    if (count < 2) return;

    const newCount = count - 1;
    setCount(newCount);
    setInputVal(String(newCount));

    if (isUpdateCart) updateCart(newCount);
  }

  function increment() {
    const newCount = count + 1;
    setCount(newCount);
    setInputVal(String(newCount));

    if (isUpdateCart) updateCart(newCount);
  }

  function handleCountChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;

    setInputVal(value);

    if (value === "") return;

    const newCount = Number(value);

    if (newCount >= 1) {
      setCount(newCount);

      if (isUpdateCart) updateCart(newCount);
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
