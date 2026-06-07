import { Mail, Phone, UserRound } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import EmptyState from '../components/EmptyState.jsx';
import ErrorState from '../components/ErrorState.jsx';
import Loader from '../components/Loader.jsx';
import { useAsync } from '../hooks/useAsync.js';
import { fetchApplications, fetchJob } from '../services/jobService.js';
import { formatDate } from '../utils/formatters.js';
import styles from './ApplicationsPage.module.css';

export default function ApplicationsPage() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [applications, setApplications] = useState([]);
  const { loading, error, run } = useAsync();

  useEffect(() => {
    run(async () => {
      const [jobData, applicationData] = await Promise.all([fetchJob(id), fetchApplications(id)]);
      setJob(jobData);
      setApplications(applicationData);
    }).catch(() => {});
  }, [id, run]);

  if (loading) return <Loader label="Loading applications" />;
  if (error) return <ErrorState message={error} onRetry={() => run(async () => setApplications(await fetchApplications(id))).catch(() => {})} />;

  return (
    <div className={styles.page}>
      <section className={styles.header}>
        <div>
          <p>Applications</p>
          <h1>{job?.title || 'Job applications'}</h1>
        </div>
        <Link to={`/jobs/${id}`}>Back to job</Link>
      </section>
      {applications.length === 0 ? (
        <EmptyState title="No applications yet" message="Submitted applications will appear here." />
      ) : (
        <section className={styles.list} aria-label="Applicants">
          {applications.map((application) => (
            <article key={application._id} className={styles.item}>
              <div>
                <h2><UserRound size={18} aria-hidden="true" />{application.fullName}</h2>
                <p>Applied {formatDate(application.createdAt)}</p>
              </div>
              <a href={`mailto:${application.email}`}><Mail size={16} aria-hidden="true" />{application.email}</a>
              <a href={`tel:${application.phone}`}><Phone size={16} aria-hidden="true" />{application.phone}</a>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}
