const express = require('express');
const router = express.Router();
const MarketplacePost = require('../models/MarketplacePost');
const User = require('../models/User');
const auth = require('../middleware/auth');

// @route   POST api/marketplace
// @desc    Create a post
// @access  Private
router.post('/', auth, async (req, res) => {
    const { title, description, wasteType, quantity, price, type } = req.body;

    try {
        const newPost = await MarketplacePost.create({
            userId: req.user.id,
            title,
            description,
            wasteType,
            quantity,
            price,
            type
        });

        res.json(newPost);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// @route   GET api/marketplace
// @desc    Get all posts
// @access  Public
router.get('/', async (req, res) => {
    try {
        const posts = await MarketplacePost.findAll({
            include: [{ model: User, attributes: ['username', 'municipality'] }],
            order: [['createdAt', 'DESC']]
        });
        res.json(posts);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

module.exports = router;
