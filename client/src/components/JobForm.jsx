import { jobTypes } from '../utils/jobTypes.js';
import styles from './JobForm.module.css';

const emptyJob = {
  title: '',
  company: '',
  location: '',
  jobType: 'Full-time',
  salary: '',
  description: ''
};

export default function JobForm({ initialValues, submitLabel, loading, error, onSubmit }) {
  const values = { ...emptyJob, ...(initialValues || {}) };

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    onSubmit({
      title: formData.get('title'),
      company: formData.get('company'),
      location: formData.get('location'),
      jobType: formData.get('jobType'),
      salary: Number(formData.get('salary')),
      description: formData.get('description')
    });
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      {error && <p className={styles.error}>{error}</p>}
      <div className={styles.grid}>
        <label>
          <span>Title</span>
          <input name="title" defaultValue={values.title} required maxLength="120" />
        </label>
        <label>
          <span>Company</span>
          <input name="company" defaultValue={values.company} required maxLength="120" />
        </label>
        <label>
          <span>Location</span>
          <input name="location" defaultValue={values.location} required maxLength="120" />
        </label>
        <label>
          <span>Job type</span>
          <select name="jobType" defaultValue={values.jobType} required>
            {jobTypes.map((type) => <option key={type} value={type}>{type}</option>)}
          </select>
        </label>
        <label>
          <span>Salary</span>
          <input name="salary" type="number" defaultValue={values.salary} min="1" required />
        </label>
      </div>
      <label>
        <span>Description</span>
        <textarea name="description" defaultValue={values.description} required maxLength="5000" rows="8" />
      </label>
      <button type="submit" disabled={loading}>{loading ? 'Saving' : submitLabel}</button>
    </form>
  );
}
