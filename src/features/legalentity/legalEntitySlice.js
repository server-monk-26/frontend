import { createSlice } from '@reduxjs/toolkit';

const legalEntitySlice = createSlice({
  name: 'legalEntity',
  initialState: {
    list:       [],
    pagination: { page: 0, size: 10, totalElements: 0, totalPages: 0 },
    selected:   null,
    loading:    false,
    error:      null,
  },
  reducers: {
    fetchLegalEntitiesStart:   (state) => { state.loading = true; state.error = null; },
    fetchLegalEntitiesSuccess: (state, action) => {
      state.loading = false;
      state.list    = action.payload.content;
      state.pagination = {
        page:          action.payload.page,
        size:          action.payload.size,
        totalElements: action.payload.totalElements,
        totalPages:    action.payload.totalPages,
      };
    },
    fetchLegalEntitiesFailure: (state, action) => { state.loading = false; state.error = action.payload; },
    setSelectedLegalEntity:    (state, action) => { state.selected = action.payload; },
    appendLegalEntity:         (state, action) => {
      state.list.unshift(action.payload);
      state.pagination.totalElements += 1;
    },
    updateLegalEntityInList:   (state, action) => {
      const idx = state.list.findIndex((e) => e.id === action.payload.id);
      if (idx !== -1) state.list[idx] = action.payload;
      if (state.selected?.id === action.payload.id) state.selected = action.payload;
    },
  },
});

export const {
  fetchLegalEntitiesStart, fetchLegalEntitiesSuccess, fetchLegalEntitiesFailure,
  setSelectedLegalEntity, appendLegalEntity, updateLegalEntityInList,
} = legalEntitySlice.actions;

export default legalEntitySlice.reducer;
