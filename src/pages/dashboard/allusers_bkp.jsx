import React, { useState, useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { allUsers } from "../../store/slices/allusers";

const AllUsersBkp = () => {
  const dispatch = useDispatch();

  // local state
  const [users, setUsers] = useState([]);

  // redux state
  const { data, isLoading, message, isSuccess, isError } = useSelector(
    (state) => state.allUsersSlice
  );

  // memoized fetch function
  const fetchUsers = useCallback(() => {
    dispatch(allUsers());
  }, [dispatch]);

  // run once on mount
  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  // 👇 sync redux data into local state
  useEffect(() => {
    if (data?.users) {
      setUsers(data.users);
    }
  }, [data]);

  return (
    <div>
      <h2>User List</h2>

      {isLoading && <p>Loading users...</p>}
      {isError && <p style={{ color: "red" }}>Error loading users</p>}
      {isSuccess && message && <p style={{ color: "green" }}>{message}</p>}

      <button onClick={fetchUsers}>🔄 Refresh</button>

      <ul>
        {users.length > 0 ? (
          users.map((user) => (
            <li key={user.id}>
              {user.name} ({user.email})
            </li>
          ))
        ) : (
          <li>No users found</li>
        )}
      </ul>
    </div>
  );
};

export default AllUsersBkp;
