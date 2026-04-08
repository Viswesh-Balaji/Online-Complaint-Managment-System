import Complaint from '../models/Complaint.js';

/**
 * @desc    Create a new complaint
 * @route   POST /api/complaints
 * @access  Private (Citizen)
 */
export const createComplaint = async (req, res) => {
    try {
        const { title, description, priority, dept } = req.body;
        
        // Multer puts the processed file data inside req.file
        let evidenceURL = '';
        if (req.file) {
            evidenceURL = req.file.path; // The Cloudinary URL
        }

        const complaint = await Complaint.create({
            title,
            description,
            priority: priority || 'Low',
            dept,
            evidenceURL: evidenceURL || undefined,
            citizenId: req.user._id,
            status: 'Submitted'
        });

        res.status(201).json({
            message: 'Complaint filed successfully',
            complaint
        });
    } catch (error) {
        console.error('Create Complaint Error:', error);
        res.status(500).json({ message: 'Server error while creating complaint' });
    }
};

export const getMyComplaints = async (req, res) => {
    try {
        const complaints = await Complaint.find({ citizenId: req.user._id }).sort({ createdAt: -1 });
        res.json({ complaints });
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving complaints' });
    }
};

export const getComplaints = async (req, res) => {
    try {
        // If authority, only show related dept
        let query = {};
        if (req.user.role === 'Authority') {
            query.dept = req.user.dept;
        }
        const complaints = await Complaint.find(query).sort({ createdAt: -1 }).populate('citizenId', 'name email');
        res.json({ complaints });
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving complaints' });
    }
};
