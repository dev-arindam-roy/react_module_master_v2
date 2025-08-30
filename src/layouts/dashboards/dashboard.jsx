import React, { useEffect } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import RoutePath from '../../constants/routePaths.json';
import { logoutUser } from '../../store/slices/logout';
import { useDispatch, useSelector } from 'react-redux';
import { Spinner } from 'react-bootstrap';

const Dashboard = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const navigateHandler = (key) => {
    if (key === 'home') {
      navigate(`${RoutePath.DASHBOARD}`);
    } else if (key === 'user_profile') {
      navigate(`${RoutePath.DASHBOARD}/${RoutePath.USER_PROFILE}`);
    } else if (key === 'add_user') {
      navigate(`${RoutePath.DASHBOARD}/${RoutePath.ADD_NEW_USER}`);
    } else if (key === 'userlist_placeholder') {
        navigate(`${RoutePath.DASHBOARD}/${RoutePath.USERLIST_PLACEHOLDER}`);
    } else if (key === 'all_users') {
        navigate(`${RoutePath.DASHBOARD}/${RoutePath.ALL_USERS}`);
    } else {
    }
  };

  const { data, isLoading, message, isSuccess } = useSelector(
    (state) => state.logoutUserSlice
  );

  const logoutHandler = () => {
    dispatch(logoutUser())
      .then((response) => {
        console.log(response);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    console.log("isSuccess", isSuccess);
    console.log("message", message);
    if (isSuccess && message === 'DONE') {
      navigate(`${RoutePath.AUTH}/${RoutePath.LOGIN}`);
    }
  }, [isSuccess, message, navigate]);
  return (
    <>
      <ul>
        <li>
          <Link to='#' onClick={() => navigateHandler('home')}>
            Home
          </Link>
        </li>
        <li>
          <Link to='#' onClick={() => navigateHandler('user_profile')}>
            User Profile
          </Link>
        </li>
        <li>
          <Link to='#' onClick={() => navigateHandler('add_user')}>
            Add User
          </Link>
        </li>
        <li>
          <Link to='#' onClick={() => navigateHandler('userlist_placeholder')}>
            Userlist Placeholder
          </Link>
        </li>
        <li>
          <Link to='#' onClick={() => navigateHandler('all_users')}>
            All Users
          </Link>
        </li>
        <li>
          <Link to='#' onClick={() => logoutHandler()}>
            {isLoading ? (
              <>
                <Spinner
                  animation='border'
                  size='sm'
                  role='status'
                  className='me-2'
                />
                Logout...
              </>
            ) : (
              'Logout'
            )}
          </Link>
        </li>
      </ul>
      <Outlet />
    </>
  );
};

export default Dashboard;
