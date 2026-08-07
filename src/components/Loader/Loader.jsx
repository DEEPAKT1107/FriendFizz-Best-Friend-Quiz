import styles from "./Loader.module.css";
export default function Loader({ fullScreen = false }) {
  return (
    <div className={fullScreen ? styles.full : styles.loader}>
      <i />
      <span>Loading your fizz…</span>
    </div>
  );
}
