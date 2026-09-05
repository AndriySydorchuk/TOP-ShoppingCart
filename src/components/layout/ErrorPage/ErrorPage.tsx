import Footer from "../../common/Footer/Footer";
import styles from "./ErrorPage.module.css";
import { Link } from "react-router";

function ErrorPage() {
  return (
    <main className={styles.main}>
      <section className={styles.container}>
        <p className={styles.status}>404</p>
        <h1 className={styles.title}>page not found</h1>
        <p className={styles.description}>
          We couldn't find the page you were looking for. It might have been
          removed, renamed, or didn't exist in the first place.
        </p>

        <div className={styles.actions}>
          <Link to="/" className={styles.returnLink}>
            Return to Home
          </Link>

          <Link to="/shop?category=all" className={styles.shoppingLink}>
            Continue Shopping
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default ErrorPage;
