import { createSlice } from '@reduxjs/toolkit';

const permissionSlice = createSlice({
  name: 'permission',
  initialState: {
    list:       [],
    pagination: { page: 0, size: 10, totalElements: 0, totalPages: 0 },
    loading:    false,
    error:      null,
  },
  reducers: {
    fetchPermsStart:   (state) => { state.loading = true; state.error = null; },
    fetchPermsSuccess: (state, action) => {
      state.loading = false;
      state.list    = action.payload.content;
      state.pagination = {
        page:          action.payload.page,
        size:          action.payload.size,
        totalElements: action.payload.totalElements,
        totalPages:    action.payload.totalPages,
      };
    },
    fetchPermsFailure: (state, action) => { state.loading = false; state.error = action.payload; },
    appendPermission:  (state, action) => {
      state.list.unshift(action.payload);
      state.pagination.totalElements += 1;
    },
  },
});

export const {
  fetchPermsStart, fetchPermsSuccess, fetchPermsFailure, appendPermission,
} = permissionSlice.actions;

export default permissionSlice.reducer;
