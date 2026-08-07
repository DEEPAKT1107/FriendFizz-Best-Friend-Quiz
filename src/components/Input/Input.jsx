import styles from "./Input.module.css";
export default function Input({ label, error, ...props }) {
  return (
    <label className={styles.wrap}>
      {label && <span>{label}</span>}
      <input className={styles.input} {...props} />
      {error && <small>{error}</small>}
    </label>
  );
}
