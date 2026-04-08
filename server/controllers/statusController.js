import Complaint from '../models/Complaint.js';
import AuditLog from '../models/AuditLog.js';

// Valid status flow based on Finite State Machine
const validTransitions = {
    'Submitted': ['Under Review'],
    'Under Review': ['Assigned'],
    'Assigned': ['In Progress'],
    'In Progress': ['Resolved'],
    'Resolved': [] // Terminal state, no further transitions
};

// Define strictly which roles can execute a transition to the designated state
const transitionPermissions = {
    'Under Review': ['Authority', 'Admin'],
    'Assigned': ['Authority', 'Admin'],
    'In Progress': ['Authority', 'Admin'],
    'Resolved': ['Authority', 'Admin', 'Citizen'] // Allow Citizen to also mark their issue as Resolved
};

/**
 * @desc    Update status of a complaint using state-machine workflow
 * @route   PATCH /api/complaints/:id/status
 * @access  Private (Role specific)
 */
export const updateComplaintStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status: newStatus } = req.body;
        const userRole = req.user.role;
        const userId = req.user._id;

        // Ensure new status is actually provided
        if (!newStatus) {
            return res.status(400).json({ message: 'Must provide a new status for the update' });
        }

        const complaint = await Complaint.findById(id);
        
        if (!complaint) {
            return res.status(404).json({ message: 'Complaint not found' });
        }

        const currentStatus = complaint.status;

        // Rule 1: Validate transition using FSM
        const allowedNextStates = validTransitions[currentStatus] || [];
        if (!allowedNextStates.includes(newStatus)) {
            return res.status(400).json({ 
                message: `Invalid state transition. Cannot move from '${currentStatus}' to '${newStatus}'. Allowed NEXT states from here are: [${allowedNextStates.join(', ')}]` 
            });
        }

        // Rule 2: Enforce Role-Based Access logic for this transition
        const allowedRoles = transitionPermissions[newStatus] || ['Admin'];
        if (!allowedRoles.includes(userRole)) {
            return res.status(403).json({ 
                message: `Forbidden: User role '${userRole}' is not authorized to move a complaint to the '${newStatus}' state.` 
            });
        }

        // Optionally, check if a Citizen marking it as Resolved is actually the owner
        if (newStatus === 'Resolved' && userRole === 'Citizen') {
            if (complaint.citizenId.toString() !== userId.toString()) {
                return res.status(403).json({ message: 'Forbidden: You can only resolve your own complaints' });
            }
        }

        // Execute updates
        complaint.status = newStatus;
        await complaint.save();

        // Register Audit Log
        await AuditLog.create({
            complaintId: complaint._id,
            changedBy: userId,
            previousStatus: currentStatus,
            newStatus: newStatus
        });

        res.status(200).json({
            message: `Complaint successfully transitioned from ${currentStatus} to ${newStatus}`,
            complaint
        });

    } catch (error) {
        console.error('Status Update Error:', error);
        res.status(500).json({ message: 'Server error while updating status' });
    }
};
