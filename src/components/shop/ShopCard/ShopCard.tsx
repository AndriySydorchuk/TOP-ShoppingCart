import { Cart, Product } from "../../../types";
import QuantityCounter from "../../common/QuantityCounter/QuantityCounter";
import styles from "./ShopCard.module.css";
import { useState } from "react";

interface ShopCardProps {
  cart: Cart;
  setCart: React.Dispatch<React.SetStateAction<Cart>>;
  product: Product;
}

function ShopCard({ cart, setCart, product }: ShopCardProps) {
  const [count, setCount] = useState(1);
  const [inputVal, setInputVal] = useState("1");
  const isInCart = cart.products.some((p) => p.productId === product.id);

  function addToCart() {
    setCart({
      ...cart,
      products: [
        ...cart.products,
        {
          productId: product.id,
          quantity: count,
        },
      ],
    });
    setCount(1);
    setInputVal("1");
  }

  function removeFromCart() {
    setCart({
      ...cart,
      products: cart.products.filter((p) => p.productId !== product.id),
    });
    setCount(1);
    setInputVal("1");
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
          {!isInCart && (
            <QuantityCounter
              count={count}
              setCount={setCount}
              inputVal={inputVal}
              setInputVal={setInputVal}
              product={product}
              cart={cart}
              setCart={setCart}
              isUpdateCart={false}
            />
          )}
          {isInCart ? (
            <button className={styles.removeBtn} onClick={removeFromCart}>
              Remove from Cart
            </button>
          ) : (
            <button className={styles.addBtn} onClick={addToCart}>
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default ShopCard;
