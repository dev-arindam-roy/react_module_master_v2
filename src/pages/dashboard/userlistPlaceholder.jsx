import React, { useState, useEffect, useCallback } from "react";

const UserListPlaceholder = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 🔒 useCallback: memoize fetch function so it doesn’t get recreated unnecessarily
  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      setError("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  }, []); // [] → stable function reference

  // 🌀 useEffect: run side-effect (fetch) when component mounts
  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]); // dependency on stable callback

  return (
    <div>
      <h2>User List</h2>

      {loading && <p>Loading users...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <button onClick={fetchUsers}>🔄 Refresh</button>

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} ({user.email})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserListPlaceholder;
