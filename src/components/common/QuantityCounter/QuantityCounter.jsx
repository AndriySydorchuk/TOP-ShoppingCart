import styles from "./QuantityCounter.module.css";

function QuantityCounter({
  count,
  setCount,
  inputVal,
  setInputVal,
  product,
  cart,
  setCart,
  isUpdateCart,
}) {
  function updateCart(newQuantity) {
    const cartProduct = cart.products.find((p) => p.productId === product.id);

    const newCartProducts = cart.products.filter(
      (p) => p.productId !== product.id,
    );

    setCart({
      ...cart,
      products: [
        ...newCartProducts,
        {
          ...cartProduct,
          quantity: newQuantity,
        },
      ],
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

  function handleCountChange(e) {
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
