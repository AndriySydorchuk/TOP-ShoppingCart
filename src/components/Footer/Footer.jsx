import styles from "./Footer.module.css";
import {
  Mail,
  Phone,
  MapPin,
  House,
  ShoppingBag,
  ShoppingCart,
} from "lucide-react";
import { NavLink } from "react-router";

function Footer({ cart }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <div className={styles.info}>
          <h2 className={styles.title}>Shopping Cart</h2>
          <p className={styles.copyright}>
            © 2026 Shopping Cart. All rights reserved.
          </p>
        </div>
        <div>
          <h3 className={styles.contactTitle}>Contact Us</h3>
          <a href="mailto:hello@shippingcart.com" className={styles.footerLink}>
            <Mail />
            <p className={styles.mailText}>hello@shippingcart.com</p>
          </a>
          <a href="tel:+15550001234" className={styles.footerLink}>
            <Phone />
            +1 (555) 000-1234
          </a>
          <a
            href="https://maps.app.goo.gl/RTVJwAx86BtvujHB8"
            className={styles.footerLink}
          >
            <MapPin />
            123 Design St, Barcelona
          </a>
        </div>

        <div className={styles.navContainer}>
          <nav className={styles.nav}>
            <NavLink
              to="/"
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.active : ""}`
              }
            >
              <House />
              Home
            </NavLink>
            <NavLink
              to="/shop"
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.active : ""}`
              }
            >
              <ShoppingBag />
              Shop
            </NavLink>

            <NavLink
              to="/cart"
              className={({ isActive }) =>
                `${styles.navLink} ${styles.cartLink} ${isActive ? styles.active : ""}`
              }
            >
              <ShoppingCart />
              Cart
              {cart?.length > 0 && (
                <span className={styles.cartCount}>{cart.length}</span>
              )}
            </NavLink>
          </nav>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
