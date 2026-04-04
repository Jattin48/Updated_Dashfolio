// backend/routes/thoughts.js
const express = require('express');
const router = express.Router();
const Thought = require('../models/Thought');

// GET: /api/thoughts
// Purpose: Fetch all blog posts, newest first
router.get('/', async(req, res) => {
    try {
        const thoughts = await Thought.find().sort({ createdAt: -1 });
        res.status(200).json(thoughts);
    } catch (error) {
        console.error("Error fetching thoughts:", error);
        res.status(500).json({ message: 'Server Error' });
    }
});

// POST: /api/thoughts
// Purpose: Add a new thought/article to your database
router.post('/', async(req, res) => {
    try {
        const { icon, title, category, readTime } = req.body;

        const newThought = new Thought({
            icon,
            title,
            category,
            readTime
        });

        const savedThought = await newThought.save();
        res.status(201).json(savedThought);
    } catch (error) {
        console.error("Error adding thought:", error);
        res.status(500).json({ message: 'Server Error' });
    }
});

module.exports = router;