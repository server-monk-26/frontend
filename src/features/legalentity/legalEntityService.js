import axiosInstance from '../../api/axiosInstance';
import { ENDPOINTS } from '../../api/endpoints';

export const fetchLegalEntitiesApi = (params) =>
  axiosInstance.get(ENDPOINTS.LEGAL_ENTITIES, { params });

export const fetchLegalEntityByIdApi = (id) =>
  axiosInstance.get(ENDPOINTS.LEGAL_ENTITY_BY_ID(id));

export const createLegalEntityApi = (data) =>
  axiosInstance.post(ENDPOINTS.LEGAL_ENTITIES, data);

export const updateLegalEntityApi = (id, data) =>
  axiosInstance.put(ENDPOINTS.LEGAL_ENTITY_BY_ID(id), data);
