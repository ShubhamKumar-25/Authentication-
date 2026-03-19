const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const auth = require('../middleware/authMiddleware'); // Hamara JWT Guard

// 1. Create Task (Protected)
router.post('/', auth, async (req, res) => {
    try {
        const { title, description } = req.body;
        const newTask = await Task.create({
            title,
            description,
            UserId: req.user // Ye ID authMiddleware se aa rahi hai
        });
        res.json(newTask);
    } catch (err) {
        res.status(500).send("Server Error");
    }
});

// 2. Get ONLY Current User's Tasks (Authorization)
router.get('/', auth, async (req, res) => {
    try {
        const tasks = await Task.findAll({ where: { UserId: req.user } });
        res.json(tasks);
    } catch (err) {
        res.status(500).send("Server Error");
    }
});

module.exports = router;