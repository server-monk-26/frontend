import styles from './EmptyState.module.css';

const EmptyState = ({ message = 'No data available.' }) => (
  <div className={styles.wrapper}>
    <svg className={styles.icon} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="16" width="48" height="36" rx="4" stroke="currentColor" strokeWidth="2"/>
      <path d="M8 24h48" stroke="currentColor" strokeWidth="2"/>
      <path d="M22 36h20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      <path d="M22 42h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
    <p className={styles.message}>{message}</p>
  </div>
);

export default EmptyState;
