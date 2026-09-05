import { Cart, Product } from "../../../types";
import QuantityCounter from "../../common/QuantityCounter/QuantityCounter";
import styles from "./CartCard.module.css";
import { useState } from "react";

interface CartCardProps {
  cart: Cart;
  setCart: React.Dispatch<React.SetStateAction<Cart>>;
  product: Product;
}

function CartCard({ cart, setCart, product }: CartCardProps) {
  const quantity = cart.products.find(
    (p) => p.productId === product.id,
  )?.quantity;
  const [count, setCount] = useState(quantity ?? 0);
  const [inputVal, setInputVal] = useState(String(quantity ?? 0));

  function removeFromCart() {
    setCart({
      ...cart,
      products: cart.products.filter((p) => p.productId !== product.id),
    });
  }

  return (
    <div className={styles.card}>
      <img src={product.image} className={styles.img} />
      <div className={styles.info}>
        <div className={styles.infoMain}>
          <h3 className={styles.title}>{product.title}</h3>
          <p className={styles.description}>{product.description}</p>
          <div className={styles.actions}>
            <QuantityCounter
              count={count}
              setCount={setCount}
              inputVal={inputVal}
              setInputVal={setInputVal}
              product={product}
              cart={cart}
              setCart={setCart}
              isUpdateCart={true}
            />
            <button className={styles.removeBtn} onClick={removeFromCart}>
              Remove
            </button>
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
