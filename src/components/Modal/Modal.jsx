import { useEffect } from "react";
import { FiX } from "react-icons/fi";
import styles from "./Modal.module.css";
export default function Modal({ open, onClose, title, children }) {
  useEffect(() => {
    const key = (e) => e.key === "Escape" && onClose();
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [onClose]);
  if (!open) return null;
  return (
    <div className={styles.backdrop} onMouseDown={onClose}>
      <section
        className={`glass ${styles.modal}`}
        onMouseDown={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <header>
          <h2>{title}</h2>
          <button onClick={onClose} aria-label="Close">
            <FiX />
          </button>
        </header>
        {children}
      </section>
    </div>
  );
}
