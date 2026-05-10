import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const ProtectedRoute = () => {
  const { isAuthenticated, passwordChangeRequired } = useAuth();

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (passwordChangeRequired) return <Navigate to="/reset-password" replace />;

  return <Outlet />;
};

export default ProtectedRoute;
