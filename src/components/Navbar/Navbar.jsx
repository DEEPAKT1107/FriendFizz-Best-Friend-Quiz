import { Link, NavLink } from "react-router-dom";
import { FiPlus } from "react-icons/fi";
import ThemeToggle from "../ThemeToggle/ThemeToggle";
import Button from "../Button/Button";
import styles from "./Navbar.module.css";
export default function Navbar() {
  return (
    <header className={styles.head}>
      <nav className={`container ${styles.nav}`}>
        <Link className={styles.logo} to="/">
          Friend<span>Fizz</span>
        </Link>
        <div className={styles.links}>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/dashboard">Dashboard</NavLink>
        </div>
        <div className={styles.actions}>
          <ThemeToggle />
          <Link to="/create">
            <Button>
              <FiPlus /> Create
            </Button>
          </Link>
        </div>
      </nav>
    </header>
  );
}
