import styles from "./Categories.module.css";
import { Link } from "react-router";
import { categoryCaptions } from "../../../utils/data";
import { ChevronRight } from "lucide-react";
import useCategories from "../../../hooks/useCategories";
import { getCategoryImage } from "../../../utils/categoryImages";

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
        {
          categories ?
            categories.map((category) => {
              return (
                <Link
                  to={`/shop?category=${category}`}
                  className={styles.card}
                  key={category}
                >
                  <img
                    src={getCategoryImage(category)}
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
            }) : null
        }
      </div>
    </section>
  );
}

export default Categories;
