import { Navigate } from 'react-router-dom';
import { useRoles } from '../hooks/useRoles';
import { useAuth }  from '../hooks/useAuth';

const ONBOARDING_KEY = (tenantId) => `billflow-onboarding-${tenantId}`;

const DefaultRedirect = () => {
  const { hasAnyRole } = useRoles();
  const { user }       = useAuth();

  if (hasAnyRole(['ADMIN'])) {
    const done = user?.tenantId
      ? localStorage.getItem(ONBOARDING_KEY(user.tenantId))
      : null;
    if (!done) return <Navigate to="/app/onboarding" replace />;
    return <Navigate to="/app/dashboard" replace />;
  }

  return <Navigate to="/app/organisations" replace />;
};

export default DefaultRedirect;
