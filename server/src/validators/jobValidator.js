import { z } from 'zod';

const objectId = z.string().regex(/^[a-f\d]{24}$/i, 'Invalid job id');
const jobTypes = ['Full-time', 'Part-time', 'Contract', 'Internship', 'Remote'];

const jobPayload = z.object({
  title: z.string().min(1, 'Title is required').max(120),
  company: z.string().min(1, 'Company is required').max(120),
  location: z.string().min(1, 'Location is required').max(120),
  jobType: z.enum(jobTypes, { errorMap: () => ({ message: 'Valid job type is required' }) }),
  salary: z.coerce.number({ invalid_type_error: 'Salary must be numeric' }).positive('Salary must be positive'),
  description: z.string().min(1, 'Description is required').max(5000)
});

export const createJobSchema = z.object({
  body: jobPayload,
  params: z.object({}).optional(),
  query: z.object({}).optional()
});

export const updateJobSchema = z.object({
  body: jobPayload,
  params: z.object({ id: objectId }),
  query: z.object({}).optional()
});

export const jobIdSchema = z.object({
  body: z.object({}).optional(),
  params: z.object({ id: objectId }),
  query: z.object({}).optional()
});

export const listJobsSchema = z.object({
  body: z.object({}).optional(),
  params: z.object({}).optional(),
  query: z.object({
    search: z.string().max(120).optional(),
    jobType: z.enum(jobTypes).optional(),
    page: z.coerce.number().int().positive().optional(),
    limit: z.coerce.number().int().positive().max(50).optional(),
    sortSalary: z.enum(['asc', 'desc']).optional()
  }).optional()
});
