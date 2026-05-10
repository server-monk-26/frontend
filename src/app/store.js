import { configureStore } from '@reduxjs/toolkit';
import authReducer         from '../features/auth/authSlice';
import organisationReducer from '../features/organisation/organisationSlice';
import permissionReducer   from '../features/permission/permissionSlice';
import legalEntityReducer  from '../features/legalentity/legalEntitySlice';
import storageUnitReducer  from '../features/storageunit/storageUnitSlice';
import uiReducer           from './uiSlice';

export const store = configureStore({
  reducer: {
    auth:         authReducer,
    organisation: organisationReducer,
    permission:   permissionReducer,
    legalEntity:  legalEntityReducer,
    storageUnit:  storageUnitReducer,
    ui:           uiReducer,
  },
});
