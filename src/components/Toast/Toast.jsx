import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { removeToast } from '../../app/uiSlice';
import styles from './Toast.module.css';

const ICONS = {
  success: '✓',
  error:   '✕',
  info:    'ℹ',
  warning: '⚠',
};

const Toast = ({ id, type, message }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    const timer = setTimeout(() => dispatch(removeToast(id)), 4000);
    return () => clearTimeout(timer);
  }, [id, dispatch]);

  return (
    <div className={`${styles.toast} ${styles[type]}`} role="alert">
      <span className={styles.icon}>{ICONS[type]}</span>
      <span className={styles.message}>{message}</span>
      <button className={styles.closeBtn} onClick={() => dispatch(removeToast(id))} aria-label="Dismiss">✕</button>
    </div>
  );
};

export default Toast;
