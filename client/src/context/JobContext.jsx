import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import * as jobService from '../services/jobService.js';

const JobContext = createContext(null);

const initialFilters = {
  search: '',
  jobType: '',
  sortSalary: '',
  page: 1,
  limit: 9
};

export function JobProvider({ children }) {
  const [jobs, setJobs] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 9, total: 0, totalPages: 1 });
  const [filters, setFilters] = useState(initialFilters);

  const loadJobs = useCallback(async (nextFilters = filters) => {
    const data = await jobService.fetchJobs(nextFilters);
    setJobs(data.items);
    setPagination(data.pagination);
  }, [filters]);

  const updateFilters = useCallback((patch) => {
    setFilters((current) => ({ ...current, ...patch, page: patch.page || 1 }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(initialFilters);
  }, []);

  const value = useMemo(() => ({
    jobs,
    pagination,
    filters,
    loadJobs,
    updateFilters,
    resetFilters,
    setJobs
  }), [jobs, pagination, filters, loadJobs, updateFilters, resetFilters]);

  return <JobContext.Provider value={value}>{children}</JobContext.Provider>;
}

export const useJobs = () => useContext(JobContext);
