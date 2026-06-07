import { useEffect } from 'react';
import EmptyState from '../components/EmptyState.jsx';
import ErrorState from '../components/ErrorState.jsx';
import FilterPanel from '../components/FilterPanel.jsx';
import JobCard from '../components/JobCard.jsx';
import Loader from '../components/Loader.jsx';
import Pagination from '../components/Pagination.jsx';
import SearchBar from '../components/SearchBar.jsx';
import { useJobs } from '../context/JobContext.jsx';
import { useAsync } from '../hooks/useAsync.js';
import styles from './HomePage.module.css';

export default function HomePage() {
  const { jobs, pagination, filters, loadJobs, updateFilters, resetFilters } = useJobs();
  const { loading, error, run } = useAsync();

  useEffect(() => {
    run(() => loadJobs(filters)).catch(() => {});
  }, [filters, loadJobs, run]);

  return (
    <div className={styles.page}>
      <section className={styles.heading}>
        <div>
          <p>Recruiting workspace</p>
          <h1>Browse open roles</h1>
        </div>
      </section>
      <section className={styles.toolbar}>
        <SearchBar value={filters.search} onChange={(search) => updateFilters({ search })} />
        <FilterPanel filters={filters} onChange={updateFilters} onReset={resetFilters} />
      </section>
      {loading && <Loader label="Loading jobs" />}
      {!loading && error && <ErrorState message={error} onRetry={() => run(() => loadJobs(filters)).catch(() => {})} />}
      {!loading && !error && jobs.length === 0 && <EmptyState />}
      {!loading && !error && jobs.length > 0 && (
        <>
          <section className={styles.grid} aria-label="Job listings">
            {jobs.map((job) => <JobCard key={job._id} job={job} />)}
          </section>
          <Pagination page={pagination.page} totalPages={pagination.totalPages} onPageChange={(page) => updateFilters({ page })} />
        </>
      )}
    </div>
  );
}
