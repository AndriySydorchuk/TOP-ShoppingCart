import styles from "./ShopFilter.module.css";
import useCategories from "../../hooks/useCategories";
import { NavLink, useSearchParams } from "react-router";

function ShopFilter() {
  const { categories, loading, error } = useCategories();
  const [searchParams] = useSearchParams();
  const currentCategory = searchParams.get("category");

  return (
    <nav className={styles.container}>
      <h2 className={styles.title}>Categories</h2>

      {loading && <p>Loading...</p>}
      {error && <p>{error.message}</p>}
      {categories && (
        <ul className={styles.list}>
          <NavLink
            to="/shop?category=all"
            className={() =>
              `${styles.link} ${currentCategory === "all" ? styles.active : ""}`
            }
          >
            All Products
          </NavLink>
          {categories.map((category) => (
            <NavLink
              to={`/shop?category=${category}`}
              className={`${styles.link} ${currentCategory === category ? styles.active : ""}`}
              key={category}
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
