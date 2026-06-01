import Product from '../models/Product.js';

// Product data to seed
const productsData = [
    { name: 'Lavender Essential Oil', category: 'essential-oils', price: 850, originalPrice: 999, description: '100% pure therapeutic grade lavender oil for relaxation and stress relief. Perfect for aromatherapy and massage.', rating: 4.8, reviews: 128, badge: 'bestseller', inStock: true, images: ['https://images.pexels.com/photos/4046316/pexels-photo-4046316.jpeg'] },
    { name: 'Eucalyptus Essential Oil', category: 'essential-oils', price: 780, originalPrice: 899, description: 'Refreshing eucalyptus oil for respiratory support and muscle relief. Perfect for steam inhalation and massage.', rating: 4.9, reviews: 95, badge: null, inStock: true, images: ['https://images.unsplash.com/photo-1624454002302-36b824d7bd0a'] },
    { name: 'Peppermint Essential Oil', category: 'essential-oils', price: 720, originalPrice: 850, description: 'Cooling peppermint oil for headache relief, digestion, and energy boost. 100% natural and undiluted.', rating: 4.7, reviews: 67, badge: null, inStock: true, images: ['https://plus.unsplash.com/premium_photo-1661609454173-56055da4f2ad'] },
    { name: 'Tea Tree Essential Oil', category: 'essential-oils', price: 690, originalPrice: 799, description: 'Powerful antiseptic tea tree oil for skin care and immune support. Perfect for topical application.', rating: 4.6, reviews: 43, badge: 'new', inStock: true, images: ['https://images.unsplash.com/photo-1748390101138-79cdaf434020'] },
    { name: 'CBD Therapeutic Lotion', category: 'lotions', price: 1450, originalPrice: 1799, description: 'Infused with 500mg CBD for deep pain relief and inflammation reduction. Non-greasy formula.', rating: 5.0, reviews: 156, badge: 'bestseller', inStock: true, images: ['https://media.istockphoto.com/id/1166491135/photo/cannabis.jpg'] },
    { name: 'Arnica Muscle Relief Cream', category: 'lotions', price: 890, originalPrice: 1099, description: 'Natural arnica cream for muscle soreness, bruises, and joint pain. Fast-absorbing formula.', rating: 4.8, reviews: 89, badge: null, inStock: true, images: ['https://plus.unsplash.com/premium_photo-1755622087428-7a8dceced5e4'] },
    { name: 'Organic Shea Butter', category: 'lotions', price: 650, originalPrice: 799, description: 'Pure, unrefined shea butter for deep moisturizing and skin healing. Perfect for post-therapy care.', rating: 4.9, reviews: 112, badge: null, inStock: true, images: ['https://images.pexels.com/photos/6620703/pexels-photo-6620703.jpeg'] },
    { name: 'Deep Tissue Percussion Massager', category: 'massage-tools', price: 4999, originalPrice: 6999, description: 'Professional-grade percussion massager with 4 speed settings and 6 interchangeable heads for deep muscle relief.', rating: 5.0, reviews: 234, badge: 'bestseller', inStock: true, images: ['https://media.istockphoto.com/id/2183405800/photo/woman-using-a-handheld-massage-tool-on-her-shoulder.webp'] },
    { name: 'Professional Cupping Set', category: 'massage-tools', price: 2499, originalPrice: 3499, description: 'Complete cupping therapy set with 12 silicone cups of various sizes, pump, and carrying case.', rating: 4.7, reviews: 67, badge: null, inStock: true, images: ['https://media.istockphoto.com/id/1288971816/photo/therapist-takes-vacuum-glass-jars.webp'] },
    { name: 'Basalt Hot Stone Kit', category: 'massage-tools', price: 3299, originalPrice: 4499, description: 'Set of 8 premium basalt stones for hot stone therapy, including heating unit and carrying case.', rating: 4.6, reviews: 23, badge: 'new', inStock: true, images: ['https://media.istockphoto.com/id/1305277971/photo/wooden-case-with-spa-stones.webp'] },
    { name: 'Ultrasonic Aromatherapy Diffuser', category: 'accessories', price: 1899, originalPrice: 2499, description: '500ml cool mist diffuser with 7 color LED lights and automatic shut-off. Perfect for essential oils.', rating: 4.8, reviews: 178, badge: null, inStock: true, images: ['https://media.istockphoto.com/id/2153441186/photo/an-electric-air-freshener-and-a-bottle-of-aromatic-oil-are-on-the-table.webp'] },
    { name: 'Portable Massage Table', category: 'accessories', price: 8999, originalPrice: 12999, description: 'Professional portable massage table with face cradle, carrying case, and 300kg weight capacity.', rating: 5.0, reviews: 45, badge: null, inStock: true, images: ['https://plus.unsplash.com/premium_photo-1670869816806-5737ece768d8'] },
    { name: 'Therapy Bolster Set', category: 'accessories', price: 1299, originalPrice: 1599, description: 'Set of 2 organic cotton bolsters for positioning and support during massage and therapy sessions.', rating: 4.9, reviews: 89, badge: 'bestseller', inStock: true, images: ['https://media.istockphoto.com/id/1424070001/photo/massage-table-with-towels-head-pillow-in-the-massage-room.webp'] }
];

// Seed products into database
export const seedProducts = async (req, res) => {
    try {
        await Product.deleteMany();
        await Product.insertMany(productsData);
        res.status(200).json({ 
            success: true,
            message: `${productsData.length} products seeded successfully` 
        });
    } catch (error) {
        res.status(500).json({ 
            success: false,
            message: error.message 
        });
    }
};

// Get all products
export const getProducts = async (req, res) => {
    try {
        const { category } = req.query;
        const query = category && category !== 'all' ? { category } : {};
        const products = await Product.find(query);
        res.status(200).json({
            success: true,
            count: products.length,
            products
        });
    } catch (error) {
        res.status(500).json({ 
            success: false,
            message: error.message 
        });
    }
};

// Get single product by ID
export const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ 
                success: false,
                message: 'Product not found' 
            });
        }
        res.status(200).json({
            success: true,
            product
        });
    } catch (error) {
        res.status(500).json({ 
            success: false,
            message: error.message 
        });
    }
};