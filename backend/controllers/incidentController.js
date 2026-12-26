const Incident = require('../models/Incident');
const InvestigationLog = require('../models/InvestigationLog');
const User = require('../models/User');
const generateIncidentId = require('../utils/generateIncidentId');

// @desc    Create a new cybersecurity incident report
// @route   POST /api/incidents
// @access  Private
const createIncident = async (req, res, next) => {
  try {
    const {
      title,
      category,
      description,
      incidentDate,
      affectedSystem,
      severity,
    } = req.body;

    if (!title || !category || !description || !incidentDate || !affectedSystem) {
      return res.status(400).json({
        success: false,
        message:
          'Title, category, description, incident date, and affected system are required.',
      });
    }

    const incidentId = await generateIncidentId();

    const evidenceFiles = (req.files || []).map((file) => ({
      filename: file.filename,
      originalName: file.originalname,
      mimetype: file.mimetype,
      size: file.size,
      path: `/uploads/${file.filename}`,
    }));

    const incident = await Incident.create({
      incidentId,
      title: title.trim(),
      category,
      description: description.trim(),
      incidentDate: new Date(incidentDate),
      affectedSystem: affectedSystem.trim(),
      severity: severity || 'Medium',
      status: 'Submitted',
      evidence: evidenceFiles,
      reportedBy: req.user._id,
    });

    await InvestigationLog.create({
      incidentId: incident._id,
      action: 'Incident Reported',
      previousValue: '',
      newValue: 'Submitted',
      remarks: `Incident ${incidentId} submitted with severity ${incident.severity}`,
      performedBy: req.user._id,
    });

    const populated = await Incident.findById(incident._id)
      .populate('reportedBy', 'name email department')
      .populate('assignedTo', 'name email');

    res.status(201).json({
      success: true,
      message: `Incident ${incidentId} reported successfully.`,
      incident: populated,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get logged-in user's incidents + summary counts
// @route   GET /api/incidents/my
// @access  Private
const getMyIncidents = async (req, res, next) => {
  try {
    const { search, category, severity, status, sort = 'newest' } = req.query;

    const query = { reportedBy: req.user._id };
    if (category && category !== 'All') query.category = category;
    if (severity && severity !== 'All') query.severity = severity;
    if (status && status !== 'All') query.status = status;
    if (search) {
      query.$or = [
        { incidentId: { $regex: search, $options: 'i' } },
        { title: { $regex: search, $options: 'i' } },
        { affectedSystem: { $regex: search, $options: 'i' } },
      ];
    }

    const sortOption = sort === 'oldest' ? { createdAt: 1 } : { createdAt: -1 };

    const incidents = await Incident.find(query)
      .populate('assignedTo', 'name email')
      .sort(sortOption);

    const allUserIncidents = await Incident.find({ reportedBy: req.user._id }).select(
      'status severity'
    );

    const stats = {
      total: allUserIncidents.length,
      pending: allUserIncidents.filter((i) =>
        ['Submitted', 'Under Review'].includes(i.status)
      ).length,
      investigating: allUserIncidents.filter((i) =>
        ['Investigating', 'Escalated'].includes(i.status)
      ).length,
      resolved: allUserIncidents.filter((i) =>
        ['Resolved', 'Closed'].includes(i.status)
      ).length,
    };

    res.status(200).json({
      success: true,
      count: incidents.length,
      stats,
      incidents,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all incidents (Admin)
// @route   GET /api/incidents
// @access  Private/Admin
const getAllIncidents = async (req, res, next) => {
  try {
    const { search, category, severity, status, sort = 'newest' } = req.query;

    const query = {};
    if (category && category !== 'All') query.category = category;
    if (severity && severity !== 'All') query.severity = severity;
    if (status && status !== 'All') query.status = status;
    if (search) {
      query.$or = [
        { incidentId: { $regex: search, $options: 'i' } },
        { title: { $regex: search, $options: 'i' } },
        { affectedSystem: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    let sortOption = { createdAt: -1 };
    if (sort === 'oldest') sortOption = { createdAt: 1 };
    if (sort === 'severity') sortOption = { severity: 1, createdAt: -1 };

    const incidents = await Incident.find(query)
      .populate('reportedBy', 'name email department')
      .populate('assignedTo', 'name email')
      .sort(sortOption);

    res.status(200).json({
      success: true,
      count: incidents.length,
      incidents,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single incident details + investigation logs
// @route   GET /api/incidents/:id
// @access  Private (Owner or Admin)
const getIncidentById = async (req, res, next) => {
  try {
    const incident = await Incident.findById(req.params.id)
      .populate('reportedBy', 'name email department phone')
      .populate('assignedTo', 'name email')
      .populate('investigationNotes.addedBy', 'name role');

    if (!incident) {
      return res.status(404).json({
        success: false,
        message: 'Incident not found.',
      });
    }

    // Users can only access their own incidents
    if (
      req.user.role !== 'admin' &&
      incident.reportedBy._id.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. You can only view your own reported incidents.',
      });
    }

    const logs = await InvestigationLog.find({ incidentId: incident._id })
      .populate('performedBy', 'name email role')
      .sort({ timestamp: -1 });

    res.status(200).json({
      success: true,
      incident,
      logs,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update incident status, severity, assignment, resolution (Admin)
// @route   PUT /api/incidents/:id
// @access  Private/Admin
const updateIncident = async (req, res, next) => {
  try {
    const {
      status,
      severity,
      assignedTo,
      resolutionRemarks,
      investigationNote,
    } = req.body;

    const incident = await Incident.findById(req.params.id);
    if (!incident) {
      return res.status(404).json({
        success: false,
        message: 'Incident not found.',
      });
    }

    const logsToCreate = [];

    if (status && status !== incident.status) {
      logsToCreate.push({
        incidentId: incident._id,
        action: 'Status Updated',
        previousValue: incident.status,
        newValue: status,
        remarks: resolutionRemarks || `Status changed from ${incident.status} to ${status}`,
        performedBy: req.user._id,
      });
      incident.status = status;
    }

    if (severity && severity !== incident.severity) {
      logsToCreate.push({
        incidentId: incident._id,
        action: 'Severity Updated',
        previousValue: incident.severity,
        newValue: severity,
        remarks: `Severity changed from ${incident.severity} to ${severity}`,
        performedBy: req.user._id,
      });
      incident.severity = severity;
    }

    if (assignedTo !== undefined) {
      const prevAssignedId = incident.assignedTo ? incident.assignedTo.toString() : '';
      const nextAssignedId = assignedTo || '';
      if (prevAssignedId !== nextAssignedId) {
        let prevName = 'Unassigned';
        let nextName = 'Unassigned';
        if (prevAssignedId) {
          const prevUser = await User.findById(prevAssignedId).select('name');
          if (prevUser) prevName = prevUser.name;
        }
        if (nextAssignedId) {
          const nextUser = await User.findById(nextAssignedId).select('name');
          if (!nextUser) {
            return res.status(400).json({
              success: false,
              message: 'Assigned investigator user not found.',
            });
          }
          nextName = nextUser.name;
        }
        logsToCreate.push({
          incidentId: incident._id,
          action: 'Investigator Assigned',
          previousValue: prevName,
          newValue: nextName,
          remarks: `Incident assigned to ${nextName}`,
          performedBy: req.user._id,
        });
        incident.assignedTo = nextAssignedId || null;
      }
    }

    if (resolutionRemarks !== undefined && resolutionRemarks !== incident.resolutionRemarks) {
      incident.resolutionRemarks = resolutionRemarks.trim();
      if (resolutionRemarks.trim()) {
        logsToCreate.push({
          incidentId: incident._id,
          action: 'Resolution Remarks Updated',
          previousValue: '',
          newValue: resolutionRemarks.trim(),
          remarks: 'Updated resolution remarks',
          performedBy: req.user._id,
        });
      }
    }

    if (investigationNote && investigationNote.trim()) {
      incident.investigationNotes.push({
        note: investigationNote.trim(),
        addedBy: req.user._id,
        addedByName: req.user.name,
      });
      logsToCreate.push({
        incidentId: incident._id,
        action: 'Investigation Note Added',
        previousValue: '',
        newValue: investigationNote.trim(),
        remarks: 'New investigator note recorded',
        performedBy: req.user._id,
      });
    }

    await incident.save();

    if (logsToCreate.length > 0) {
      await InvestigationLog.insertMany(logsToCreate);
    }

    const updated = await Incident.findById(incident._id)
      .populate('reportedBy', 'name email department phone')
      .populate('assignedTo', 'name email')
      .populate('investigationNotes.addedBy', 'name role');

    const logs = await InvestigationLog.find({ incidentId: incident._id })
      .populate('performedBy', 'name email role')
      .sort({ timestamp: -1 });

    res.status(200).json({
      success: true,
      message: 'Incident updated successfully.',
      incident: updated,
      logs,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add investigation note (Admin)
// @route   POST /api/incidents/:id/notes
// @access  Private/Admin
const addInvestigationNote = async (req, res, next) => {
  try {
    const { note } = req.body;
    if (!note || !note.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Investigation note text is required.',
      });
    }

    const incident = await Incident.findById(req.params.id);
    if (!incident) {
      return res.status(404).json({
        success: false,
        message: 'Incident not found.',
      });
    }

    incident.investigationNotes.push({
      note: note.trim(),
      addedBy: req.user._id,
      addedByName: req.user.name,
    });

    await incident.save();

    await InvestigationLog.create({
      incidentId: incident._id,
      action: 'Investigation Note Added',
      previousValue: '',
      newValue: note.trim(),
      remarks: 'Investigator note appended',
      performedBy: req.user._id,
    });

    const updated = await Incident.findById(incident._id)
      .populate('reportedBy', 'name email department phone')
      .populate('assignedTo', 'name email')
      .populate('investigationNotes.addedBy', 'name role');

    const logs = await InvestigationLog.find({ incidentId: incident._id })
      .populate('performedBy', 'name email role')
      .sort({ timestamp: -1 });

    res.status(200).json({
      success: true,
      message: 'Investigation note added.',
      incident: updated,
      logs,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createIncident,
  getMyIncidents,
  getAllIncidents,
  getIncidentById,
  updateIncident,
  addInvestigationNote,
};
