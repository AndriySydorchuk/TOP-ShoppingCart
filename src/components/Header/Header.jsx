import { NavLink } from "react-router";
import { ShoppingCart } from "lucide-react";
import styles from "./Header.module.css";

function Header({ cart }) {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Shopping Cart</h1>

      <nav className={styles.nav}>
        <div className={styles.navLinks}>
          <NavLink
            to="/"
            className={({ isActive }) =>
              `${styles.navLink} ${isActive ? styles.active : ""}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/shop"
            className={({ isActive }) =>
              `${styles.navLink} ${isActive ? styles.active : ""}`
            }
          >
            Shop
          </NavLink>
        </div>
        <NavLink to="/cart" className={styles.cartLink}>
          <ShoppingCart />
          {cart?.length > 0 && (
            <span className={styles.cartCount}>{cart.length}</span>
          )}
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
