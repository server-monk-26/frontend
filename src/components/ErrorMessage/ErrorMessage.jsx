import styles from './ErrorMessage.module.css';

const ErrorMessage = ({ message }) => {
  if (!message) return null;
  return (
    <div className={styles.errorBanner} role="alert">
      <span className={styles.icon}>⚠</span>
      <span>{message}</span>
    </div>
  );
};

export default ErrorMessage;
