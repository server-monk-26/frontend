import LegalEntityForm from '../../legalentity/LegalEntityForm';
import styles from './Step.module.css';

const StepLegalEntity = ({ entity, onNext, onSkip }) => (
  <div className={styles.step}>
    <div className={styles.stepHeader}>
      <h2 className={styles.stepTitle}>Your Legal Entity</h2>
      <p className={styles.stepDesc}>
        Review and update your business details. These appear on all your documents.
      </p>
    </div>

    <LegalEntityForm
      entity={entity}
      onSuccess={(updated) => onNext(updated)}
      onCancel={onSkip}
      submitLabel="Save & Continue →"
      cancelLabel="Skip this step"
    />
  </div>
);

export default StepLegalEntity;
