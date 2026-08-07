import { Link } from "react-router-dom";
import styles from "./Footer.module.css";
export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <span>© {new Date().getFullYear()} FriendFizz</span>
        <div>
          <Link to="/about">About</Link>
          <a href="mailto:hello@friendfizz.app">Contact</a>
        </div>
      </div>
    </footer>
  );
}
