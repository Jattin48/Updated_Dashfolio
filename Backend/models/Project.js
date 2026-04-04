// backend/models/Project.js
const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    techStack: {
        type: [String], // Array of strings (e.g., ["React", "Node.js"])
        required: true,
    },
    imgUrl: {
        type: String,
        required: true,
    },
    demoLink: {
        type: String,
    },
    githubLink: {
        type: String,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Project', projectSchema);