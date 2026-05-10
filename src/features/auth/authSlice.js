import { createSlice } from '@reduxjs/toolkit';
import { decodeToken } from '../../utils/tokenUtils';

const initialState = {
  accessToken:            sessionStorage.getItem('accessToken') || null,
  refreshTokenId:         sessionStorage.getItem('refreshTokenId') || null,
  user:                   null,
  isAuthenticated:        false,
  passwordChangeRequired: false,
  sessionExpired:         false,
};

if (initialState.accessToken) {
  try {
    const decoded   = decodeToken(initialState.accessToken);
    const savedRoles = sessionStorage.getItem('userRoles');
    decoded.roles   = savedRoles ? JSON.parse(savedRoles) : [];
    initialState.user            = decoded;
    initialState.isAuthenticated = true;
    // Rehydrate passwordChangeRequired so page-refresh still redirects to /reset-password
    const savedPCR = sessionStorage.getItem('passwordChangeRequired');
    initialState.passwordChangeRequired = savedPCR ? JSON.parse(savedPCR) : false;
  } catch {
    initialState.accessToken    = null;
    initialState.refreshTokenId = null;
    sessionStorage.clear();
  }
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      const { accessToken, refreshTokenId } = action.payload;
      state.accessToken    = accessToken;
      state.refreshTokenId = refreshTokenId;
      state.user           = decodeToken(accessToken);
      state.user.roles     = [];   // populated separately by setRoles after API call
      state.isAuthenticated        = true;
      state.passwordChangeRequired = false;
      state.sessionExpired         = false;
      sessionStorage.setItem('accessToken', accessToken);
      sessionStorage.setItem('refreshTokenId', refreshTokenId);
    },

    setRoles: (state, action) => {
      if (state.user) {
        state.user = { ...state.user, roles: action.payload };
      }
      sessionStorage.setItem('userRoles', JSON.stringify(action.payload));
    },

    setPasswordChangeRequired: (state, action) => {
      state.passwordChangeRequired = action.payload;
      sessionStorage.setItem('passwordChangeRequired', JSON.stringify(action.payload));
    },

    setAccessToken: (state, action) => {
      state.accessToken = action.payload;
      sessionStorage.setItem('accessToken', action.payload);
    },

    clearPasswordChangeFlag: (state) => {
      state.passwordChangeRequired = false;
      sessionStorage.removeItem('passwordChangeRequired');
    },

    /**
     * Pass { setExpired: false } for intentional logout and password change.
     * Leave empty (or omit payload) only for token-refresh failures so the
     * "session expired" banner shows on the login page.
     */
    clearAuth: (state, action) => {
      state.accessToken            = null;
      state.refreshTokenId         = null;
      state.user                   = null;
      state.isAuthenticated        = false;
      state.passwordChangeRequired = false;
      state.sessionExpired         = action.payload?.setExpired !== false;
      sessionStorage.removeItem('accessToken');
      sessionStorage.removeItem('refreshTokenId');
      sessionStorage.removeItem('userRoles');
      sessionStorage.removeItem('passwordChangeRequired');
    },

    clearSessionExpiredFlag: (state) => {
      state.sessionExpired = false;
    },
  },
});

export const {
  setCredentials,
  setRoles,
  setPasswordChangeRequired,
  setAccessToken,
  clearAuth,
  clearPasswordChangeFlag,
  clearSessionExpiredFlag,
} = authSlice.actions;

export default authSlice.reducer;

export const selectCurrentUser        = (state) => state.auth.user;
export const selectIsAuthenticated    = (state) => state.auth.isAuthenticated;
export const selectPasswordChangeReq  = (state) => state.auth.passwordChangeRequired;
export const selectUserRoles          = (state) => state.auth.user?.roles ?? [];
export const selectSessionExpired     = (state) => state.auth.sessionExpired;
