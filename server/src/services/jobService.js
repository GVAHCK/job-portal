import { Job } from '../models/Job.js';
import { Application } from '../models/Application.js';
import { ApiError } from '../utils/ApiError.js';

const findJobById = async (id) => {
  const job = await Job.findById(id);
  if (!job) throw new ApiError(404, 'Job not found');
  return job;
};

export const getJobs = async ({ search, jobType, page = 1, limit = 9, sortSalary }) => {
  const filter = {};

  if (search) {
    filter.$or = [
      { title: { $regex: search, $options: 'i' } },
      { company: { $regex: search, $options: 'i' } }
    ];
  }

  if (jobType) filter.jobType = jobType;

  const skip = (page - 1) * limit;
  const sort = sortSalary ? { salary: sortSalary === 'asc' ? 1 : -1 } : { createdAt: -1 };
  const [items, total] = await Promise.all([
    Job.find(filter).sort(sort).skip(skip).limit(limit),
    Job.countDocuments(filter)
  ]);

  return {
    items,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.max(Math.ceil(total / limit), 1)
    }
  };
};

export const createJob = async (payload) => Job.create(payload);

export const getJob = async (id) => findJobById(id);

export const updateJob = async (id, payload) => {
  const job = await Job.findByIdAndUpdate(id, payload, { new: true, runValidators: true });
  if (!job) throw new ApiError(404, 'Job not found');
  return job;
};

export const deleteJob = async (id) => {
  const job = await findJobById(id);
  await Promise.all([
    Application.deleteMany({ jobId: id }),
    job.deleteOne()
  ]);
  return { id };
};

export const applyForJob = async (jobId, payload) => {
  await findJobById(jobId);
  try {
    return await Application.create({ ...payload, jobId });
  } catch (error) {
    if (error.code === 11000) throw new ApiError(409, 'Application already submitted for this email');
    throw error;
  }
};

export const getApplications = async (jobId) => {
  await findJobById(jobId);
  return Application.find({ jobId }).sort({ createdAt: -1 });
};
