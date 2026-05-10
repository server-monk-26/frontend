import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch } from 'react-redux';
import { createPermissionSchema } from './permissionValidation';
import { createPermissionApi } from './permissionService';
import { appendPermission } from './permissionSlice';
import { useToast } from '../../hooks/useToast';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import styles from './PermissionCreateForm.module.css';

const PermissionCreateForm = ({ onSuccess }) => {
  const dispatch = useDispatch();
  const toast    = useToast();
  const [apiError, setApiError] = useState(null);

  const { register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm({ resolver: yupResolver(createPermissionSchema) });

  const onSubmit = async (formData) => {
    setApiError(null);
    try {
      const res = await createPermissionApi(formData);
      if (res.data.success) {
        dispatch(appendPermission(res.data.data));
        toast.success(`Permission "${res.data.data.permissionCode}" created.`);
        onSuccess();
      } else {
        setApiError(res.data.message || 'Failed to create permission.');
      }
    } catch (err) {
      if (process.env.NODE_ENV === 'development') console.error('[PermissionCreateForm]', err);
      const errorCode = err.response?.data?.errorCode;
      if (errorCode === 'DUPLICATE_RESOURCE') {
        setApiError('Permission code already exists.');
      } else if (errorCode === 'VALIDATION_ERROR') {
        setApiError('Code must be uppercase letters, numbers, and underscores only.');
      } else {
        setApiError(err.response?.data?.message || 'Failed to create permission.');
      }
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className={styles.form}>
      {apiError && <ErrorMessage message={apiError} />}

      <Input
        label="Permission Code"
        name="permissionCode"
        placeholder="EMPLOYEE_CREATE"
        register={register('permissionCode')}
        error={errors.permissionCode?.message}
      />
      <Input
        label="Permission Name"
        name="permissionName"
        placeholder="Create Employee"
        register={register('permissionName')}
        error={errors.permissionName?.message}
      />

      <div className={styles.textareaWrapper}>
        <label htmlFor="description" className={styles.label}>
          Description <span className={styles.optional}>(optional)</span>
        </label>
        <textarea
          id="description"
          className={styles.textarea}
          placeholder="Allows creation of new employees"
          rows={3}
          {...register('description')}
        />
        {errors.description && (
          <span className={styles.errorText} role="alert">{errors.description.message}</span>
        )}
      </div>

      <div className={styles.actions}>
        <Button type="submit" variant="primary" loading={isSubmitting} disabled={isSubmitting}>
          Create Permission
        </Button>
      </div>
    </form>
  );
};

export default PermissionCreateForm;
