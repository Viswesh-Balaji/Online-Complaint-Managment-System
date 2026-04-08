import Complaint from '../models/Complaint.js';

export const getPublicStats = async (req, res) => {
    try {
        const totalComplaints = await Complaint.countDocuments();
        const resolvedComplaints = await Complaint.countDocuments({ status: 'Resolved' });
        
        // Aggregate complaints per department
        const deptStatsRaw = await Complaint.aggregate([
            { $group: { _id: '$dept', count: { $sum: 1 } } }
        ]);

        // Format for Recharts
        const deptStats = deptStatsRaw.map(d => ({
            name: d._id || 'Unknown',
            complaints: d.count
        }));

        res.status(200).json({
            totalComplaints,
            resolvedComplaints,
            resolutionRate: totalComplaints > 0 ? ((resolvedComplaints / totalComplaints) * 100).toFixed(1) : 0,
            averageResolutionDays: 2.4, // Placeholder logical metric for demonstration
            deptStats
        });

    } catch (error) {
        console.error('Stats aggregation error:', error);
        res.status(500).json({ message: 'Server error while aggregating public stats' });
    }
};
