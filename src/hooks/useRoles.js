import { useAuth } from './useAuth';

export const useRoles = () => {
  const { roles } = useAuth();

  const hasRole    = (role)    => roles.includes(role);
  const hasAnyRole = (roleArr) => roleArr.some((r) => roles.includes(r));

  return { hasRole, hasAnyRole };
};
