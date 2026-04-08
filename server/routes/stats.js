import express from 'express';
import { getPublicStats } from '../controllers/statsController.js';

const router = express.Router();

// GET /api/stats
// Public transparency endpoint. No login required.
router.get('/', getPublicStats);

export default router;
