import styles from './LoadingSpinner.module.css';

const LoadingSpinner = ({ size = 'md', inline = false }) => (
  <span
    className={[
      styles.spinner,
      styles[size],
      inline ? styles.inline : '',
    ].filter(Boolean).join(' ')}
    role="status"
    aria-label="Loading"
  />
);

export default LoadingSpinner;
