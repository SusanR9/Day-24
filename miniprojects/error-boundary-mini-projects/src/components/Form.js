import { useState } from "react";

function Form() {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name) {
      setError("Name is required!");
      return;
    }

    setError("");
    alert("Form submitted ✅");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button type="submit">Submit</button>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}

export default Form;