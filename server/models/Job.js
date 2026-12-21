import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema(
  {
    recruiter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, 'Job title is required'],
      trim: true,
    },
    companyName: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Job description is required'],
    },
    location: {
      type: String,
      trim: true,
    },
    package: {
      type: Number,
      required: [true, 'Package (LPA) is required'],
      min: 0,
    },
    eligibility: {
      minCgpa: {
        type: Number,
        required: true,
        min: 0,
        max: 10,
      },
      allowedBranches: {
        type: [String],
        required: true,
        validate: [(v) => v.length > 0, 'At least one branch is required'],
      },
      graduationYears: {
        type: [Number],
        required: true,
        validate: [(v) => v.length > 0, 'At least one graduation year is required'],
      },
      maxActiveBacklogs: {
        type: Number,
        required: true,
        min: 0,
        default: 0,
      },
    },
    deadline: {
      type: Date,
      required: [true, 'Deadline is required'],
    },
    status: {
      type: String,
      enum: ['open', 'closed'],
      default: 'open',
      index: true,
    },
  },
  { timestamps: true }
);

jobSchema.index({ status: 1, deadline: 1 });

const Job = mongoose.model('Job', jobSchema);

export default Job;