// backend/models/Feed.js
const mongoose = require('mongoose');

const feedSchema = new mongoose.Schema({
    type: {
        type: String, // e.g., "video", "update", "thought"
        required: true,
    },
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    linkText: {
        type: String, // e.g., "Watch on YouTube →"
        default: null,
    },
    linkUrl: {
        type: String, // e.g., "https://youtube.com/..."
        default: null,
    },
    tag: {
        type: String, // e.g., "YouTube", "Project Update"
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    }
});

module.exports = mongoose.model('Feed', feedSchema);