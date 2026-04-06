import { createSlice } from '@reduxjs/toolkit';

const listSlice = createSlice({
  name: 'serviceList',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {
    fetchListRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchListSuccess: (state, action) => {
      state.loading = false;
      state.items = action.payload;
    },
    fetchListFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { fetchListRequest, fetchListSuccess, fetchListFailure } = listSlice.actions;
export default listSlice.reducer;