import { useSelector } from 'react-redux';
import Badge from '../../components/Badge/Badge';
import Button from '../../components/Button/Button';
import styles from './OrganisationDetailModal.module.css';

const DetailRow = ({ label, value }) => (
  <div className={styles.row}>
    <span className={styles.label}>{label}</span>
    <span className={styles.value}>{value ?? '—'}</span>
  </div>
);

const OrganisationDetailModal = ({ onClose }) => {
  const org = useSelector((s) => s.organisation.selectedOrg);

  if (!org) return null;

  return (
    <div className={styles.wrapper}>
      <div className={styles.topRow}>
        <div>
          <h3 className={styles.orgName}>{org.organisationName}</h3>
          <Badge status={org.status} />
        </div>
      </div>

      <div className={styles.section}>
        <p className={styles.sectionTitle}>Owner Information</p>
        <DetailRow label="First Name"  value={org.ownerFirstName} />
        <DetailRow label="Last Name"   value={org.ownerLastName} />
        <DetailRow label="Email"       value={org.ownerEmail} />
        <DetailRow label="Phone"       value={org.ownerPhone} />
      </div>

      <div className={styles.footer}>
        <Button variant="secondary" onClick={onClose}>Close</Button>
      </div>
    </div>
  );
};

export default OrganisationDetailModal;
