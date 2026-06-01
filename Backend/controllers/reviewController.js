import Review from '../models/Review.js';

export const getReviews = async (req, res) => {
    try {
        const { rating, page = 1, limit = 6 } = req.query;
        const query = { status: 'approved' };
        
        if (rating && rating !== 'all') {
            query.rating = parseInt(rating);
        }
        
        const reviews = await Review.find(query)
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(parseInt(limit));
        
        const total = await Review.countDocuments(query);
        
        res.status(200).json({
            reviews,
            total,
            page: parseInt(page),
            totalPages: Math.ceil(total / limit)
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const createReview = async (req, res) => {
    try {
        const { userName, userEmail, service, rating, comment, image } = req.body;
        
        const review = await Review.create({
            userName,
            userEmail,
            service,
            rating,
            comment,
            image
        });
        
        res.status(201).json({ message: 'Review submitted successfully', review });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const markHelpful = async (req, res) => {
    try {
        const { id } = req.params;
        const review = await Review.findById(id);
        review.helpful += 1;
        await review.save();
        res.status(200).json({ helpful: review.helpful });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const markNotHelpful = async (req, res) => {
    try {
        const { id } = req.params;
        const review = await Review.findById(id);
        review.notHelpful += 1;
        await review.save();
        res.status(200).json({ notHelpful: review.notHelpful });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getReviewById = async (req, res) => {
    try {
        const { id } = req.params;
        const review = await Review.findById(id);
        if (!review) return res.status(404).json({ message: 'Review not found' });
        res.status(200).json(review);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getReviewStats = async (req, res) => {
    try {
        const stats = await Review.aggregate([
            { $match: { status: 'approved' } },
            {
                $group: {
                    _id: '$rating',
                    count: { $sum: 1 }
                }
            },
            { $sort: { _id: -1 } }
        ]);

        const avg = await Review.aggregate([
            { $match: { status: 'approved' } },
            { $group: { _id: null, avgRating: { $avg: '$rating' } } }
        ]);

        res.status(200).json({ stats, average: avg[0]?.avgRating || 0 });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const seedReviews = async (req, res) => {
    try {
        const sample = [
            { userName: 'Alice', userEmail: 'alice@example.com', service: 'Therapy', rating: 5, comment: 'Great!', status: 'approved' },
            { userName: 'Bob', userEmail: 'bob@example.com', service: 'Counseling', rating: 4, comment: 'Good', status: 'approved' }
        ];
        await Review.insertMany(sample);
        res.status(201).json({ message: 'Seeded reviews' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};