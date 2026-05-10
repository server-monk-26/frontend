import axiosInstance from '../../api/axiosInstance';
import { ENDPOINTS } from '../../api/endpoints';

export const fetchPermissionsApi = (params) =>
  axiosInstance.get(ENDPOINTS.PERMISSIONS, { params });

export const createPermissionApi = (data) =>
  axiosInstance.post(ENDPOINTS.PERMISSIONS, data);
