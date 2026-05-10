import { Outlet } from 'react-router-dom';
import styles from './AuthLayout.module.css';

const AuthLayout = () => (
  <div className={styles.shell}>
    <div className={styles.brand}>
      <span className={styles.brandMark}>BF</span>
      <span className={styles.brandName}>BillFlow</span>
    </div>
    <div className={styles.card}>
      <Outlet />
    </div>
    <p className={styles.footer}>
      &copy; {new Date().getFullYear()} BillFlow. Enterprise billing platform.
    </p>
  </div>
);

export default AuthLayout;
