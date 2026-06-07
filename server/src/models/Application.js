import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema(
  {
    jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true, index: true },
    fullName: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 160 },
    phone: { type: String, required: true, trim: true, maxlength: 20 }
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

applicationSchema.index({ jobId: 1, email: 1 }, { unique: true });

export const Application = mongoose.model('Application', applicationSchema);
