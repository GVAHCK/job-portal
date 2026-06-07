import { useNavigate } from 'react-router-dom';
import JobForm from '../components/JobForm.jsx';
import { useAsync } from '../hooks/useAsync.js';
import { createJob } from '../services/jobService.js';
import styles from './FormPage.module.css';

export default function CreateJobPage() {
  const navigate = useNavigate();
  const { loading, error, run } = useAsync();

  const handleSubmit = (payload) => {
    run(async () => {
      const job = await createJob(payload);
      navigate(`/jobs/${job._id}`);
    }).catch(() => {});
  };

  return (
    <section className={styles.page}>
      <div className={styles.heading}>
        <p>Recruiter</p>
        <h1>Post a job</h1>
      </div>
      <JobForm submitLabel="Create job" loading={loading} error={error} onSubmit={handleSubmit} />
    </section>
  );
}
