import styles from "./ResultCard.module.css";
export default function ResultCard({ score }) {
  return (
    <div className={styles.circle} style={{ "--score": `${score}%` }}>
      <div>
        <b>{score}%</b>
        <span>friendship score</span>
      </div>
    </div>
  );
}
