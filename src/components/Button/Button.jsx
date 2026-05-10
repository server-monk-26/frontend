import styles from './Button.module.css';
import LoadingSpinner from '../LoadingSpinner/LoadingSpinner';

const Button = ({
  children,
  variant   = 'primary',
  size      = 'md',
  type      = 'button',
  disabled  = false,
  loading   = false,
  fullWidth = false,
  onClick,
}) => {
  const classNames = [
    styles.button,
    styles[variant],
    styles[size],
    loading   ? styles.loading   : '',
    fullWidth ? styles.fullWidth : '',
  ].filter(Boolean).join(' ');

  return (
    <button
      type={type}
      className={classNames}
      disabled={disabled || loading}
      onClick={onClick}
    >
      {loading && <LoadingSpinner size="sm" inline />}
      {children}
    </button>
  );
};

export default Button;
