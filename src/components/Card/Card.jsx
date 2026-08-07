import styles from "./Card.module.css";
export default function Card({ children, className = "" }) {
  return (
    <section className={`glass ${styles.card} ${className}`}>
      {children}
    </section>
  );
}
