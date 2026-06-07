import { asyncHandler } from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/response.js';
import * as jobService from '../services/jobService.js';

export const listJobs = asyncHandler(async (req, res) => {
  const data = await jobService.getJobs(req.validated.query || {});
  sendSuccess(res, data);
});

export const createJob = asyncHandler(async (req, res) => {
  const data = await jobService.createJob(req.validated.body);
  sendSuccess(res, data, 201);
});

export const getJob = asyncHandler(async (req, res) => {
  const data = await jobService.getJob(req.validated.params.id);
  sendSuccess(res, data);
});

export const updateJob = asyncHandler(async (req, res) => {
  const data = await jobService.updateJob(req.validated.params.id, req.validated.body);
  sendSuccess(res, data);
});

export const deleteJob = asyncHandler(async (req, res) => {
  const data = await jobService.deleteJob(req.validated.params.id);
  sendSuccess(res, data);
});

export const applyForJob = asyncHandler(async (req, res) => {
  const data = await jobService.applyForJob(req.validated.params.id, req.validated.body);
  sendSuccess(res, data, 201);
});

export const listApplications = asyncHandler(async (req, res) => {
  const data = await jobService.getApplications(req.validated.params.id);
  sendSuccess(res, data);
});
