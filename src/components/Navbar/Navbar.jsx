import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { clearAuth } from '../../features/auth/authSlice';
import { logoutApi } from '../../features/auth/authService';
import { toggleTheme, selectTheme } from '../../app/uiSlice';
import styles from './Navbar.module.css';

const SunIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="5"/>
    <line x1="12" y1="1"  x2="12" y2="3"/>
    <line x1="12" y1="21" x2="12" y2="23"/>
    <line x1="4.22" y1="4.22"   x2="5.64" y2="5.64"/>
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
    <line x1="1"  y1="12" x2="3"  y2="12"/>
    <line x1="21" y1="12" x2="23" y2="12"/>
    <line x1="4.22"  y1="19.78" x2="5.64"  y2="18.36"/>
    <line x1="18.36" y1="5.64"  x2="19.78" y2="4.22"/>
  </svg>
);

const MoonIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
  </svg>
);

const Navbar = () => {
  const dispatch       = useDispatch();
  const navigate       = useNavigate();
  const { user }       = useAuth();
  const refreshTokenId = useSelector((s) => s.auth.refreshTokenId);
  const theme          = useSelector(selectTheme);

  const handleLogout = async () => {
    try {
      await logoutApi(refreshTokenId);
    } catch {
      // Logout is idempotent — clear state regardless
    } finally {
      // setExpired: false — intentional logout, not a session expiry
      dispatch(clearAuth({ setExpired: false }));
      navigate('/login');
    }
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.brand}>
        <span className={styles.brandMark}>BF</span>
        <span className={styles.brandName}>BillFlow</span>
      </div>
      <div className={styles.right}>
        <span className={styles.username}>{user?.username}</span>
        <button
          className={styles.themeBtn}
          onClick={() => dispatch(toggleTheme())}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
        </button>
        <button className={styles.logoutBtn} onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
