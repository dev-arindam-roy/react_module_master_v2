import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { apiWithToken } from '../../config/axios';

// INITIAL STATE
const initialState = {
  data: {},
  isLoading: false,
  message: null,
  isSuccess: false,
};

export const addUser = createAsyncThunk('user/adduser', async (data) => {
  try {
    const response = await apiWithToken.post('adduser', data);
    return response?.data;
  } catch (err) {
    return err.response?.data || 'failed';
  }
});

export const addUserSlice = createSlice({
  name: 'addUser',
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder.addCase(addUser.pending, (state, { payload }) => {
      console.log('pending1', state, payload);
      state.isLoading = true;
      state.message = '';
      state.isSuccess = false;
      console.log('pending2', state, payload);
    });
    builder.addCase(addUser.fulfilled, (state, { payload }) => {
      console.log('fulfilled1', state, payload);
      state.data = payload;
      state.isLoading = false;
      state.isSuccess = true;
      state.message = 'User added successfully';
      console.log('fulfilled2', state, payload);
    });
    builder.addCase(addUser.rejected, (state, { payload }) => {
      console.log('rejected1', state, payload);
      state.isLoading = false;
      state.isSuccess = false;
      state.message = '';
      console.log('rejected2', state, payload);
    });
  },
});

export default addUserSlice.reducer;
