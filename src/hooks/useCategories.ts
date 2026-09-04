import { useState, useEffect } from "react";
import { CategoryKey } from "../types";
import { apiWrapper } from "../utils/apiWrapper";

export function useCategories(): { categories: CategoryKey[] | null, loading: boolean, error: Error | null } {
  const [categories, setCategories] = useState<CategoryKey[] | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function getCategories() {
      try {
        const categories = await apiWrapper<CategoryKey[]>("https://fakestoreapi.com/products/categories");
        setCategories(categories);
      } catch (error) {
        setError(error instanceof Error ? error : new Error(String(error)));
      } finally {
        setLoading(false);
      }
    }

    getCategories();
  }, []);

  return { categories, loading, error };
}

export default useCategories;