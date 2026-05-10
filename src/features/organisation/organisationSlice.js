import { createSlice } from '@reduxjs/toolkit';

const organisationSlice = createSlice({
  name: 'organisation',
  initialState: {
    list:       [],
    pagination: { page: 0, size: 10, totalElements: 0, totalPages: 0 },
    selectedOrg: null,
    loading:    false,
    error:      null,
  },
  reducers: {
    fetchOrgsStart:   (state) => { state.loading = true; state.error = null; },
    fetchOrgsSuccess: (state, action) => {
      state.loading = false;
      state.list    = action.payload.content;
      state.pagination = {
        page:          action.payload.page,
        size:          action.payload.size,
        totalElements: action.payload.totalElements,
        totalPages:    action.payload.totalPages,
      };
    },
    fetchOrgsFailure: (state, action) => { state.loading = false; state.error = action.payload; },
    setSelectedOrg:   (state, action) => { state.selectedOrg = action.payload; },
    appendOrg:        (state, action) => {
      state.list.unshift(action.payload);
      state.pagination.totalElements += 1;
    },
  },
});

export const {
  fetchOrgsStart, fetchOrgsSuccess, fetchOrgsFailure,
  setSelectedOrg, appendOrg,
} = organisationSlice.actions;

export default organisationSlice.reducer;
