// backend/routes/contact.js
const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');

// POST: /api/contact
// Purpose: Receive form data and save it to MongoDB
router.post('/', async(req, res) => {
    try {
        const { name, email, message } = req.body;

        // Create a new document using our schema
        const newContact = new Contact({
            name,
            email,
            message,
        });

        // Save it to the database
        const savedContact = await newContact.save();

        res.status(201).json({ success: true, data: savedContact });
    } catch (error) {
        console.error("Error saving contact message:", error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
});

module.exports = router;