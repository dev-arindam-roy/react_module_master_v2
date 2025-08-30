import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../../config/axios';

// INITIAL STATE
const initialState = {
  data: {},
  isLoading: false,
  message: null,
  isSuccess: false,
};

export const signinUser = createAsyncThunk('user/signin', async (data) => {
    try {
        const response = await api.post('login', data);
        return response?.data;
    } catch (err) {
        return err.response?.data || 'Login failed'
    }
});

export const signinSlice = createSlice({
  name: 'userSignin',
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder.addCase(signinUser.pending, (state, { payload }) => {
      console.log('pending1', state, payload);
      state.data = {};
      state.isLoading = true;
      state.message = '';
      state.isSuccess = false;
      console.log('pending2', state, payload);
    });
    builder.addCase(signinUser.fulfilled, (state, { payload }) => {
      console.log('fulfilled1', state, payload);
      state.isLoading = false;
      state.isSuccess = payload?.access_token ? true : false;
      state.message = payload?.access_token ? 'Login Success' : 'Invalid Login';
      localStorage.setItem("access_token", payload.access_token);
      localStorage.setItem("token_user", JSON.stringify(payload));
      console.log('fulfilled2', state, payload);
    });
    builder.addCase(signinUser.rejected, (state, { payload }) => {
      console.log('rejected1', state, payload);
      state.isLoading = false;
      state.isSuccess = false;
      state.message = 'Login Error';
      console.log('rejected2', state, payload);
    });
  },
});

export default signinSlice.reducer;
