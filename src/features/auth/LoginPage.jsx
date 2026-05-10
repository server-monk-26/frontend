import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { loginSchema } from './authValidation';
import { loginApi, fetchUserRolesApi, fetchUserByIdApi } from './authService';
import {
  setCredentials,
  setRoles,
  setPasswordChangeRequired,
  clearSessionExpiredFlag,
  selectSessionExpired,
} from './authSlice';
import { decodeToken } from '../../utils/tokenUtils';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import styles from './LoginPage.module.css';

const LoginPage = () => {
  const dispatch       = useDispatch();
  const navigate       = useNavigate();
  const sessionExpired = useSelector(selectSessionExpired);
  const [apiError, setApiError] = useState(null);

  const { register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm({ resolver: yupResolver(loginSchema) });

  useEffect(() => {
    return () => { dispatch(clearSessionExpiredFlag()); };
  }, [dispatch]);

  const onSubmit = async ({ username, password }) => {
    setApiError(null);
    dispatch(clearSessionExpiredFlag());
    try {
      const response = await loginApi(username, password);
      const { success, data, message } = response.data;

      if (!success) {
        setApiError(message || 'Login failed');
        return;
      }

      // Store tokens — axiosInstance interceptor can now attach Bearer header
      dispatch(setCredentials({
        accessToken:    data.accessToken,
        refreshTokenId: data.refreshTokenId,
      }));

      // JWT carries no roles or passwordChangeRequired — fetch both in parallel
      const decoded = decodeToken(data.accessToken);
      const [rolesResult, userResult] = await Promise.allSettled([
        fetchUserRolesApi(decoded.id),
        fetchUserByIdApi(decoded.id),
      ]);

      if (rolesResult.status === 'fulfilled' && rolesResult.value.data.success) {
        const roles = rolesResult.value.data.data.roles.map((r) => r.roleName);
        dispatch(setRoles(roles));
      } else if (import.meta.env.DEV) {
        console.warn('[LoginPage] Could not fetch user roles:', rolesResult.reason);
      }

      if (userResult.status === 'fulfilled' && userResult.value.data.success) {
        const { passwordChangeRequired } = userResult.value.data.data;
        dispatch(setPasswordChangeRequired(Boolean(passwordChangeRequired)));
      } else if (import.meta.env.DEV) {
        console.warn('[LoginPage] Could not fetch user profile:', userResult.reason);
      }

      // ProtectedRoute will redirect to /reset-password if passwordChangeRequired is true
      navigate('/app');

    } catch (err) {
      if (import.meta.env.DEV) console.error('[LoginPage]', err);
      const errorCode = err.response?.data?.errorCode;
      if (errorCode === 'INVALID_CREDENTIALS') {
        setApiError('Invalid username or password.');
      } else if (errorCode === 'ACCOUNT_LOCKED') {
        setApiError('Your account has been locked. Please contact your administrator.');
      } else if (errorCode === 'ACCOUNT_INACTIVE') {
        setApiError('Your account is inactive. Please contact your administrator.');
      } else {
        setApiError(err.response?.data?.message || 'An unexpected error occurred. Please try again.');
      }
    }
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <h1 className={styles.title}>Sign In</h1>
        <p className={styles.subtitle}>Access your BillFlow dashboard</p>
      </div>

      {sessionExpired && (
        <ErrorMessage message="Your session has expired. Please sign in again." />
      )}
      {apiError && <ErrorMessage message={apiError} />}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className={styles.form}>
        <Input
          label="Username"
          name="username"
          type="text"
          placeholder="Enter your username"
          register={register('username')}
          error={errors.username?.message}
        />
        <Input
          label="Password"
          name="password"
          type="password"
          placeholder="Enter your password"
          register={register('password')}
          error={errors.password?.message}
        />
        <Button
          type="submit"
          variant="primary"
          fullWidth
          loading={isSubmitting}
          disabled={isSubmitting}
        >
          Sign In
        </Button>
      </form>
    </div>
  );
};

export default LoginPage;
