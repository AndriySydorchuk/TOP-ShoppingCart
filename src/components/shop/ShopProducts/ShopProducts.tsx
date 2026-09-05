import ShopCard from "../ShopCard/ShopCard";
import styles from "./ShopProducts.module.css";
import { useState, useEffect } from "react";
import ShopFilter from "../ShopFilter/ShopFilter";
import { Cart, Product } from "../../../types";
import { apiWrapper } from "../../../utils/apiWrapper";
import { useTypedSearchParams } from "../../../hooks/useTypedSearchParams";

function useProducts(): { products: Product[] | null; loading: boolean; error: Error | null } {
  const [products, setProducts] = useState<Product[] | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function getProducts() {
      try {
        const data = await apiWrapper<Product[]>("https://fakestoreapi.com/products");
        setProducts(data);
      } catch (error) {
        setError(error instanceof Error ? error : new Error(String(error)));
      } finally {
        setLoading(false);
      }
    }

    getProducts();
  }, []);

  return { products, loading, error };
}

interface ShopProductsProps {
  cart: Cart;
  setCart: React.Dispatch<React.SetStateAction<Cart>>;
}

function ShopProducts({ cart, setCart }: ShopProductsProps) {
  const { products, loading, error } = useProducts();
  const { getParam } = useTypedSearchParams();
  const category = getParam("category");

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
