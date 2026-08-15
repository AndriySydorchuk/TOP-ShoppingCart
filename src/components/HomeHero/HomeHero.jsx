import styles from "./HomeHero.module.css";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

function HomeHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroContent}>
        <h2 className={styles.title}>Elevate Your Everyday</h2>
        <p className={styles.text}>
          Discover our curated collection of premium essentials designed to
          seamlessly integrate into your modern lifestyle. Uncompromising
          quality meets timeless design.
        </p>
        <Link to="/shop?category=all" className={styles.shopLink}>
          <button className={styles.shopBtn}>
            Shop Now
            <ArrowRight />
          </button>
        </Link>
      </div>
    </section>
  );
}

export default HomeHero;
