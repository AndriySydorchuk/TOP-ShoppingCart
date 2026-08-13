import styles from "./Categories.module.css";
import { useState, useEffect } from "react";
import { Link } from "react-router";

function useCategories() {
  const [categories, setCategories] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products/categories")
      .then((response) => {
        if (!response.ok) throw new Error("A network error has occured");

        return response.json();
      })
      .then((response) => setCategories(response))
      .catch((error) => setError(error))
      .finally(() => setLoading(false));
  }, []);

  return { categories, loading, error };
}

function Categories() {
  const { categories, loading, error } = useCategories();

  if (loading) return <p>Loading...</p>;

  if (error) return <p>{error.message}</p>;

  return (
    <section>
      <h3>Featured Categories</h3>
      <div className={styles.grid}>
        {categories.map((category) => {
          return (
            <Link
              to={`/shop/:${category}`}
              className={styles.card}
              key={category}
            >
              <img
                src={`../src/assets/${category}.jpg`}
                className={styles.cardImg}
              />
              <p className={styles.cardText}>{category}</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export default Categories;
