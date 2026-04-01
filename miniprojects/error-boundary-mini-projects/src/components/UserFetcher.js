import { useEffect, useState } from "react";

function UserFetcher() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://wrong-api-url.com/users")
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(() => setError("Failed to fetch users ❌"));
  }, []);

  if (error) return <h2>{error}</h2>;

  return (
    <div>
      <h2>Users</h2>
      {users.map((u, i) => (
        <p key={i}>{u.name}</p>
      ))}
    </div>
  );
}

export default UserFetcher;