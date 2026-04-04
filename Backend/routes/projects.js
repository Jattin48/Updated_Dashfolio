// backend/routes/projects.js
const express = require('express');
const router = express.Router();
const Project = require('../models/Project');

// GET: /api/projects
// Purpose: Fetch all projects to display on the frontend
router.get('/', async(req, res) => {
    try {
        // .sort({ createdAt: -1 }) fetches the newest projects first
        const projects = await Project.find().sort({ createdAt: -1 });
        res.status(200).json(projects);
    } catch (error) {
        console.error("Error fetching projects:", error);
        res.status(500).json({ message: 'Server Error' });
    }
});

// POST: /api/projects
// Purpose: Add a new project to your database (You can use Postman to do this for now)
router.post('/', async(req, res) => {
    try {
        const { title, description, techStack, imgUrl, demoLink, githubLink } = req.body;

        const newProject = new Project({
            title,
            description,
            techStack,
            imgUrl,
            demoLink,
            githubLink
        });

        const savedProject = await newProject.save();
        res.status(201).json(savedProject);
    } catch (error) {
        console.error("Error adding project:", error);
        res.status(500).json({ message: 'Server Error' });
    }
});

module.exports = router;