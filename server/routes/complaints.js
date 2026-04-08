import express from 'express';
import { updateComplaintStatus } from '../controllers/statusController.js';
import { createComplaint, getComplaints, getMyComplaints } from '../controllers/complaintsController.js';
import { protect } from '../middlewares/auth.js';
import { upload } from '../middlewares/upload.js';

const router = express.Router();

// POST /api/complaints
// Create a new complaint with evidence upload
router.post('/', protect, upload.single('evidence'), createComplaint);

// PATCH /api/complaints/:id/status
// Use 'protect' middleware to ensure req.user exists. 
// Note: We perform fine-grained role-based checks inside the controller based on the specific state transition being made.
router.patch('/:id/status', protect, updateComplaintStatus);

router.get('/', protect, getComplaints);
router.get('/my', protect, getMyComplaints);

export default router;
