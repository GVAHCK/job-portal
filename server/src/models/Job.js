import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    company: { type: String, required: true, trim: true, maxlength: 120 },
    location: { type: String, required: true, trim: true, maxlength: 120 },
    jobType: { type: String, required: true, trim: true, enum: ['Full-time', 'Part-time', 'Contract', 'Internship', 'Remote'] },
    salary: { type: Number, required: true, min: 1 },
    description: { type: String, required: true, trim: true, maxlength: 5000 }
  },
  { timestamps: true }
);

jobSchema.index({ title: 'text', company: 'text' });

export const Job = mongoose.model('Job', jobSchema);
