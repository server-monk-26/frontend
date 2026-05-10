import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchAllDocumentConfigsApi } from './documentConfigService';
import { fetchLegalEntityByIdApi } from '../legalentity/legalEntityService';
import { useToast } from '../../hooks/useToast';
import Button from '../../components/Button/Button';
import Badge from '../../components/Badge/Badge';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import Modal from '../../components/Modal/Modal';
import DocumentConfigEditModal from './DocumentConfigEditModal';
import styles from './DocumentConfigPage.module.css';

const DOC_TYPE_LABELS = {
  INVOICE:          'Invoice',
  QUOTATION:        'Quotation',
  PURCHASE_ORDER:   'Purchase Order',
  GRN:              'GRN',
  PAYMENT:          'Payment',
  DELIVERY_CHALLAN: 'Delivery Challan',
};

const DocumentConfigPage = () => {
  const { legalEntityId } = useParams();
  const navigate          = useNavigate();
  const toast             = useToast();

  const [entity,    setEntity]    = useState(null);
  const [configs,   setConfigs]   = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [error,     setError]     = useState(null);
  const [showEdit,  setShowEdit]  = useState(false);
  const [editConfig, setEditConfig] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const [entityRes, configsRes] = await Promise.allSettled([
          fetchLegalEntityByIdApi(legalEntityId),
          fetchAllDocumentConfigsApi(legalEntityId),
        ]);

        if (!cancelled) {
          if (entityRes.status === 'fulfilled' && entityRes.value.data.success) {
            setEntity(entityRes.value.data.data);
          }
          if (configsRes.status === 'fulfilled' && configsRes.value.data.success) {
            setConfigs(configsRes.value.data.data);
          } else {
            setError('Failed to load document configurations.');
          }
        }
      } catch (err) {
        if (!cancelled) {
          if (import.meta.env.DEV) console.error('[DocumentConfigPage]', err);
          setError('Failed to load document configurations.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    return () => { cancelled = true; };
  }, [legalEntityId]);

  const handleEditClick = (config) => {
    setEditConfig(config);
    setShowEdit(true);
  };

  const handleEditSuccess = (updatedConfig) => {
    setConfigs((prev) => prev.map((c) => c.id === updatedConfig.id ? updatedConfig : c));
    setShowEdit(false);
    toast.success('Document configuration updated.');
  };

  if (loading) {
    return (
      <div className={styles.loadingWrapper}>
        <p className={styles.loadingText}>Loading…</p>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      {/* Breadcrumb */}
      <button className={styles.backBtn} onClick={() => navigate('/app/legal-entities')}>
        ← Legal Entities
      </button>

      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Document Configurations</h1>
          {entity && (
            <p className={styles.meta}>
              {entity.name} &nbsp;·&nbsp; <Badge status={entity.status} />
            </p>
          )}
        </div>
      </div>

      {error && <ErrorMessage message={error} />}

      <div className={styles.grid}>
        {configs.map((config) => (
          <div key={config.id} className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={styles.docType}>
                {DOC_TYPE_LABELS[config.documentType] ?? config.documentType}
              </span>
              <span className={styles.prefixBadge}>{config.prefix}</span>
            </div>

            <div className={styles.cardBody}>
              <div className={styles.stat}>
                <span className={styles.statLabel}>Starting #</span>
                <span className={styles.statValue}>{config.startingNumber}</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statLabel}>Current #</span>
                <span className={styles.statValue}>{config.currentNumber}</span>
              </div>
            </div>

            {(config.termsAndConditions || config.footerNotes || config.signatureKey) && (
              <div className={styles.cardExtras}>
                {config.signatureKey && (
                  <p className={styles.extraItem}>
                    <span className={styles.extraLabel}>Signature Key:</span> {config.signatureKey}
                  </p>
                )}
                {config.termsAndConditions && (
                  <p className={styles.extraItem}>
                    <span className={styles.extraLabel}>T&C:</span> {config.termsAndConditions}
                  </p>
                )}
                {config.footerNotes && (
                  <p className={styles.extraItem}>
                    <span className={styles.extraLabel}>Footer:</span> {config.footerNotes}
                  </p>
                )}
              </div>
            )}

            <div className={styles.cardFooter}>
              <Button variant="ghost" size="sm" onClick={() => handleEditClick(config)}>
                Edit
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={showEdit} onClose={() => setShowEdit(false)}
             title="Edit Document Configuration" size="md">
        <DocumentConfigEditModal
          legalEntityId={legalEntityId}
          config={editConfig}
          onSuccess={handleEditSuccess}
          onCancel={() => setShowEdit(false)}
        />
      </Modal>
    </div>
  );
};

export default DocumentConfigPage;
