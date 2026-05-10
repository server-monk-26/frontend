import { createPortal } from 'react-dom';
import { useSelector } from 'react-redux';
import Toast from './Toast';
import styles from './Toast.module.css';

const ToastContainer = () => {
  const toasts = useSelector((s) => s.ui.toasts);

  if (toasts.length === 0) return null;

  return createPortal(
    <div className={styles.container}>
      {toasts.map((toast) => (
        <Toast key={toast.id} {...toast} />
      ))}
    </div>,
    document.getElementById('toast-root')
  );
};

export default ToastContainer;
