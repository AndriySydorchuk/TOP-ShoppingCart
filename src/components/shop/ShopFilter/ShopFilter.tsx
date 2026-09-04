import styles from "./ShopFilter.module.css";
import useCategories from "../../../hooks/useCategories";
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
          <li>
            <NavLink
              to="/shop?category=all"
              className={() =>
                `${styles.link} ${currentCategory === "all" ? styles.active : ""}`
              }
            >
              All Products
            </NavLink>
          </li>
          {categories.map((category) => (
            <li className={styles.listItem} key={category}>
              <NavLink
                to={`/shop?category=${category}`}
                className={`${styles.link} ${currentCategory === category ? styles.active : ""}`}
              >
                {category}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}

export default ShopFilter;
