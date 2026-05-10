import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch } from 'react-redux';
import { legalEntitySchema } from './legalEntityValidation';
import { createLegalEntityApi, updateLegalEntityApi } from './legalEntityService';
import { appendLegalEntity, updateLegalEntityInList } from './legalEntitySlice';
import { useToast } from '../../hooks/useToast';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import styles from './LegalEntityForm.module.css';

const STATUS_OPTIONS = [
  { value: 'ACTIVE',   label: 'Active'   },
  { value: 'INACTIVE', label: 'Inactive' },
];

/* entity = null → create mode | entity = object → edit mode */
const LegalEntityForm = ({ entity = null, onSuccess, onCancel, submitLabel, cancelLabel }) => {
  const dispatch   = useDispatch();
  const toast      = useToast();
  const isEdit     = !!entity;
  const [apiError, setApiError] = useState(null);

  const defaultValues = isEdit
    ? {
        name:         entity.name         ?? '',
        email:        entity.email        ?? '',
        phoneNo:      entity.phoneNo      ?? '',
        website:      entity.website      ?? '',
        addressLine1: entity.addressLine1 ?? '',
        addressLine2: entity.addressLine2 ?? '',
        city:         entity.city         ?? '',
        state:        entity.state        ?? '',
        pincode:      entity.pincode      ?? '',
        gstNo:        entity.gstNo        ?? '',
        panNo:        entity.panNo        ?? '',
        status:       entity.status       ?? 'ACTIVE',
      }
    : { status: 'ACTIVE' };

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } =
    useForm({ resolver: yupResolver(legalEntitySchema), defaultValues });

  useEffect(() => {
    if (isEdit) reset(defaultValues);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entity?.id]);

  const onSubmit = async (formData) => {
    setApiError(null);
    try {
      const res = isEdit
        ? await updateLegalEntityApi(entity.id, formData)
        : await createLegalEntityApi(formData);

      if (res.data.success) {
        if (isEdit) {
          dispatch(updateLegalEntityInList(res.data.data));
          toast.success(`"${res.data.data.name}" updated successfully.`);
        } else {
          dispatch(appendLegalEntity(res.data.data));
          toast.success(`Legal entity "${res.data.data.name}" created successfully.`);
        }
        onSuccess(res.data.data);
      } else {
        setApiError(res.data.message || 'Operation failed.');
      }
    } catch (err) {
      if (import.meta.env.DEV) console.error('[LegalEntityForm]', err);
      const errorCode = err.response?.data?.errorCode;
      if (errorCode === 'DUPLICATE_RESOURCE') {
        setApiError(err.response.data.message || 'A legal entity with this name or GST number already exists.');
      } else {
        setApiError(err.response?.data?.message || 'Something went wrong. Please try again.');
      }
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className={styles.form}>
      {apiError && <ErrorMessage message={apiError} />}

      {/* ── Basic Information ─────────────────────────── */}
      <p className={styles.sectionLabel}>Basic Information</p>

      {/* Name + Status in the same row */}
      <div className={styles.row2}>
        <Input
          label="Legal Entity Name"
          name="name"
          placeholder="Acme Trading Pvt Ltd"
          register={register('name')}
          error={errors.name?.message}
        />
        <div className={styles.selectWrapper}>
          <label htmlFor="le-status" className={styles.selectLabel}>Status</label>
          <select
            id="le-status"
            className={`${styles.select} ${errors.status ? styles.selectError : ''}`}
            {...register('status')}
          >
            <option value="">Select status…</option>
            {STATUS_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
          {errors.status && (
            <span className={styles.errorText} role="alert">{errors.status.message}</span>
          )}
        </div>
      </div>

      <div className={styles.row2}>
        <Input
          label="Email"
          name="email"
          type="email"
          placeholder="accounts@acme.com"
          register={register('email')}
          error={errors.email?.message}
        />
        <Input
          label="Phone Number"
          name="phoneNo"
          type="tel"
          placeholder="+912345678901"
          register={register('phoneNo')}
          error={errors.phoneNo?.message}
        />
      </div>

      <Input
        label="Website"
        name="website"
        placeholder="https://acme.com"
        register={register('website')}
        error={errors.website?.message}
      />

      {/* ── Address ────────────────────────────────────── */}
      <p className={styles.sectionLabel}>Address</p>

      {/* Address lines side-by-side */}
      <div className={styles.row2}>
        <Input
          label="Address Line 1"
          name="addressLine1"
          placeholder="Plot No. 12, MIDC"
          register={register('addressLine1')}
          error={errors.addressLine1?.message}
        />
        <Input
          label="Address Line 2"
          name="addressLine2"
          placeholder="Andheri East (optional)"
          register={register('addressLine2')}
          error={errors.addressLine2?.message}
        />
      </div>

      <div className={styles.row3}>
        <Input
          label="City"
          name="city"
          placeholder="Mumbai"
          register={register('city')}
          error={errors.city?.message}
        />
        <Input
          label="State"
          name="state"
          placeholder="Maharashtra"
          register={register('state')}
          error={errors.state?.message}
        />
        <Input
          label="Pincode"
          name="pincode"
          placeholder="400093"
          register={register('pincode')}
          error={errors.pincode?.message}
        />
      </div>

      {/* ── Tax Details ────────────────────────────────── */}
      <p className={styles.sectionLabel}>Tax Details</p>

      <div className={styles.row2}>
        <Input
          label="GST Number"
          name="gstNo"
          placeholder="27AABCU9603R1ZX (optional)"
          register={register('gstNo')}
          error={errors.gstNo?.message}
        />
        <Input
          label="PAN Number"
          name="panNo"
          placeholder="AABCU9603R (optional)"
          register={register('panNo')}
          error={errors.panNo?.message}
        />
      </div>

      {/* ── Actions ────────────────────────────────────── */}
      <div className={styles.actions}>
        {onCancel && (
          <Button type="button" variant="ghost" onClick={onCancel}>
            {cancelLabel || 'Cancel'}
          </Button>
        )}
        <Button type="submit" variant="primary" loading={isSubmitting} disabled={isSubmitting}>
          {submitLabel || (isEdit ? 'Save Changes' : 'Create Legal Entity')}
        </Button>
      </div>
    </form>
  );
};

export default LegalEntityForm;
