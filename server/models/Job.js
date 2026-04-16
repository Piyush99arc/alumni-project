const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema(
  {
    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Please provide job title'],
      maxlength: 200,
    },
    description: {
      type: String,
      required: [true, 'Please provide job description'],
      maxlength: 2000,
    },
    company: {
      type: String,
      required: [true, 'Please provide company name'],
      maxlength: 200,
    },
    location: {
      type: String,
      required: [true, 'Please provide job location'],
    },
    jobType: {
      type: String,
      enum: ['Full-time', 'Part-time', 'Contract', 'Internship', 'Freelance'],
      required: true,
    },
    workMode: {
      type: String,
      enum: ['On-site', 'Remote', 'Hybrid'],
      default: 'On-site',
    },
    salary: {
      min: Number,
      max: Number,
      currency: {
        type: String,
        default: 'USD',
      },
    },
    skills: [
      {
        type: String,
      },
    ],
    experience: {
      type: String,
      enum: ['Entry-level', 'Mid-level', 'Senior', 'Executive'],
    },
    applicationDeadline: Date,
    applicants: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
        },
        appliedAt: {
          type: Date,
          default: Date.now,
        },
    status: {
          type: String,
          enum: ['applied', 'reviewed', 'rejected', 'accepted'],
          default: 'applied',
        },
      },
    ],
  },
  { timestamps: true }
);

jobSchema.index({ company: 1, createdAt: -1 });

module.exports = mongoose.model('Job', jobSchema);
