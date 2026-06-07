import { BriefcaseBusiness, Building2, Calendar, MapPin, Pencil, Trash2, Users, Wallet } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import ErrorState from '../components/ErrorState.jsx';
import Loader from '../components/Loader.jsx';
import Modal from '../components/Modal.jsx';
import { useAsync } from '../hooks/useAsync.js';
import { applyForJob, deleteJob, fetchJob } from '../services/jobService.js';
import { formatCurrency, formatDate } from '../utils/formatters.js';
import styles from './JobDetailsPage.module.css';

export default function JobDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [showApply, setShowApply] = useState(false);
  const [message, setMessage] = useState('');
  const { loading, error, run } = useAsync();
  const applyState = useAsync();

  useEffect(() => {
    run(async () => setJob(await fetchJob(id))).catch(() => {});
  }, [id, run]);

  const handleDelete = () => {
    if (!window.confirm('Delete this job and its applications?')) return;
    run(async () => {
      await deleteJob(id);
      navigate('/');
    }).catch(() => {});
  };

  const handleApply = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    applyState.run(async () => {
      await applyForJob(id, {
        fullName: formData.get('fullName'),
        email: formData.get('email'),
        phone: formData.get('phone')
      });
      setMessage('Application submitted successfully.');
      setShowApply(false);
    }).catch(() => {});
  };

  if (loading) return <Loader label="Loading job" />;
  if (error) return <ErrorState message={error} onRetry={() => run(async () => setJob(await fetchJob(id))).catch(() => {})} />;
  if (!job) return null;

  return (
    <div className={styles.page}>
      <section className={styles.header}>
        <div>
          <span>{job.jobType}</span>
          <h1>{job.title}</h1>
          <p>{job.company}</p>
        </div>
        <div className={styles.actions}>
          <button type="button" onClick={() => setShowApply(true)}>Apply now</button>
          <Link to={`/jobs/${id}/edit`} aria-label="Edit job"><Pencil size={18} aria-hidden="true" /></Link>
          <Link to={`/jobs/${id}/applications`} aria-label="View applications"><Users size={18} aria-hidden="true" /></Link>
          <button type="button" onClick={handleDelete} aria-label="Delete job"><Trash2 size={18} aria-hidden="true" /></button>
        </div>
      </section>
      {message && <p className={styles.success}>{message}</p>}
      <section className={styles.stats}>
        <span><Building2 size={18} aria-hidden="true" />{job.company}</span>
        <span><MapPin size={18} aria-hidden="true" />{job.location}</span>
        <span><BriefcaseBusiness size={18} aria-hidden="true" />{job.jobType}</span>
        <span><Wallet size={18} aria-hidden="true" />{formatCurrency(job.salary)}</span>
        <span><Calendar size={18} aria-hidden="true" />Posted {formatDate(job.createdAt)}</span>
      </section>
      <section className={styles.description}>
        <h2>Job description</h2>
        <p>{job.description}</p>
      </section>
      {showApply && (
        <Modal title="Apply for this job" onClose={() => setShowApply(false)}>
          <form className={styles.applyForm} onSubmit={handleApply}>
            {applyState.error && <p className={styles.error}>{applyState.error}</p>}
            <label><span>Full name</span><input name="fullName" required maxLength="120" /></label>
            <label><span>Email</span><input name="email" type="email" required maxLength="160" /></label>
            <label><span>Phone</span><input name="phone" type="tel" required maxLength="20" /></label>
            <button type="submit" disabled={applyState.loading}>{applyState.loading ? 'Submitting' : 'Submit application'}</button>
          </form>
        </Modal>
      )}
    </div>
  );
}
