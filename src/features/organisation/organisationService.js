import axiosInstance from '../../api/axiosInstance';
import { ENDPOINTS } from '../../api/endpoints';

export const fetchOrganisationsApi = (params) =>
  axiosInstance.get(ENDPOINTS.ORGANISATIONS, { params });

export const fetchOrganisationByIdApi = (id) =>
  axiosInstance.get(ENDPOINTS.ORGANISATION_BY_ID(id));

export const createOrganisationApi = (data) =>
  axiosInstance.post(ENDPOINTS.ORGANISATIONS, data);
