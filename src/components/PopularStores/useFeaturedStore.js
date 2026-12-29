import { useState } from "react";

/* Jis logo par hover/focus ho, wahi store bade card mein dikhta hai */
export function useFeaturedStore(defaultStore) {
  const [featured, setFeatured] = useState(defaultStore);
  return {
    featured,
    preview: (store) => setFeatured(store),
    reset: () => setFeatured(defaultStore),
  };
}