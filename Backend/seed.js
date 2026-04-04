// backend/seed.js
require('dotenv').config();
const mongoose = require('mongoose');
const Project = require('./models/Project');

// Your initial project data
const seedProjects = [{
        title: "UNIVERSE",
        description: "A comprehensive full-stack college selection platform designed to help students navigate their educational options.",
        techStack: ["MongoDB", "Express", "React", "Node.js"],
        imgUrl: "https://via.placeholder.com/600x320?text=UNIVERSE+Project",
        demoLink: "https://universe-demo.com",
        githubLink: "https://github.com/yourusername/universe",
    },
    {
        title: "Liquid UI",
        description: "An innovative web application where the frontend user interface dynamically adapts and changes based on the sentiment of the user's text input.",
        techStack: ["MERN Stack", "Sentiment Analysis API"],
        imgUrl: "https://via.placeholder.com/600x320?text=Liquid+UI",
        demoLink: "https://liquidui-demo.com",
        githubLink: "https://github.com/yourusername/liquidui",
    },
    {
        title: "Personal Dashboard UI",
        description: "A sleek, framer-inspired personal portfolio and dashboard built to showcase projects, digital products, and thoughts.",
        techStack: ["MERN Stack", "React Router", "CSS"],
        imgUrl: "https://via.placeholder.com/600x320?text=Portfolio+Dashboard",
        demoLink: "#",
        githubLink: "https://github.com/yourusername/portfolio",
    }
];

const seedDB = async() => {
    try {
        // 1. Connect to MongoDB
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB...');

        // 2. Clear out any existing projects so we don't get duplicates
        await Project.deleteMany({});
        console.log('Cleared existing projects...');

        // 3. Insert the new seed data
        await Project.insertMany(seedProjects);
        console.log('Successfully seeded database with initial projects!');

    } catch (error) {
        console.error('Error seeding database:', error);
    } finally {
        // 4. Close the connection
        mongoose.connection.close();
    }
};

// Run the function
seedDB();