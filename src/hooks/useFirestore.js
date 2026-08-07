import { useEffect, useState } from "react";
export function useFirestore(load) {
  const [data, setData] = useState([]),
    [loading, setLoading] = useState(true),
    [error, setError] = useState(null);
  useEffect(() => {
    load()
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false));
  }, [load]);
  return { data, loading, error, setData };
}
