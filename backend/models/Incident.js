const mongoose = require('mongoose');

const INCIDENT_CATEGORIES = [
  'Phishing Attack',
  'Malware Attack',
  'Ransomware',
  'Data Breach',
  'Unauthorized Access',
  'Password Compromise',
  'DDoS Attack',
  'Social Engineering',
  'Other',
];

const SEVERITY_LEVELS = ['Low', 'Medium', 'High', 'Critical'];

const INCIDENT_STATUSES = [
  'Submitted',
  'Under Review',
  'Investigating',
  'Escalated',
  'Resolved',
  'Closed',
];

const incidentSchema = new mongoose.Schema(
  {
    incidentId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, 'Incident title is required'],
      trim: true,
      maxlength: [150, 'Title cannot exceed 150 characters'],
    },
    category: {
      type: String,
      required: [true, 'Incident category is required'],
      enum: INCIDENT_CATEGORIES,
    },
    description: {
      type: String,
      required: [true, 'Detailed description is required'],
      trim: true,
      maxlength: [5000, 'Description cannot exceed 5000 characters'],
    },
    incidentDate: {
      type: Date,
      required: [true, 'Incident date is required'],
    },
    affectedSystem: {
      type: String,
      required: [true, 'Affected system or device is required'],
      trim: true,
      maxlength: [200, 'Affected system cannot exceed 200 characters'],
    },
    severity: {
      type: String,
      enum: SEVERITY_LEVELS,
      default: 'Medium',
    },
    status: {
      type: String,
      enum: INCIDENT_STATUSES,
      default: 'Submitted',
    },
    evidence: [
      {
        filename: String,
        originalName: String,
        mimetype: String,
        size: Number,
        path: String,
        uploadedAt: { type: Date, default: Date.now },
      },
    ],
    reportedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    investigationNotes: [
      {
        note: { type: String, required: true, trim: true },
        addedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        addedByName: { type: String },
        createdAt: { type: Date, default: Date.now },
      },
    ],
    resolutionRemarks: {
      type: String,
      trim: true,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Incident', incidentSchema);
module.exports.INCIDENT_CATEGORIES = INCIDENT_CATEGORIES;
module.exports.SEVERITY_LEVELS = SEVERITY_LEVELS;
module.exports.INCIDENT_STATUSES = INCIDENT_STATUSES;
