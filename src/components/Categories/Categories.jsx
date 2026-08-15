import styles from "./Categories.module.css";
import { useState, useEffect } from "react";
import { Link } from "react-router";
import { categoryCaptions } from "../../utils/data";
import { ChevronRight } from "lucide-react";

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
    <section className={styles.section}>
      <div className={styles.titleContainer}>
        <h3 className={styles.title}>Featured Categories</h3>
        <Link to="/shop?category=all" className={styles.viewAllLink}>
          View All
          <ChevronRight />
        </Link>
      </div>
      <div className={styles.grid}>
        {categories.map((category) => {
          return (
            <Link
              to={`/shop?category=${category}`}
              className={styles.card}
              key={category}
            >
              <img
                src={`../src/assets/${category}.jpg`}
                className={styles.cardImg}
              />
              <div className={styles.cardText}>
                <p className={styles.cardTitle}>{category}</p>
                <p className={styles.cardCaption}>
                  {categoryCaptions[category]}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export default Categories;
