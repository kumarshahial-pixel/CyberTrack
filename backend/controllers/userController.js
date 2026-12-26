const User = require('../models/User');
const Incident = require('../models/Incident');

// @desc    Get all users with incident count (Admin)
// @route   GET /api/users
// @access  Private/Admin
const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 }).lean();

    const incidentCounts = await Incident.aggregate([
      { $group: { _id: '$reportedBy', count: { $sum: 1 } } },
    ]);
    const countMap = new Map(
      incidentCounts.map((item) => [item._id.toString(), item.count])
    );

    const enriched = users.map((u) => ({
      ...u,
      incidentCount: countMap.get(u._id.toString()) || 0,
    }));

    res.status(200).json({
      success: true,
      count: enriched.length,
      users: enriched,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get admin investigators list for assignment
// @route   GET /api/users/investigators
// @access  Private/Admin
const getInvestigators = async (req, res, next) => {
  try {
    const admins = await User.find({ role: 'admin', isActive: true })
      .select('name email department')
      .sort({ name: 1 });

    res.status(200).json({
      success: true,
      investigators: admins,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update user role or active status (Admin)
// @route   PUT /api/users/:id
// @access  Private/Admin
const updateUser = async (req, res, next) => {
  try {
    const { role, isActive } = req.body;
    const user = await User.findById(req.params.id).select('-password');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found.',
      });
    }

    if (user._id.toString() === req.user._id.toString() && isActive === false) {
      return res.status(400).json({
        success: false,
        message: 'You cannot deactivate your own administrator account.',
      });
    }

    if (role && ['user', 'admin'].includes(role)) {
      user.role = role;
    }
    if (typeof isActive === 'boolean') {
      user.isActive = isActive;
    }

    await user.save();

    res.status(200).json({
      success: true,
      message: 'User updated successfully.',
      user,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllUsers,
  getInvestigators,
  updateUser,
};
