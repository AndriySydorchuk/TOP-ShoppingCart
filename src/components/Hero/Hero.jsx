import styles from "./Hero.module.css";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroContent}>
        <h2>Elevate Your Everyday</h2>
        <p>
          Discover our curated collection of premium essentials designed to
          seamlessly integrate into your modern lifestyle. Uncompromising
          quality meets timeless design.
        </p>
        <Link to="/shop">
          <button className={styles.shopBtn}>
            Shop Now
            <ArrowRight />
          </button>
        </Link>
      </div>
    </section>
  );
}

export default Hero;
