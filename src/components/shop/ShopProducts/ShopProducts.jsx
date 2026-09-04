import ShopCard from "../ShopCard/ShopCard";
import styles from "./ShopProducts.module.css";
import { useState, useEffect } from "react";
import ShopFilter from "../ShopFilter/ShopFilter";
import { useSearchParams } from "react-router";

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
      .then((data) => setProducts(data))
      .catch((error) => setError(error))
      .finally(() => setLoading(false));
  }, []);

  return { products, loading, error };
}

function ShopProducts({ cart, setCart }) {
  const { products, loading, error } = useProducts();
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category");

  const entries =
    category === "all"
      ? products
      : products?.filter((p) => p.category === category);

  return (
    <div className={styles.container}>
      <ShopFilter />

      <div className={styles.grid}>
        {loading && <p>Loading...</p>}
        {error && <p>{error.message}</p>}
        {entries &&
          entries.map((product) => {
            return (
              <ShopCard
                cart={cart}
                setCart={setCart}
                product={product}
                key={product.id}
              />
            );
          })}
      </div>
    </div>
  );
}

export default ShopProducts;
