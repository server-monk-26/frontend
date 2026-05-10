import styles from './Badge.module.css';

const STATUS_MAP = {
  ACTIVE:    styles.active,
  INACTIVE:  styles.inactive,
  SUSPENDED: styles.suspended,
  TRIAL:     styles.trial,
  EXPIRED:   styles.suspended,
  REVOKED:   styles.suspended,
  LOGGED_OUT: styles.inactive,
};

const Badge = ({ status }) => (
  <span className={`${styles.badge} ${STATUS_MAP[status] ?? styles.inactive}`}>
    {status}
  </span>
);

export default Badge;
