const BASE = import.meta.env.VITE_API_BASE_URL;

export const ENDPOINTS = {
  // Auth
  LOGIN:           `${BASE}/api/v1/auth/login`,
  REFRESH_TOKEN:   `${BASE}/api/v1/auth/refresh-token`,
  LOGOUT:          `${BASE}/api/v1/auth/logout`,
  CHANGE_PASSWORD: `${BASE}/api/v1/auth/change-password`,

  // Organisations
  ORGANISATIONS:      `${BASE}/api/v1/organisations`,
  ORGANISATION_BY_ID: (id) => `${BASE}/api/v1/organisations/${id}`,

  // Employees
  EMPLOYEES:      `${BASE}/api/v1/employees`,
  EMPLOYEE_BY_ID: (id) => `${BASE}/api/v1/employees/${id}`,

  // Users
  USERS:            `${BASE}/api/v1/users`,
  USER_BY_ID:       (id) => `${BASE}/api/v1/users/${id}`,
  USER_ROLES:       (userId) => `${BASE}/api/v1/users/${userId}/roles`,
  USER_ROLE_ASSIGN: (userId) => `${BASE}/api/v1/users/${userId}/roles`,
  USER_ROLE_REMOVE: (userId, roleId) => `${BASE}/api/v1/users/${userId}/roles/${roleId}`,

  // Roles
  ROLES:            `${BASE}/api/v1/roles`,
  ROLE_BY_ID:       (id) => `${BASE}/api/v1/roles/${id}`,
  ROLE_PERMISSIONS: (roleId) => `${BASE}/api/v1/roles/${roleId}/permissions`,

  // Permissions
  PERMISSIONS:      `${BASE}/api/v1/permissions`,
  PERMISSION_BY_ID: (id) => `${BASE}/api/v1/permissions/${id}`,

  // Sessions
  SESSIONS:      `${BASE}/api/v1/sessions`,
  SESSION_BY_ID: (id) => `${BASE}/api/v1/sessions/${id}`,

  // Audit Logs
  AUDIT_LOGS: `${BASE}/api/v1/audit-logs`,

  // Legal Entities
  LEGAL_ENTITIES:        `${BASE}/api/v1/legal-entities`,
  LEGAL_ENTITY_BY_ID:    (id) => `${BASE}/api/v1/legal-entities/${id}`,

  // Document Configurations (nested under legal entity)
  DOCUMENT_CONFIGS:      (legalEntityId) =>
    `${BASE}/api/v1/legal-entities/${legalEntityId}/document-configurations`,
  DOCUMENT_CONFIG_BY_ID: (legalEntityId, configId) =>
    `${BASE}/api/v1/legal-entities/${legalEntityId}/document-configurations/${configId}`,

  // Storage Units
  STORAGE_UNITS:      `${BASE}/api/v1/storage-units`,
  STORAGE_UNIT_BY_ID: (id) => `${BASE}/api/v1/storage-units/${id}`,
};
