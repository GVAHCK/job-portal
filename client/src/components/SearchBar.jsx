import { Search } from 'lucide-react';
import styles from './SearchBar.module.css';

export default function SearchBar({ value, onChange }) {
  return (
    <label className={styles.search}>
      <Search size={18} aria-hidden="true" />
      <span className="srOnly">Search by title or company</span>
      <input value={value} onChange={(event) => onChange(event.target.value)} placeholder="Search title or company" />
    </label>
  );
}
