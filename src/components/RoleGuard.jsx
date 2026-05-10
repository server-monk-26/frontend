import { useRoles } from '../hooks/useRoles';
import styles from './RoleGuard.module.css';

const RoleGuard = ({ roles, children }) => {
  const { hasAnyRole } = useRoles();

  if (!hasAnyRole(roles)) {
    return (
      <div className={styles.denied}>
        <h2 className={styles.title}>Access Denied</h2>
        <p className={styles.message}>You do not have permission to view this page.</p>
      </div>
    );
  }

  return children;
};

export default RoleGuard;
