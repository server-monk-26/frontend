import StorageUnitForm from '../../storageunit/StorageUnitForm';
import styles from './Step.module.css';

const StepStorageUnit = ({ unit, onComplete, onSkip, onBack }) => (
  <div className={styles.step}>
    <div className={styles.stepHeader}>
      <h2 className={styles.stepTitle}>Your Storage Unit</h2>
      <p className={styles.stepDesc}>
        Update the address and details for your primary storage location.
      </p>
    </div>

    <StorageUnitForm
      unit={unit}
      onSuccess={() => onComplete()}
      onCancel={onSkip}
      submitLabel="Complete Setup →"
      cancelLabel="Skip this step"
    />

    <button type="button" className={styles.backLink} onClick={onBack}>
      ← Back
    </button>
  </div>
);

export default StepStorageUnit;
