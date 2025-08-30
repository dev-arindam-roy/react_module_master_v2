import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { apiWithToken } from '../../config/axios';

// INITIAL STATE
const initialState = {
  data: {},
  isLoading: false,
  message: null,
  isSuccess: false,
};

export const userProfile = createAsyncThunk('user/getprofile', async (data) => {
  try {
    const response = await apiWithToken.get('me', data);
    return response?.data;
  } catch (err) {
    return err.response?.data || 'failed';
  }
});

export const userProfileSlice = createSlice({
  name: 'userProfile',
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder.addCase(userProfile.pending, (state, { payload }) => {
      console.log('pending1', state, payload);
      state.isLoading = true;
      state.message = '';
      state.isSuccess = false;
      console.log('pending2', state, payload);
    });
    builder.addCase(userProfile.fulfilled, (state, { payload }) => {
      console.log('fulfilled1', state, payload);
      state.data = payload;
      state.isLoading = false;
      state.isSuccess = true;
      state.message = '';
      console.log('fulfilled2', state, payload);
    });
    builder.addCase(userProfile.rejected, (state, { payload }) => {
      console.log('rejected1', state, payload);
      state.isLoading = false;
      state.isSuccess = false;
      state.message = '';
      console.log('rejected2', state, payload);
    });
  },
});

export default userProfileSlice.reducer;
