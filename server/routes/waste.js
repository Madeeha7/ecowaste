const express = require('express');
const router = express.Router();
const WasteLog = require('../models/WasteLog');
const auth = require('../middleware/auth');

// @route   POST api/waste
// @desc    Log waste
// @access  Private
router.post('/', auth, async (req, res) => {
    const { wasteType, weightInKg, disposalMethod } = req.body;

    try {
        const newLog = await WasteLog.create({
            userId: req.user.id,
            wasteType,
            weightInKg,
            disposalMethod,
            collectionDate: new Date()
        });

        res.json(newLog);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// @route   GET api/waste
// @desc    Get all waste logs for user
// @access  Private
router.get('/', auth, async (req, res) => {
    try {
        const logs = await WasteLog.findAll({ where: { userId: req.user.id }, order: [['createdAt', 'DESC']] });
        res.json(logs);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

module.exports = router;
