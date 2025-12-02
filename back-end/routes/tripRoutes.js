// back-end/routes/tripRoutes.js
import express from 'express';
import { generateTrip, getTrip, getTrips } from '../controllers/tripController.js';

const router = express.Router();

router.post('/generate-trip', generateTrip);
router.get('/trips', getTrips);
router.get('/trips/:id', getTrip);

export default router;