import express from 'express';
import { 
    getReviews, 
    createReview, 
    getReviewById,
    markHelpful, 
    markNotHelpful,
    getReviewStats,
    seedReviews 
} from '../controllers/reviewController.js';

const router = express.Router();

// Public routes
router.get('/', getReviews);
router.get('/stats', getReviewStats);
router.get('/:id', getReviewById);
router.post('/', createReview);
router.put('/:id/helpful', markHelpful);
router.put('/:id/not-helpful', markNotHelpful);

// Seed route (for initial data setup)
router.post('/seed', seedReviews);

export default router;