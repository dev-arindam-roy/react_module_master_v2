import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../../config/axios';

// INITIAL STATE
const initialState = {
  data: {},
  isLoading: false,
  message: '',
  isSuccess: false,
};

export const signupUser = createAsyncThunk('user/signup', async (data) => {
  const response = await api.post('register', data);
  return response;
});

export const signupSlice = createSlice({
  name: 'userSignup',
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder.addCase(signupUser.pending, (state, { payload }) => {
      console.log('pending1', state, payload);
      state.data = {};
      state.isLoading = true;
      state.message = '';
      state.isSuccess = false;
      console.log('pending2', state, payload);
    });
    builder.addCase(signupUser.fulfilled, (state, { payload }) => {
      console.log('fulfilled1', state, payload);
      state.isLoading = false;
      state.isSuccess = true;
      state.message = '';
      console.log('fulfilled2', state, payload);
    });
    builder.addCase(signupUser.rejected, (state, { payload }) => {
      console.log('rejected1', state, payload);
      state.isLoading = false;
      state.isSuccess = false;
      state.message = '';
      console.log('rejected2', state, payload);
    });
  },
});

export default signupSlice.reducer;
