import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch } from 'react-redux';
import { createOrganisationSchema } from './organisationValidation';
import { createOrganisationApi } from './organisationService';
import { appendOrg } from './organisationSlice';
import { useToast } from '../../hooks/useToast';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import { ORG_STATUS_OPTIONS } from '../../constants/statusOptions';
import styles from './OrganisationCreateForm.module.css';

const OrganisationCreateForm = ({ onSuccess }) => {
  const dispatch = useDispatch();
  const toast    = useToast();
  const [apiError, setApiError] = useState(null);
  const [createdAdminInfo, setCreatedAdminInfo] = useState(null);

  const { register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm({ resolver: yupResolver(createOrganisationSchema) });

  const onSubmit = async (formData) => {
    setApiError(null);
    try {
      const res = await createOrganisationApi(formData);
      if (res.data.success) {
        const org = res.data.data;
        dispatch(appendOrg(org));
        if (org.adminUser) {
          setCreatedAdminInfo(org.adminUser);
        } else {
          toast.success(`Organisation "${org.organisationName}" created successfully.`);
          onSuccess();
        }
      } else {
        setApiError(res.data.message || 'Failed to create organisation.');
      }
    } catch (err) {
      if (process.env.NODE_ENV === 'development') console.error('[OrganisationCreateForm]', err);
      const errorCode = err.response?.data?.errorCode;
      if (errorCode === 'DUPLICATE_RESOURCE') {
        setApiError('An organisation with this email already exists.');
      } else {
        setApiError(err.response?.data?.message || 'Failed to create organisation.');
      }
    }
  };

  if (createdAdminInfo) {
    return (
      <div className={styles.successWrapper}>
        <div className={styles.successIcon}>✓</div>
        <h3 className={styles.successTitle}>Organisation Created</h3>
        <p className={styles.successSubtitle}>
          Save the admin credentials below — the temporary password will not be shown again.
        </p>
        <div className={styles.credCard}>
          <div className={styles.credRow}>
            <span className={styles.credLabel}>Username</span>
            <code className={styles.credValue}>{createdAdminInfo.username}</code>
          </div>
          <div className={styles.credRow}>
            <span className={styles.credLabel}>Employee Code</span>
            <code className={styles.credValue}>{createdAdminInfo.employeeCode}</code>
          </div>
          <div className={styles.credRow}>
            <span className={styles.credLabel}>Temporary Password</span>
            <code className={styles.credValue}>{createdAdminInfo.temporaryPassword}</code>
          </div>
        </div>
        <Button variant="primary" fullWidth onClick={onSuccess}>Done</Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className={styles.form}>
      {apiError && <ErrorMessage message={apiError} />}

      <div className={styles.row}>
        <Input
          label="Organisation Name"
          name="organisationName"
          placeholder="Acme Corp"
          register={register('organisationName')}
          error={errors.organisationName?.message}
        />
      </div>

      <div className={styles.row2}>
        <Input
          label="Owner First Name"
          name="ownerFirstName"
          placeholder="John"
          register={register('ownerFirstName')}
          error={errors.ownerFirstName?.message}
        />
        <Input
          label="Owner Last Name"
          name="ownerLastName"
          placeholder="Doe"
          register={register('ownerLastName')}
          error={errors.ownerLastName?.message}
        />
      </div>

      <div className={styles.row2}>
        <Input
          label="Owner Email"
          name="ownerEmail"
          type="email"
          placeholder="john.doe@acme.com"
          register={register('ownerEmail')}
          error={errors.ownerEmail?.message}
        />
        <Input
          label="Owner Phone"
          name="ownerPhone"
          type="tel"
          placeholder="+911234567890"
          register={register('ownerPhone')}
          error={errors.ownerPhone?.message}
        />
      </div>

      <div className={styles.row}>
        <div className={styles.selectWrapper}>
          <label htmlFor="status" className={styles.selectLabel}>Status</label>
          <select
            id="status"
            className={`${styles.select} ${errors.status ? styles.selectError : ''}`}
            {...register('status')}
          >
            <option value="">Select status…</option>
            {ORG_STATUS_OPTIONS.filter((o) => o.value !== 'SUSPENDED').map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
          {errors.status && <span className={styles.errorText} role="alert">{errors.status.message}</span>}
        </div>
      </div>

      <div className={styles.actions}>
        <Button type="submit" variant="primary" loading={isSubmitting} disabled={isSubmitting}>
          Create Organisation
        </Button>
      </div>
    </form>
  );
};

export default OrganisationCreateForm;
