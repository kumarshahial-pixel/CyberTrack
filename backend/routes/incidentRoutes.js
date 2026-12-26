const express = require('express');
const router = express.Router();
const {
  createIncident,
  getMyIncidents,
  getAllIncidents,
  getIncidentById,
  updateIncident,
  addInvestigationNote,
} = require('../controllers/incidentController');
const { protect, authorize } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.post('/', protect, upload.array('evidence', 5), createIncident);
router.get('/my', protect, getMyIncidents);
router.get('/', protect, authorize('admin'), getAllIncidents);
router.get('/:id', protect, getIncidentById);
router.put('/:id', protect, authorize('admin'), updateIncident);
router.post('/:id/notes', protect, authorize('admin'), addInvestigationNote);

module.exports = router;
