import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { updateDocumentConfigSchema } from './documentConfigValidation';
import { updateDocumentConfigApi } from './documentConfigService';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import styles from './DocumentConfigEditModal.module.css';

const DOC_TYPE_LABELS = {
  INVOICE:          'Invoice',
  QUOTATION:        'Quotation',
  PURCHASE_ORDER:   'Purchase Order',
  GRN:              'GRN',
  PAYMENT:          'Payment',
  DELIVERY_CHALLAN: 'Delivery Challan',
};

const DocumentConfigEditModal = ({ legalEntityId, config, onSuccess, onCancel }) => {
  const [apiError, setApiError] = useState(null);

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } =
    useForm({ resolver: yupResolver(updateDocumentConfigSchema) });

  useEffect(() => {
    if (config) {
      reset({
        prefix:             config.prefix             ?? '',
        startingNumber:     config.startingNumber     ?? 1,
        currentNumber:      config.currentNumber      ?? 1,
        signatureKey:       config.signatureKey       ?? '',
        termsAndConditions: config.termsAndConditions ?? '',
        footerNotes:        config.footerNotes        ?? '',
      });
    }
  }, [config, reset]);

  const onSubmit = async (formData) => {
    setApiError(null);
    try {
      const res = await updateDocumentConfigApi(legalEntityId, config.id, formData);
      if (res.data.success) {
        onSuccess(res.data.data);
      } else {
        setApiError(res.data.message || 'Update failed.');
      }
    } catch (err) {
      if (import.meta.env.DEV) console.error('[DocumentConfigEditModal]', err);
      const errorCode = err.response?.data?.errorCode;
      if (errorCode === 'VALIDATION_ERROR') {
        setApiError('Current number cannot be less than starting number.');
      } else {
        setApiError(err.response?.data?.message || 'Failed to update configuration.');
      }
    }
  };

  if (!config) return null;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className={styles.form}>
      <p className={styles.docTypeLabel}>
        {DOC_TYPE_LABELS[config.documentType] ?? config.documentType}
      </p>

      {apiError && <ErrorMessage message={apiError} />}

      <div className={styles.row3}>
        <Input
          label="Prefix"
          name="prefix"
          placeholder="INV"
          register={register('prefix')}
          error={errors.prefix?.message}
        />
        <Input
          label="Starting Number"
          name="startingNumber"
          type="number"
          placeholder="1"
          register={register('startingNumber')}
          error={errors.startingNumber?.message}
        />
        <Input
          label="Current Number"
          name="currentNumber"
          type="number"
          placeholder="1"
          register={register('currentNumber')}
          error={errors.currentNumber?.message}
        />
      </div>

      <Input
        label="Signature Key"
        name="signatureKey"
        placeholder="S3 key or identifier (optional)"
        register={register('signatureKey')}
        error={errors.signatureKey?.message}
      />

      <div className={styles.textareaWrapper}>
        <label htmlFor="dc-terms" className={styles.label}>
          Terms & Conditions <span className={styles.optional}>(optional)</span>
        </label>
        <textarea
          id="dc-terms"
          className={styles.textarea}
          placeholder="Payment due within 30 days."
          rows={3}
          {...register('termsAndConditions')}
        />
        {errors.termsAndConditions && (
          <span className={styles.errorText} role="alert">
            {errors.termsAndConditions.message}
          </span>
        )}
      </div>

      <div className={styles.textareaWrapper}>
        <label htmlFor="dc-footer" className={styles.label}>
          Footer Notes <span className={styles.optional}>(optional)</span>
        </label>
        <textarea
          id="dc-footer"
          className={styles.textarea}
          placeholder="Thank you for your business."
          rows={2}
          {...register('footerNotes')}
        />
        {errors.footerNotes && (
          <span className={styles.errorText} role="alert">
            {errors.footerNotes.message}
          </span>
        )}
      </div>

      <div className={styles.actions}>
        <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
        <Button type="submit" variant="primary" loading={isSubmitting} disabled={isSubmitting}>
          Save Changes
        </Button>
      </div>
    </form>
  );
};

export default DocumentConfigEditModal;
