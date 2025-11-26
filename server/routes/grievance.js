const express = require('express');
const router = express.Router();
const Grievance = require('../models/Grievance');
const auth = require('../middleware/auth');

// @route   POST api/grievance
// @desc    Submit a grievance
// @access  Private
router.post('/', auth, async (req, res) => {
    const { title, description, category } = req.body;

    try {
        const newGrievance = await Grievance.create({
            userId: req.user.id,
            title,
            description,
            category
        });

        res.json(newGrievance);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// @route   GET api/grievance
// @desc    Get user's grievances
// @access  Private
router.get('/', auth, async (req, res) => {
    try {
        const grievances = await Grievance.findAll({ where: { userId: req.user.id }, order: [['createdAt', 'DESC']] });
        res.json(grievances);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

module.exports = router;
