import styles from './Button.module.css';

function Button({ children, disabled, isLoading, ...props }) {
  return (
    <button
      className={styles.button}
      disabled={disabled || isLoading}
      type="submit"
      {...props}
    >
      {isLoading ? 'Criando conta...' : children}
    </button>
  );
}

export default Button;
