import { jobTypes } from '../utils/jobTypes.js';
import styles from './FilterPanel.module.css';

export default function FilterPanel({ filters, onChange, onReset }) {
  return (
    <section className={styles.panel} aria-label="Job filters">
      <label>
        <span>Job type</span>
        <select value={filters.jobType} onChange={(event) => onChange({ jobType: event.target.value })}>
          <option value="">All types</option>
          {jobTypes.map((type) => <option key={type} value={type}>{type}</option>)}
        </select>
      </label>
      <label>
        <span>Salary sort</span>
        <select value={filters.sortSalary} onChange={(event) => onChange({ sortSalary: event.target.value })}>
          <option value="">Newest first</option>
          <option value="asc">Salary low to high</option>
          <option value="desc">Salary high to low</option>
        </select>
      </label>
      <button type="button" onClick={onReset}>Reset</button>
    </section>
  );
}
