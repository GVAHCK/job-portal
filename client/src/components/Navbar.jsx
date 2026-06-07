import { Briefcase, Plus } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import ThemeToggle from './ThemeToggle.jsx';
import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="Primary navigation">
        <NavLink to="/" className={styles.brand}>
          <Briefcase size={22} aria-hidden="true" />
          <span>Mini Job Portal</span>
        </NavLink>
        <div className={styles.actions}>
          <NavLink to="/jobs/new" className={styles.postLink}>
            <Plus size={18} aria-hidden="true" />
            <span>Post Job</span>
          </NavLink>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
