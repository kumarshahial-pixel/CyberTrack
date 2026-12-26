const express = require('express');
const router = express.Router();
const {
  getAllUsers,
  getInvestigators,
  updateUser,
} = require('../controllers/userController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/', protect, authorize('admin'), getAllUsers);
router.get('/investigators', protect, authorize('admin'), getInvestigators);
router.put('/:id', protect, authorize('admin'), updateUser);

module.exports = router;
