import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch } from 'react-redux';
import { createStorageUnitSchema, updateStorageUnitSchema } from './storageUnitValidation';
import { createStorageUnitApi, updateStorageUnitApi } from './storageUnitService';
import { fetchLegalEntitiesApi } from '../legalentity/legalEntityService';
import { appendStorageUnit, updateStorageUnitInList } from './storageUnitSlice';
import { useToast } from '../../hooks/useToast';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import styles from './StorageUnitForm.module.css';

const STATUS_OPTIONS = [
  { value: 'ACTIVE',   label: 'Active'   },
  { value: 'INACTIVE', label: 'Inactive' },
];

/* unit = null → create mode | unit = object → edit mode */
const StorageUnitForm = ({ unit = null, onSuccess, onCancel, submitLabel, cancelLabel }) => {
  const dispatch  = useDispatch();
  const toast     = useToast();
  const isEdit    = !!unit;
  const [apiError,      setApiError]      = useState(null);
  const [legalEntities, setLegalEntities] = useState([]);

  useEffect(() => {
    fetchLegalEntitiesApi({ page: 0, size: 100 })
      .then((res) => {
        if (res.data.success) setLegalEntities(res.data.data.content);
      })
      .catch(() => {});
  }, []);

  const defaultValues = isEdit
    ? {
        name:           unit.name           ?? '',
        addressLine1:   unit.addressLine1   ?? '',
        addressLine2:   unit.addressLine2   ?? '',
        city:           unit.city           ?? '',
        state:          unit.state          ?? '',
        pincode:        unit.pincode        ?? '',
        storeManagerId: unit.storeManagerId ?? '',
        status:         unit.status         ?? 'ACTIVE',
      }
    : { status: 'ACTIVE' };

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } =
    useForm({
      resolver: yupResolver(isEdit ? updateStorageUnitSchema : createStorageUnitSchema),
      defaultValues,
    });

  useEffect(() => {
    if (isEdit) reset(defaultValues);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unit?.id]);

  const onSubmit = async (formData) => {
    setApiError(null);
    try {
      const res = isEdit
        ? await updateStorageUnitApi(unit.id, formData)
        : await createStorageUnitApi(formData);

      if (res.data.success) {
        if (isEdit) {
          dispatch(updateStorageUnitInList(res.data.data));
          toast.success(`"${res.data.data.name}" updated successfully.`);
        } else {
          dispatch(appendStorageUnit(res.data.data));
          toast.success(`Storage unit "${res.data.data.name}" created successfully.`);
        }
        onSuccess(res.data.data);
      } else {
        setApiError(res.data.message || 'Operation failed.');
      }
    } catch (err) {
      if (import.meta.env.DEV) console.error('[StorageUnitForm]', err);
      const errorCode = err.response?.data?.errorCode;
      if (errorCode === 'DUPLICATE_RESOURCE') {
        setApiError('A storage unit with this name already exists.');
      } else if (errorCode === 'RESOURCE_NOT_FOUND') {
        setApiError(err.response.data.message || 'Legal entity or store manager not found.');
      } else {
        setApiError(err.response?.data?.message || 'Something went wrong. Please try again.');
      }
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className={styles.form}>
      {apiError && <ErrorMessage message={apiError} />}

      {/* ── Legal Entity (create only) ─────────────────── */}
      {!isEdit && (
        <div className={styles.selectWrapper}>
          <label htmlFor="su-legal-entity" className={styles.selectLabel}>Legal Entity</label>
          <select
            id="su-legal-entity"
            className={`${styles.select} ${errors.legalEntityId ? styles.selectError : ''}`}
            {...register('legalEntityId')}
          >
            <option value="">Select legal entity…</option>
            {legalEntities.map((le) => (
              <option key={le.id} value={le.id}>{le.name}</option>
            ))}
          </select>
          {errors.legalEntityId && (
            <span className={styles.errorText} role="alert">{errors.legalEntityId.message}</span>
          )}
        </div>
      )}

      {/* ── Basic Info ─────────────────────────────────── */}
      <p className={styles.sectionLabel}>Basic Information</p>

      <div className={styles.row2}>
        <Input
          label="Storage Unit Name"
          name="name"
          placeholder="Mumbai Main Warehouse"
          register={register('name')}
          error={errors.name?.message}
        />
        <div className={styles.selectWrapper}>
          <label htmlFor="su-status" className={styles.selectLabel}>Status</label>
          <select
            id="su-status"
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

      {/* ── Address ────────────────────────────────────── */}
      <p className={styles.sectionLabel}>Address</p>

      {/* Address lines side-by-side */}
      <div className={styles.row2}>
        <Input
          label="Address Line 1"
          name="addressLine1"
          placeholder="Shed No. 5, APMC Yard"
          register={register('addressLine1')}
          error={errors.addressLine1?.message}
        />
        <Input
          label="Address Line 2"
          name="addressLine2"
          placeholder="Near Gate 3 (optional)"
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
          placeholder="400088"
          register={register('pincode')}
          error={errors.pincode?.message}
        />
      </div>

      {/* ── Settings ───────────────────────────────────── */}
      <p className={styles.sectionLabel}>Settings</p>

      <Input
        label="Store Manager ID"
        name="storeManagerId"
        placeholder="Employee UUID (optional)"
        register={register('storeManagerId')}
        error={errors.storeManagerId?.message}
      />

      <div className={styles.actions}>
        {onCancel && (
          <Button type="button" variant="ghost" onClick={onCancel}>
            {cancelLabel || 'Cancel'}
          </Button>
        )}
        <Button type="submit" variant="primary" loading={isSubmitting} disabled={isSubmitting}>
          {submitLabel || (isEdit ? 'Save Changes' : 'Create Storage Unit')}
        </Button>
      </div>
    </form>
  );
};

export default StorageUnitForm;
