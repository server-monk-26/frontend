import axiosInstance from '../../api/axiosInstance';
import { ENDPOINTS } from '../../api/endpoints';

export const fetchAllDocumentConfigsApi = (legalEntityId) =>
  axiosInstance.get(ENDPOINTS.DOCUMENT_CONFIGS(legalEntityId));

export const updateDocumentConfigApi = (legalEntityId, documentConfigId, data) =>
  axiosInstance.put(ENDPOINTS.DOCUMENT_CONFIG_BY_ID(legalEntityId, documentConfigId), data);
