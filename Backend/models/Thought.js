// backend/models/Thought.js
const mongoose = require('mongoose');

const thoughtSchema = new mongoose.Schema({
    icon: {
        type: String,
        default: "💡", // A default icon if you don't provide one
    },
    title: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        required: true,
    },
    readTime: {
        type: String,
        required: true, // e.g., "5 min read"
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Thought', thoughtSchema);