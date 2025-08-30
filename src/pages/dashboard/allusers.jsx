import React, { useState, useEffect, useCallback } from "react";
import { useDispatch, useSelector } from 'react-redux';
import { allUsers } from '../../store/slices/allusers';

const AllUsers = () => {
    const dispatch = useDispatch();
  const [users, setUsers] = useState([]);

  const { data, isLoading, message, isSuccess, isError } = useSelector(
      (state) => state.allUsersSlice
    );

  // 🔒 useCallback: memoize fetch function so it doesn’t get recreated unnecessarily
  const fetchUsers = useCallback(async () => {
    try {
      dispatch(allUsers());
      setUsers(data?.users);
    } catch (err) {
      
    } finally {
      
    }
  }, [dispatch]); // [] → stable function reference

  // 🌀 useEffect: run side-effect (fetch) when component mounts
  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]); // dependency on stable callback

  return (
    <div>
      <h2>User List</h2>

      {isLoading && <p>Loading users...</p>}
      {message && <p style={{ color: "green" }}>{message}</p>}

      <button onClick={fetchUsers}>🔄 Refresh</button>

      <ul>
        {(data?.users || []).map((user) => (
          <li key={user.id}>
            {user.name} ({user.email})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AllUsers;
