const Incident = require('../models/Incident');

const generateIncidentId = async () => {
  const year = new Date().getFullYear();
  const prefix = `CYB-${year}-`;

  const lastIncident = await Incident.findOne({
    incidentId: { $regex: `^${prefix}` },
  })
    .sort({ createdAt: -1 })
    .select('incidentId')
    .lean();

  let nextNumber = 1;
  if (lastIncident && lastIncident.incidentId) {
    const parts = lastIncident.incidentId.split('-');
    const lastNum = parseInt(parts[2], 10);
    if (!isNaN(lastNum)) {
      nextNumber = lastNum + 1;
    }
  }

  const padded = String(nextNumber).padStart(4, '0');
  return `${prefix}${padded}`;
};

module.exports = generateIncidentId;
