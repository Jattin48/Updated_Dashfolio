// backend/routes/feed.js
const express = require('express');
const router = express.Router();
const FeedItem = require('../models/Feed');

// GET: /api/feed
// Fetch all feed activity, sorted newest to oldest
router.get('/', async(req, res) => {
    try {
        const feed = await FeedItem.find().sort({ createdAt: -1 });
        res.status(200).json(feed);
    } catch (error) {
        console.error("Error fetching feed:", error);
        res.status(500).json({ message: 'Server Error' });
    }
});

// POST: /api/feed
// Add a new item to your timeline
router.post('/', async(req, res) => {
    try {
        const { type, title, description, linkText, linkUrl, tag } = req.body;

        const newItem = new FeedItem({
            type,
            title,
            description,
            linkText,
            linkUrl,
            tag
        });

        const savedItem = await newItem.save();
        res.status(201).json(savedItem);
    } catch (error) {
        console.error("Error adding feed item:", error);
        res.status(500).json({ message: 'Server Error' });
    }
});

module.exports = router;