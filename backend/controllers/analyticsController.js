const Incident = require('../models/Incident');
const User = require('../models/User');

// @desc    Get comprehensive analytics from MongoDB
// @route   GET /api/analytics
// @access  Private/Admin
const getAnalytics = async (req, res, next) => {
  try {
    const [
      totalIncidents,
      openIncidents,
      criticalIncidents,
      underInvestigation,
      resolvedIncidents,
      totalUsers,
      bySeverityRaw,
      byCategoryRaw,
      byStatusRaw,
      monthlyRaw,
    ] = await Promise.all([
      Incident.countDocuments(),
      Incident.countDocuments({
        status: { $in: ['Submitted', 'Under Review', 'Investigating', 'Escalated'] },
      }),
      Incident.countDocuments({ severity: 'Critical' }),
      Incident.countDocuments({ status: 'Investigating' }),
      Incident.countDocuments({ status: { $in: ['Resolved', 'Closed'] } }),
      User.countDocuments(),
      Incident.aggregate([
        { $group: { _id: '$severity', count: { $sum: 1 } } },
      ]),
      Incident.aggregate([
        { $group: { _id: '$category', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
      Incident.aggregate([
        { $group: { _id: '$status', count: { $sum: 1 } } },
      ]),
      Incident.aggregate([
        {
          $group: {
            _id: {
              year: { $year: '$createdAt' },
              month: { $month: '$createdAt' },
            },
            total: { $sum: 1 },
            resolved: {
              $sum: {
                $cond: [{ $in: ['$status', ['Resolved', 'Closed']] }, 1, 0],
              },
            },
          },
        },
        { $sort: { '_id.year': 1, '_id.month': 1 } },
      ]),
    ]);

    const severityOrder = ['Low', 'Medium', 'High', 'Critical'];
    const severityMap = new Map(bySeverityRaw.map((item) => [item._id, item.count]));
    const bySeverity = severityOrder.map((level) => ({
      name: level,
      count: severityMap.get(level) || 0,
    }));

    const byCategory = byCategoryRaw.map((item) => ({
      name: item._id,
      count: item.count,
    }));

    const statusOrder = [
      'Submitted',
      'Under Review',
      'Investigating',
      'Escalated',
      'Resolved',
      'Closed',
    ];
    const statusMap = new Map(byStatusRaw.map((item) => [item._id, item.count]));
    const byStatus = statusOrder.map((st) => ({
      name: st,
      count: statusMap.get(st) || 0,
    }));

    const monthNames = [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ];
    const monthlyReports = monthlyRaw.map((item) => ({
      month: `${monthNames[item._id.month - 1]} ${item._id.year}`,
      total: item.total,
      resolved: item.resolved,
      unresolved: item.total - item.resolved,
    }));

    const resolvedVsUnresolved = [
      { name: 'Resolved / Closed', value: resolvedIncidents },
      { name: 'Open / Active', value: openIncidents },
    ];

    res.status(200).json({
      success: true,
      summary: {
        totalIncidents,
        openIncidents,
        criticalIncidents,
        underInvestigation,
        resolvedIncidents,
        totalUsers,
      },
      charts: {
        bySeverity,
        byCategory,
        byStatus,
        monthlyReports,
        resolvedVsUnresolved,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAnalytics };
