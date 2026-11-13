import { useEffect, useState } from "react";

/**
 * Custom hook to safely read from a persistent Zustand store in an SSR environment.
 * Prevents React hydration mismatch by returning a fallback value on the server
 * and during initial client mount until hydration has finished.
 */
export function useHydratedStore<T, F>(
  store: (callback: (state: T) => unknown) => unknown,
  selector: (state: T) => F,
  fallback: F
): F {
  const result = store(selector) as F;
  const [data, setData] = useState<F>(fallback);

  useEffect(() => {
    setData(result);
  }, [result]);

  return data;
}

