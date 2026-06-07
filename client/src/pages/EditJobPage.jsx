import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ErrorState from '../components/ErrorState.jsx';
import JobForm from '../components/JobForm.jsx';
import Loader from '../components/Loader.jsx';
import { useAsync } from '../hooks/useAsync.js';
import { fetchJob, updateJob } from '../services/jobService.js';
import styles from './FormPage.module.css';

export default function EditJobPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const loadState = useAsync();
  const saveState = useAsync();

  useEffect(() => {
    loadState.run(async () => setJob(await fetchJob(id))).catch(() => {});
  }, [id, loadState.run]);

  const handleSubmit = (payload) => {
    saveState.run(async () => {
      const updated = await updateJob(id, payload);
      navigate(`/jobs/${updated._id}`);
    }).catch(() => {});
  };

  if (loadState.loading) return <Loader label="Loading job" />;
  if (loadState.error) return <ErrorState message={loadState.error} onRetry={() => loadState.run(async () => setJob(await fetchJob(id))).catch(() => {})} />;
  if (!job) return null;

  return (
    <section className={styles.page}>
      <div className={styles.heading}>
        <p>Recruiter</p>
        <h1>Edit job</h1>
      </div>
      <JobForm initialValues={job} submitLabel="Save changes" loading={saveState.loading} error={saveState.error} onSubmit={handleSubmit} />
    </section>
  );
}
