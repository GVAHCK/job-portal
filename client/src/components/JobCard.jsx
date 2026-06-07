import { Building2, MapPin, Wallet } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../utils/formatters.js';
import styles from './JobCard.module.css';

export default function JobCard({ job }) {
  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <span className={styles.type}>{job.jobType}</span>
        <span className={styles.salary}><Wallet size={16} aria-hidden="true" />{formatCurrency(job.salary)}</span>
      </div>
      <h2>{job.title}</h2>
      <div className={styles.meta}>
        <span><Building2 size={16} aria-hidden="true" />{job.company}</span>
        <span><MapPin size={16} aria-hidden="true" />{job.location}</span>
      </div>
      <p>{job.description}</p>
      <Link className={styles.link} to={`/jobs/${job._id}`}>View details</Link>
    </article>
  );
}
