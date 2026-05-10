import { createSlice } from '@reduxjs/toolkit';

const storageUnitSlice = createSlice({
  name: 'storageUnit',
  initialState: {
    list:       [],
    pagination: { page: 0, size: 10, totalElements: 0, totalPages: 0 },
    selected:   null,
    loading:    false,
    error:      null,
  },
  reducers: {
    fetchStorageUnitsStart:   (state) => { state.loading = true; state.error = null; },
    fetchStorageUnitsSuccess: (state, action) => {
      state.loading = false;
      state.list    = action.payload.content;
      state.pagination = {
        page:          action.payload.page,
        size:          action.payload.size,
        totalElements: action.payload.totalElements,
        totalPages:    action.payload.totalPages,
      };
    },
    fetchStorageUnitsFailure: (state, action) => { state.loading = false; state.error = action.payload; },
    setSelectedStorageUnit:   (state, action) => { state.selected = action.payload; },
    appendStorageUnit:        (state, action) => {
      state.list.unshift(action.payload);
      state.pagination.totalElements += 1;
    },
    updateStorageUnitInList:  (state, action) => {
      const idx = state.list.findIndex((u) => u.id === action.payload.id);
      if (idx !== -1) state.list[idx] = action.payload;
      if (state.selected?.id === action.payload.id) state.selected = action.payload;
    },
  },
});

export const {
  fetchStorageUnitsStart, fetchStorageUnitsSuccess, fetchStorageUnitsFailure,
  setSelectedStorageUnit, appendStorageUnit, updateStorageUnitInList,
} = storageUnitSlice.actions;

export default storageUnitSlice.reducer;
