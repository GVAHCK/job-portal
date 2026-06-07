import { Router } from 'express';
import {
  applyForJob,
  createJob,
  deleteJob,
  getJob,
  listApplications,
  listJobs,
  updateJob
} from '../controllers/jobController.js';
import { validate } from '../middleware/validate.js';
import { applicationSchema } from '../validators/applicationValidator.js';
import { createJobSchema, jobIdSchema, listJobsSchema, updateJobSchema } from '../validators/jobValidator.js';

const router = Router();

router.get('/', validate(listJobsSchema), listJobs);
router.post('/', validate(createJobSchema), createJob);
router.get('/:id', validate(jobIdSchema), getJob);
router.put('/:id', validate(updateJobSchema), updateJob);
router.delete('/:id', validate(jobIdSchema), deleteJob);
router.post('/:id/apply', validate(applicationSchema), applyForJob);
router.get('/:id/applications', validate(jobIdSchema), listApplications);

export default router;
