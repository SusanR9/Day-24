import { useEffect, useState } from "react";

function JokeGenerator() {
  const [joke, setJoke] = useState("");
  const [error, setError] = useState(null);

  const fetchJoke = () => {
    fetch("https://official-joke-api.appspot.com/random_joke")
      .then(res => res.json())
      .then(data => setJoke(data.setup + " - " + data.punchline))
      .catch(() => setError("Failed to load joke 😢"));
  };

  useEffect(() => {
    fetchJoke();
  }, []);

  if (error) return <h2>{error}</h2>;

  return (
    <div>
      <h2>{joke}</h2>
      <button onClick={fetchJoke}>New Joke</button>
    </div>
  );
}

export default JokeGenerator;