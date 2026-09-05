import { NavLink } from "react-router";
import { ShoppingCart, Menu } from "lucide-react";
import styles from "./Header.module.css";
import { useState } from "react";
import { Cart } from "../../../types";

interface HeaderProps {
  cart: Cart;
}

function Header({ cart }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  return (
    <header className={styles.header}>
      <nav className={styles.burgerMenuNav}>
        <button
          className={styles.burgerMenuBtn}
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
        >
          <Menu />
        </button>

        <div
          className={`${styles.burgerMenu} ${isMenuOpen ? styles.burgerMenuOpen : ""}`}
        >
          <NavLink
            to="/"
            className={({ isActive }) =>
              `${styles.navLink} ${isActive ? styles.active : ""}`
            }
            onClick={() => setIsMenuOpen(false)}
          >
            Home
          </NavLink>
          <NavLink
            to="/shop?category=all"
            className={({ isActive }) =>
              `${styles.navLink} ${isActive ? styles.active : ""}`
            }
            onClick={() => setIsMenuOpen(false)}
          >
            Shop
          </NavLink>
        </div>
      </nav>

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
            to="/shop?category=all"
            className={({ isActive }) =>
              `${styles.navLink} ${isActive ? styles.active : ""}`
            }
          >
            Shop
          </NavLink>
        </div>
        <NavLink
          to="/cart"
          className={({ isActive }) =>
            `${styles.navLink} ${styles.cartLink} ${isActive ? styles.active : ""}`
          }
          aria-label="Cart"
        >
          <ShoppingCart />
          {cart.products.length > 0 && (
            <span
              className={styles.cartCount}
              aria-label="Number of items in cart"
            >
              {cart.products.length}
            </span>
          )}
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
