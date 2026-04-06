import { createSlice } from '@reduxjs/toolkit';

const detailsSlice = createSlice({
  name: 'serviceDetails',
  initialState: {
    item: null,
    loading: false,
    error: null,
  },
  reducers: {
    fetchDetailsRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchDetailsSuccess: (state, action) => {
      state.loading = false;
      state.item = action.payload;
    },
    fetchDetailsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    clearDetails: (state) => {
      state.item = null;
      state.error = null;
    }
  },
});

export const { fetchDetailsRequest, fetchDetailsSuccess, fetchDetailsFailure, clearDetails } = detailsSlice.actions;
export default detailsSlice.reducer;