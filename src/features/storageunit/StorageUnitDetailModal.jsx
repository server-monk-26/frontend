import { useSelector } from 'react-redux';
import Badge from '../../components/Badge/Badge';
import Button from '../../components/Button/Button';
import styles from './StorageUnitDetailModal.module.css';

const Row = ({ label, value }) => (
  <div className={styles.row}>
    <span className={styles.label}>{label}</span>
    <span className={styles.value}>{value ?? '—'}</span>
  </div>
);

const StorageUnitDetailModal = ({ onClose, onEdit }) => {
  const unit = useSelector((s) => s.storageUnit.selected);

  if (!unit) return null;

  return (
    <div className={styles.wrapper}>
      <div className={styles.topRow}>
        <div>
          <h3 className={styles.unitName}>{unit.name}</h3>
          <Badge status={unit.status} />
        </div>
      </div>

      <div className={styles.section}>
        <p className={styles.sectionTitle}>Address</p>
        <Row label="Line 1"  value={unit.addressLine1} />
        <Row label="Line 2"  value={unit.addressLine2} />
        <Row label="City"    value={unit.city} />
        <Row label="State"   value={unit.state} />
        <Row label="Pincode" value={unit.pincode} />
      </div>

      <div className={styles.section}>
        <p className={styles.sectionTitle}>Settings</p>
        <Row label="Legal Entity ID"   value={unit.legalEntityId} />
        <Row label="Store Manager ID"  value={unit.storeManagerId} />
      </div>

      <div className={styles.footer}>
        <Button variant="ghost"   onClick={onClose}>Close</Button>
        <Button variant="primary" onClick={onEdit}>Edit</Button>
      </div>
    </div>
  );
};

export default StorageUnitDetailModal;
