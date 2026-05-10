import axios from 'axios';
import axiosInstance from '../../api/axiosInstance';
import { ENDPOINTS } from '../../api/endpoints';

export const loginApi = (username, password) =>
  axios.post(ENDPOINTS.LOGIN, { username, password });

export const refreshTokenApi = (refreshTokenId) =>
  axios.post(ENDPOINTS.REFRESH_TOKEN, { refreshTokenId });

export const logoutApi = (refreshTokenId) =>
  axiosInstance.post(ENDPOINTS.LOGOUT, { refreshTokenId });

export const changePasswordApi = (oldPassword, newPassword) =>
  axiosInstance.post(ENDPOINTS.CHANGE_PASSWORD, { oldPassword, newPassword });

export const fetchUserRolesApi = (userId) =>
  axiosInstance.get(ENDPOINTS.USER_ROLES(userId));

export const fetchUserByIdApi = (userId) =>
  axiosInstance.get(ENDPOINTS.USER_BY_ID(userId));
