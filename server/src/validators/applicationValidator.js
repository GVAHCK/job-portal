import { z } from 'zod';

const objectId = z.string().regex(/^[a-f\d]{24}$/i, 'Invalid job id');

export const applicationSchema = z.object({
  body: z.object({
    fullName: z.string().min(1, 'Name is required').max(120),
    email: z.string().email('Valid email is required').max(160),
    phone: z.string().regex(/^\+?[0-9\s().-]{7,20}$/, 'Valid phone number is required')
  }),
  params: z.object({ id: objectId }),
  query: z.object({}).optional()
});
