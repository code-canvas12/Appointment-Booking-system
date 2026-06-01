import express from 'express';
import { 
    createAppointment, 
    getAppointments, 
    getAppointmentById,
    updateAppointmentStatus,
    cancelAppointment 
} from '../controllers/appointmentController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public routes
router.post('/', createAppointment);
router.get('/', getAppointments);

// Protected routes (require authentication)
router.get('/:id', protect, getAppointmentById);
router.put('/:id/status', protect, updateAppointmentStatus);
router.put('/:id/cancel', protect, cancelAppointment);

export default router;