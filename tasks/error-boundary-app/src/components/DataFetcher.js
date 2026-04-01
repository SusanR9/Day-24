    import { useEffect, useState } from "react";

function DataFetcher() {
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://wrong-api-url.com")
      .then(res => res.json())
      .catch(err => {
        console.error(err);
        setError("Failed to fetch data");
      });
  }, []);

  if (error) return <h2>{error}</h2>;

  return <h2>Data Loaded ✅</h2>;
}

export default DataFetcher;