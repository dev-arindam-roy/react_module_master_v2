import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { apiWithToken } from '../../config/axios';

// INITIAL STATE
const initialState = {
  data: {},
  isLoading: false,
  message: null,
  isSuccess: false,
};

export const logoutUser = createAsyncThunk('user/logout', async (data) => {
  try {
    const response = await apiWithToken.post('logout', data);
    return response?.data;
  } catch (err) {
    return err.response?.data || 'Logout failed';
  }
});

export const logoutSlice = createSlice({
  name: 'userLogout',
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder.addCase(logoutUser.pending, (state, { payload }) => {
      console.log('pending1', state, payload);
      state.data = {};
      state.isLoading = true;
      state.message = '';
      state.isSuccess = false;
      console.log('pending2', state, payload);
    });
    builder.addCase(logoutUser.fulfilled, (state, { payload }) => {
      console.log('fulfilled1', state, payload);
      state.isLoading = false;
      state.isSuccess = true;
      state.message = 'DONE';
      localStorage.removeItem('access_token');
      localStorage.removeItem('token_user');
      console.log('fulfilled2', state, payload);
    });
    builder.addCase(logoutUser.rejected, (state, { payload }) => {
      console.log('rejected1', state, payload);
      state.isLoading = false;
      state.isSuccess = false;
      state.message = 'Login Error';
      console.log('rejected2', state, payload);
    });
  },
});

export default logoutSlice.reducer;
