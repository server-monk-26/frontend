import { useState, useEffect } from 'react';
import { updateDocumentConfigApi } from '../../documentconfig/documentConfigService';
import Button from '../../../components/Button/Button';
import ErrorMessage from '../../../components/ErrorMessage/ErrorMessage';
import styles from './StepDocConfig.module.css';

const DOC_TYPE_LABELS = {
  INVOICE:          'Invoice',
  QUOTATION:        'Quotation',
  PURCHASE_ORDER:   'Purchase Order',
  GRN:              'GRN',
  PAYMENT:          'Payment',
  DELIVERY_CHALLAN: 'Delivery Challan',
};

const DEFAULT_PREFIXES = {
  INVOICE:          'INV',
  QUOTATION:        'QT',
  PURCHASE_ORDER:   'PO',
  GRN:              'GRN',
  PAYMENT:          'PAY',
  DELIVERY_CHALLAN: 'DC',
};

/* Build local edit state from configs array */
const buildEditState = (configs) => {
  const map = {};
  configs.forEach((c) => {
    map[c.id] = {
      prefix:         c.prefix         ?? DEFAULT_PREFIXES[c.documentType] ?? '',
      startingNumber: c.startingNumber ?? 1,
      currentNumber:  c.currentNumber  ?? 1,
    };
  });
  return map;
};

const StepDocConfig = ({ legalEntityId, configs, onNext, onSkip, onBack }) => {
  const [fields,      setFields]      = useState({});
  const [saving,      setSaving]      = useState(false);
  const [apiError,    setApiError]    = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => {
    if (configs?.length) setFields(buildEditState(configs));
  }, [configs]);

  const handleChange = (configId, key, value) => {
    setFields((prev) => ({
      ...prev,
      [configId]: { ...prev[configId], [key]: value },
    }));
    // clear per-field error on change
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next[`${configId}-${key}`];
      return next;
    });
  };

  const validate = () => {
    const errs = {};
    configs.forEach((c) => {
      const row = fields[c.id] ?? {};
      if (!row.prefix?.trim()) {
        errs[`${c.id}-prefix`] = 'Required';
      }
      const sn = Number(row.startingNumber);
      const cn = Number(row.currentNumber);
      if (!Number.isInteger(sn) || sn < 1) errs[`${c.id}-startingNumber`] = '≥ 1';
      if (!Number.isInteger(cn) || cn < 1) errs[`${c.id}-currentNumber`]  = '≥ 1';
      if (cn < sn) errs[`${c.id}-currentNumber`] = '≥ starting #';
    });
    return errs;
  };

  const handleSave = async () => {
    setApiError(null);
    const errs = validate();
    if (Object.keys(errs).length) {
      setFieldErrors(errs);
      return;
    }

    setSaving(true);
    try {
      const results = await Promise.allSettled(
        configs.map((c) =>
          updateDocumentConfigApi(legalEntityId, c.id, {
            prefix:         fields[c.id].prefix.trim(),
            startingNumber: Number(fields[c.id].startingNumber),
            currentNumber:  Number(fields[c.id].currentNumber),
          })
        )
      );

      const failed = results.filter((r) => r.status === 'rejected');
      if (failed.length) {
        setApiError(`${failed.length} configuration(s) could not be saved. Please check your inputs and try again.`);
        return;
      }

      onNext();
    } catch (err) {
      if (import.meta.env.DEV) console.error('[StepDocConfig]', err);
      setApiError('Something went wrong. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  /* If no legalEntityId yet (entity was skipped) show a message */
  if (!legalEntityId) {
    return (
      <div className={styles.step}>
        <div className={styles.stepHeader}>
          <h2 className={styles.stepTitle}>Document Configuration</h2>
          <p className={styles.stepDesc}>
            No legal entity was set up in the previous step. You can configure documents later from{' '}
            <em>Business Setup → Legal Entities</em>.
          </p>
        </div>
        <div className={styles.actions}>
          <Button type="button" variant="ghost" onClick={onBack}>← Back</Button>
          <Button type="button" variant="primary" onClick={onNext}>Continue →</Button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.step}>
      <div className={styles.stepHeader}>
        <h2 className={styles.stepTitle}>Document Configuration</h2>
        <p className={styles.stepDesc}>
          Set the prefix and numbering for each document type. You can update these later.
        </p>
      </div>

      {apiError && <ErrorMessage message={apiError} />}

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.th}>Document Type</th>
              <th className={styles.th}>Prefix</th>
              <th className={styles.th}>Starting #</th>
              <th className={styles.th}>Current #</th>
            </tr>
          </thead>
          <tbody>
            {configs.map((c) => {
              const row = fields[c.id] ?? {};
              return (
                <tr key={c.id} className={styles.tr}>
                  <td className={styles.td}>
                    <span className={styles.docTypeLabel}>
                      {DOC_TYPE_LABELS[c.documentType] ?? c.documentType}
                    </span>
                  </td>
                  <td className={styles.td}>
                    <div className={styles.cellInput}>
                      <input
                        type="text"
                        className={`${styles.input} ${fieldErrors[`${c.id}-prefix`] ? styles.inputError : ''}`}
                        value={row.prefix ?? ''}
                        placeholder={DEFAULT_PREFIXES[c.documentType] ?? 'INV'}
                        onChange={(e) => handleChange(c.id, 'prefix', e.target.value)}
                        maxLength={10}
                      />
                      {fieldErrors[`${c.id}-prefix`] && (
                        <span className={styles.cellError}>{fieldErrors[`${c.id}-prefix`]}</span>
                      )}
                    </div>
                  </td>
                  <td className={styles.td}>
                    <div className={styles.cellInput}>
                      <input
                        type="number"
                        className={`${styles.input} ${styles.inputNum} ${fieldErrors[`${c.id}-startingNumber`] ? styles.inputError : ''}`}
                        value={row.startingNumber ?? 1}
                        min={1}
                        onChange={(e) => handleChange(c.id, 'startingNumber', e.target.value)}
                      />
                      {fieldErrors[`${c.id}-startingNumber`] && (
                        <span className={styles.cellError}>{fieldErrors[`${c.id}-startingNumber`]}</span>
                      )}
                    </div>
                  </td>
                  <td className={styles.td}>
                    <div className={styles.cellInput}>
                      <input
                        type="number"
                        className={`${styles.input} ${styles.inputNum} ${fieldErrors[`${c.id}-currentNumber`] ? styles.inputError : ''}`}
                        value={row.currentNumber ?? 1}
                        min={1}
                        onChange={(e) => handleChange(c.id, 'currentNumber', e.target.value)}
                      />
                      {fieldErrors[`${c.id}-currentNumber`] && (
                        <span className={styles.cellError}>{fieldErrors[`${c.id}-currentNumber`]}</span>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className={styles.actions}>
        <Button type="button" variant="ghost" onClick={onBack}>← Back</Button>
        <Button type="button" variant="ghost" onClick={onSkip}>Skip this step</Button>
        <Button type="button" variant="primary" loading={saving} disabled={saving} onClick={handleSave}>
          Save & Continue →
        </Button>
      </div>
    </div>
  );
};

export default StepDocConfig;
