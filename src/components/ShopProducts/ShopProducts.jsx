import ShopCard from "../ShopCard/ShopCard";
import styles from "./ShopProducts.module.css";
import { useState, useEffect } from "react";
import ShopFilter from "../ShopFilter/ShopFilter";

function useProducts() {
  const [products, setProducts] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => {
        if (!response.ok) throw new Error("A network error has occured");

        return response.json();
      })
      .then((data) => {
        console.log(data);
        setProducts(data);
      })
      .catch((error) => setError(error))
      .finally(() => setLoading(false));
  }, []);

  return { products, loading, error };
}

function ShopProducts() {
  const { products, loading, error } = useProducts();

  return (
    <div className={styles.container}>
      <ShopFilter />

      <div className={styles.grid}>
        {loading && <p>Loading...</p>}
        {error && <p>{error.message}</p>}
        {products &&
          products.map((product) => {
            return <ShopCard product={product} />;
          })}
      </div>
    </div>
  );
}

export default ShopProducts;
