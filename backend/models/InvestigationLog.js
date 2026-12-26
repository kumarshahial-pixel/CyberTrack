const mongoose = require('mongoose');

const investigationLogSchema = new mongoose.Schema({
  incidentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Incident',
    required: true,
    index: true,
  },
  action: {
    type: String,
    required: true,
    trim: true,
  },
  previousValue: {
    type: String,
    default: '',
  },
  newValue: {
    type: String,
    default: '',
  },
  remarks: {
    type: String,
    trim: true,
    default: '',
  },
  performedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('InvestigationLog', investigationLogSchema);
