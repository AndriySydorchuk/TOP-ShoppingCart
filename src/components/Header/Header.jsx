import { NavLink } from "react-router";
import { ShoppingCart } from "lucide-react";
import styles from "./Header.module.css";

function Header() {
  return (
    <header className={styles.header}>
      <h1>Shopping Cart</h1>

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
        <NavLink to="/cart">
          <ShoppingCart />
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
