import { useSelector } from 'react-redux';
import {
  selectCurrentUser,
  selectIsAuthenticated,
  selectPasswordChangeReq,
  selectUserRoles,
} from '../features/auth/authSlice';

export const useAuth = () => ({
  user:                   useSelector(selectCurrentUser),
  isAuthenticated:        useSelector(selectIsAuthenticated),
  passwordChangeRequired: useSelector(selectPasswordChangeReq),
  roles:                  useSelector(selectUserRoles),
});
