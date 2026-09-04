import styles from "./ShopHero.module.css";

function ShopHero() {
  return (
    <div className={styles.hero}>
      <h1 className={styles.title}>Curated Collection</h1>
      <p className={styles.text}>
        Discover our meticulously selected range of premium tech and lifestyle
        accessories, designed for the modern minimal aesthetic.
      </p>
    </div>
  );
}

export default ShopHero;
