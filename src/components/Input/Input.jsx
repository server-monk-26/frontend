import styles from './Input.module.css';

const Input = ({ label, name, type = 'text', register, error, placeholder, disabled }) => (
  <div className={styles.wrapper}>
    {label && <label htmlFor={name} className={styles.label}>{label}</label>}
    <input
      id={name}
      type={type}
      placeholder={placeholder}
      disabled={disabled}
      className={`${styles.input} ${error ? styles.inputError : ''}`}
      {...register}
    />
    {error && <span className={styles.errorText} role="alert">{error}</span>}
  </div>
);

export default Input;
