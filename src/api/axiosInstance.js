import axios from 'axios';
import { store } from '../app/store';
import { setAccessToken, clearAuth } from '../features/auth/authSlice';
import { ENDPOINTS } from './endpoints';

const axiosInstance = axios.create({
  headers: { 'Content-Type': 'application/json' },
});

const PUBLIC_ENDPOINTS = [
  ENDPOINTS.LOGIN,
  ENDPOINTS.REFRESH_TOKEN,
];

axiosInstance.interceptors.request.use(
  (config) => {
    const isPublic = PUBLIC_ENDPOINTS.some((url) => config.url === url);
    if (!isPublic) {
      const token = store.getState().auth.accessToken;
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

let isRefreshing = false;
let failedQueue  = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) reject(error);
    else resolve(token);
  });
  failedQueue = [];
};

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    const isPublic = PUBLIC_ENDPOINTS.some((url) => originalRequest.url === url);
    const is401    = error.response?.status === 401;

    if (!is401 || isPublic || originalRequest._retry) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({ resolve, reject });
      })
        .then((token) => {
          originalRequest.headers.Authorization = `Bearer ${token}`;
          return axiosInstance(originalRequest);
        })
        .catch((err) => Promise.reject(err));
    }

    isRefreshing = true;

    const refreshTokenId = store.getState().auth.refreshTokenId;

    if (!refreshTokenId) {
      store.dispatch(clearAuth());
      isRefreshing = false;
      processQueue(new Error('No refresh token'), null);
      return Promise.reject(error);
    }

    try {
      const response = await axios.post(ENDPOINTS.REFRESH_TOKEN, { refreshTokenId });
      const { accessToken } = response.data.data;

      store.dispatch(setAccessToken(accessToken));
      axiosInstance.defaults.headers.common.Authorization = `Bearer ${accessToken}`;
      processQueue(null, accessToken);

      originalRequest.headers.Authorization = `Bearer ${accessToken}`;
      return axiosInstance(originalRequest);

    } catch (refreshError) {
      processQueue(refreshError, null);
      store.dispatch(clearAuth());
      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  }
);

export default axiosInstance;
