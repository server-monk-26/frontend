import { jwtDecode } from 'jwt-decode';

export const decodeToken = (token) => {
  const decoded = jwtDecode(token);
  return {
    id:                     decoded.userId,
    tenantId:               decoded.tenantId,
    username:               decoded.sub,
    roles:                  decoded.roles ?? [],
    passwordChangeRequired: decoded.passwordChangeRequired ?? false,
  };
};

export const isTokenExpired = (token) => {
  try {
    const { exp } = jwtDecode(token);
    return Date.now() >= exp * 1000;
  } catch {
    return true;
  }
};
