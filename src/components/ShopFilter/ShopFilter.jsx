import styles from "./ShopFilter.module.css";
import useCategories from "../../hooks/useCategories";
import { NavLink } from "react-router";

function ShopFilter() {
  const { categories, loading, error } = useCategories();

  return (
    <nav className={styles.container}>
      <h2 className={styles.title}>Categories</h2>

      {loading && <p>Loading...</p>}
      {error && <p>{error.message}</p>}
      {categories && (
        <ul className={styles.list}>
          <NavLink
            to="/shop/all"
            className={({ isActive }) =>
              `${styles.link} ${isActive ? styles.active : ""}`
            }
          >
            All Products
          </NavLink>
          {categories.map((category) => (
            <NavLink
              to={`/shop/${category}`}
              className={({ isActive }) =>
                `${styles.link} ${isActive ? styles.active : ""}`
              }
            >
              {category}
            </NavLink>
          ))}
        </ul>
      )}
    </nav>
  );
}

export default ShopFilter;
