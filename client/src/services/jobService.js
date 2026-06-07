import { request } from '../api/http.js';

export const fetchJobs = (params) => {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== '') query.set(key, value);
  });
  const suffix = query.toString() ? `?${query.toString()}` : '';
  return request(`/jobs${suffix}`);
};

export const fetchJob = (id) => request(`/jobs/${id}`);
export const createJob = (payload) => request('/jobs', { method: 'POST', body: JSON.stringify(payload) });
export const updateJob = (id, payload) => request(`/jobs/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
export const deleteJob = (id) => request(`/jobs/${id}`, { method: 'DELETE' });
export const applyForJob = (id, payload) => request(`/jobs/${id}/apply`, { method: 'POST', body: JSON.stringify(payload) });
export const fetchApplications = (id) => request(`/jobs/${id}/applications`);
