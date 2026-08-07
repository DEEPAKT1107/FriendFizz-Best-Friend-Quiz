import styles from "./ProgressBar.module.css";
export default function ProgressBar({ value }) {
  return (
    <div className={styles.track}>
      <i style={{ width: `${value}%` }} />
    </div>
  );
}
