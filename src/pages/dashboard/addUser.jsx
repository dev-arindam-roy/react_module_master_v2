import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addUser } from '../../store/slices/adduser';

const AddUser = () => {
  const dispatch = useDispatch();
  const [user, setUser] = useState({ name: '', email: '', password: '' });
  const { data, isLoading, message, isSuccess, isError } = useSelector(
    (state) => state.addUserSlice
  );

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(addUser(user));
  };

  // ✅ Clear form when user successfully added
  useEffect(() => {
    if (isSuccess) {
      setUser({ name: '', email: '', password: '' });
    }
  }, [isSuccess]);

  return (
    <>
      <h1>Add User</h1>
      {isLoading && <p>Please wait...</p>}
      {isSuccess && message && <p style={{ color: 'green' }}>{message}</p>}
      {isError && <p style={{ color: 'red' }}>Something went wrong!</p>}
      <form onSubmit={submitHandler}>
        <div>
          Name:
          <br />
          <input
            type='text'
            required
            value={user.name}
            onChange={(e) => setUser({ ...user, name: e.target.value })}
          />
        </div>
        <div>
          Email:
          <br />
          <input
            type='email'
            required
            value={user.email}
            onChange={(e) => setUser({ ...user, email: e.target.value })}
          />
        </div>
        <div>
          Password:
          <br />
          <input
            type='password'
            required
            value={user.password}
            onChange={(e) => setUser({ ...user, password: e.target.value })}
          />
        </div>
        <div>
          <br />
          <button type='submit'>{isLoading ? 'Adding...' : 'Add User'}</button>
        </div>
      </form>
    </>
  );
};

export default AddUser;
