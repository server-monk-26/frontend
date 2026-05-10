import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Badge from '../../components/Badge/Badge';
import Button from '../../components/Button/Button';
import styles from './LegalEntityDetailModal.module.css';

const Row = ({ label, value }) => (
  <div className={styles.row}>
    <span className={styles.label}>{label}</span>
    <span className={styles.value}>{value ?? '—'}</span>
  </div>
);

const LegalEntityDetailModal = ({ onClose, onEdit }) => {
  const navigate = useNavigate();
  const entity   = useSelector((s) => s.legalEntity.selected);

  if (!entity) return null;

  return (
    <div className={styles.wrapper}>
      <div className={styles.topRow}>
        <div>
          <h3 className={styles.entityName}>{entity.name}</h3>
          <Badge status={entity.status} />
        </div>
      </div>

      <div className={styles.section}>
        <p className={styles.sectionTitle}>Contact</p>
        <Row label="Email"   value={entity.email} />
        <Row label="Phone"   value={entity.phoneNo} />
        <Row label="Website" value={entity.website} />
      </div>

      <div className={styles.section}>
        <p className={styles.sectionTitle}>Address</p>
        <Row label="Line 1"  value={entity.addressLine1} />
        <Row label="Line 2"  value={entity.addressLine2} />
        <Row label="City"    value={entity.city} />
        <Row label="State"   value={entity.state} />
        <Row label="Pincode" value={entity.pincode} />
      </div>

      <div className={styles.section}>
        <p className={styles.sectionTitle}>Tax Details</p>
        <Row label="GST Number" value={entity.gstNo} />
        <Row label="PAN Number" value={entity.panNo} />
      </div>

      <div className={styles.footer}>
        <Button variant="ghost" onClick={onClose}>Close</Button>
        <Button
          variant="secondary"
          onClick={() => { onClose(); navigate(`/app/legal-entities/${entity.id}/documents`); }}
        >
          Document Configurations
        </Button>
        <Button variant="primary" onClick={onEdit}>
          Edit
        </Button>
      </div>
    </div>
  );
};

export default LegalEntityDetailModal;
