import { Truck, SquareArrowLeft, BadgeCheck, Headset } from "lucide-react";
import styles from "./Benefits.module.css";

function Benefits() {
  return (
    <section className={styles.section}>
      <div className={styles.content}>
        <div className={styles.card}>
          <div className={styles.iconWrapper}>
            <Truck className={styles.icon} />
          </div>
          <h3 className={styles.title}>Free Shipping</h3>
          <p className={styles.text}>
            On all orders over $150. Fast, reliable delivery to your door.
          </p>
        </div>
        <div className={styles.card}>
          <div className={styles.iconWrapper}>
            <SquareArrowLeft className={styles.icon} />
          </div>

          <h3 className={styles.title}>Easy Returns</h3>
          <p className={styles.text}>
            30-day hassle-free return policy. We make it simple.
          </p>
        </div>
        <div className={styles.card}>
          <div className={styles.iconWrapper}>
            <BadgeCheck className={styles.icon} />
          </div>
          <h3 className={styles.title}>Premium Quality</h3>
          <p className={styles.text}>
            Curated goods crafted from the finest materials.
          </p>
        </div>
        <div className={styles.card}>
          <div className={styles.iconWrapper}>
            <Headset className={styles.icon} />
          </div>
          <h3 className={styles.title}>24/7 Support</h3>
          <p className={styles.text}>
            Our concierge team is here to assist you anytime.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Benefits;
