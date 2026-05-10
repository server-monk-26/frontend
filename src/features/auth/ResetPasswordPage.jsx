import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { resetPasswordSchema } from './authValidation';
import { changePasswordApi } from './authService';
import { clearAuth } from './authSlice';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import styles from './ResetPasswordPage.module.css';

const ResetPasswordPage = () => {
  const dispatch  = useDispatch();
  const navigate  = useNavigate();
  const [apiError,   setApiError]   = useState(null);
  const [apiSuccess, setApiSuccess] = useState(false);

  const { register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm({ resolver: yupResolver(resetPasswordSchema) });

  const onSubmit = async ({ oldPassword, newPassword }) => {
    setApiError(null);
    try {
      const response = await changePasswordApi(oldPassword, newPassword);
      if (response.data.success) {
        setApiSuccess(true);
        // setExpired: false — password change is intentional, not a session expiry
        dispatch(clearAuth({ setExpired: false }));
        setTimeout(() => navigate('/login'), 2000);
      }
    } catch (err) {
      if (import.meta.env.DEV) console.error('[ResetPasswordPage]', err);
      const errorCode = err.response?.data?.errorCode;
      if (errorCode === 'INVALID_CREDENTIALS') {
        setApiError('Current password is incorrect.');
      } else if (errorCode === 'VALIDATION_ERROR') {
        setApiError('New password does not meet requirements.');
      } else {
        setApiError(err.response?.data?.message || 'Failed to change password. Please try again.');
      }
    }
  };

  if (apiSuccess) {
    return (
      <div className={styles.successWrapper}>
        <span className={styles.successIcon}>✓</span>
        <p className={styles.successMsg}>Password changed successfully. Redirecting to login…</p>
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <h1 className={styles.title}>Set New Password</h1>
        <p className={styles.subtitle}>You must change your temporary password before continuing.</p>
      </div>

      {apiError && <ErrorMessage message={apiError} />}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className={styles.form}>
        <Input
          label="Temporary Password"
          name="oldPassword"
          type="password"
          placeholder="Enter the temporary password you received"
          register={register('oldPassword')}
          error={errors.oldPassword?.message}
        />
        <Input
          label="New Password"
          name="newPassword"
          type="password"
          placeholder="Min 8 chars, uppercase, number, special char"
          register={register('newPassword')}
          error={errors.newPassword?.message}
        />
        <Button type="submit" variant="primary" fullWidth loading={isSubmitting} disabled={isSubmitting}>
          Set Password &amp; Continue
        </Button>
        <Button
          type="button"
          variant="ghost"
          fullWidth
          onClick={() => { dispatch(clearAuth({ setExpired: false })); navigate('/login'); }}
        >
          Back to Login
        </Button>
      </form>
    </div>
  );
};

export default ResetPasswordPage;
