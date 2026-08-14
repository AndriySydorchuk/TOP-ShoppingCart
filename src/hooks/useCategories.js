import { useState, useEffect } from "react";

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

export default useCategories;