// backend/seed.js
require('dotenv').config();
const mongoose = require('mongoose');

// Import your schemas
const Project = require('./models/Project');
const Thought = require('./models/Thought');
const FeedItem = require('./models/Feed');

// 1. Project Data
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

// 2. Thoughts (Blog) Data
const seedThoughts = [{
        icon: "🧠",
        title: "Breaking Down Graph Algorithms",
        category: "Engineering",
        readTime: "8 min read"
    },
    {
        icon: "⚡",
        title: "Optimizing React Re-renders in Complex UIs",
        category: "Engineering",
        readTime: "6 min read"
    },
    {
        icon: "📈",
        title: "Productize Your Design Skills",
        category: "Business",
        readTime: "5 min read"
    },
    {
        icon: "🔗",
        title: "Designing for Shareability",
        category: "Design",
        readTime: "4 min read"
    }
];

// 3. Feed (Timeline) Data
const seedFeedItems = [{
        type: "video",
        title: "Mastering Graph Algorithms in JS",
        description: "Just dropped a new video breaking down Dijkstra's algorithm and how to implement it cleanly in JavaScript. Essential for your next DSA interview!",
        linkText: "Watch on YouTube →",
        linkUrl: "https://youtube.com",
        tag: "YouTube",
    },
    {
        type: "update",
        title: "Liquid UI is officially live 🚀",
        description: "After weeks of tweaking the sentiment analysis API, the dynamic frontend is finally behaving. Really proud of how the UI shifts based on the text inputs.",
        linkText: "Check the Repo →",
        linkUrl: "https://github.com",
        tag: "Project Update",
    },
    {
        type: "thought",
        title: "Why React Server Components are game-changing",
        description: "Been reading up on RSCs lately. The ability to keep heavy dependencies on the server while still shipping interactive UI is going to completely shift how we build full-stack apps.",
        linkText: null,
        linkUrl: null,
        tag: "Insight",
    }
];

// The Seeding Function
const seedDB = async() => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB... 🚀');

        // --- CLEAR EXISTING DATA ---
        // This prevents duplicates if you run the script multiple times
        await Project.deleteMany({});
        await Thought.deleteMany({});
        await FeedItem.deleteMany({});
        console.log('Cleared existing database records...');

        // --- INSERT NEW DATA ---
        await Project.insertMany(seedProjects);
        console.log('✅ Projects seeded successfully!');

        await Thought.insertMany(seedThoughts);
        console.log('✅ Thoughts seeded successfully!');

        await FeedItem.insertMany(seedFeedItems);
        console.log('✅ Feed activity seeded successfully!');

        console.log('🎉 Database seeding complete!');

    } catch (error) {
        console.error('❌ Error seeding database:', error);
    } finally {
        // Close the connection when done
        mongoose.connection.close();
        process.exit(0);
    }
};

// Execute the script
seedDB();