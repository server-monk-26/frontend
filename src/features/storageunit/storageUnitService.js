import axiosInstance from '../../api/axiosInstance';
import { ENDPOINTS } from '../../api/endpoints';

export const fetchStorageUnitsApi = (params) =>
  axiosInstance.get(ENDPOINTS.STORAGE_UNITS, { params });

export const fetchStorageUnitByIdApi = (id) =>
  axiosInstance.get(ENDPOINTS.STORAGE_UNIT_BY_ID(id));

export const createStorageUnitApi = (data) =>
  axiosInstance.post(ENDPOINTS.STORAGE_UNITS, data);

export const updateStorageUnitApi = (id, data) =>
  axiosInstance.put(ENDPOINTS.STORAGE_UNIT_BY_ID(id), data);
