import { Cart, Product } from "../../../types";
import { apiWrapper } from "../../../utils/apiWrapper";
import CartCard from "../CartCard/CartCard";
import CartSummary from "../CartSummary/CartSummary";
import styles from "./CartContent.module.css";
import { useState, useEffect } from "react";

function useCartProducts(cart: Cart): { products: Product[] | null; loading: boolean; error: Error | null } {
  const [products, setProducts] = useState<Product[] | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function getProducts() {
      try {
        const productPromises = cart.products.map((product) => apiWrapper<Product>(`https://fakestoreapi.com/products/${product.productId}`));

        const products = await Promise.all(productPromises);
        setProducts(products);
      } catch (error) {
        setError(error instanceof Error ? error : new Error(String(error)));
      } finally {
        setLoading(false);
      }
    }

    getProducts();
  }, [cart.products]);

  return { products, loading, error };
}

interface CartContentProps {
  cart: Cart;
  setCart: React.Dispatch<React.SetStateAction<Cart>>;
}

function CartContent({ cart, setCart }: CartContentProps) {
  const { products, loading, error } = useCartProducts(cart);

  return (
    <div className={styles.container}>
      {loading && <p>Loading...</p>}
      {error && <p>{error.message}</p>}

      {products && (
        <>
          <div className={styles.cards}>
            {products.map((product) => {
              return (
                <CartCard
                  cart={cart}
                  setCart={setCart}
                  product={product}
                  key={product.id}
                />
              );
            })}
          </div>

          <CartSummary cart={cart} products={products} />
        </>
      )}
    </div>
  );
}

export default CartContent;
