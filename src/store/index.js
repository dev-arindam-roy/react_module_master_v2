import { configureStore } from '@reduxjs/toolkit';
import signupUserSlice from './slices/signup';
import signinUserSlice from './slices/signin';
import logoutUserSlice from './slices/logout';
import userProfileSlice from './slices/userprofile';
import addUserSlice from './slices/adduser';
import allUsersSlice from './slices/allusers';

let store = configureStore({
  reducer: {
    signupUserSlice,
    signinUserSlice,
    logoutUserSlice,
    userProfileSlice,
    addUserSlice,
    allUsersSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export { store };
