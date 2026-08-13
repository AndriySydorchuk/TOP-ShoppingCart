import { Truck, SquareArrowLeft, BadgeCheck, Headset } from "lucide-react";
import styles from "./Benefits.module.css";

function Benefits() {
  return (
    <section className={styles.benefits}>
      <div className={styles.benefit}>
        <Truck />
        <h3>Free Shipping</h3>
        <p>On all orders over $150. Fast, reliable delivery to your door.</p>
      </div>
      <div className={styles.benefit}>
        <SquareArrowLeft />
        <h3>Easy Returns</h3>
        <p>30-day hassle-free return policy. We make it simple.</p>
      </div>
      <div className={styles.benefit}>
        <BadgeCheck />
        <h3>Premium Quality</h3>
        <p>Curated goods crafted from the finest materials.</p>
      </div>
      <div className={styles.benefit}>
        <Headset />
        <h3>24/7 Support</h3>
        <p>Our concierge team is here to assist you anytime.</p>
      </div>
    </section>
  );
}

export default Benefits;
