// backend/server.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// --- Middleware ---
app.use(cors());
app.use(express.json());

// --- Routes ---
const contactRoute = require('./routes/contact');
const projectsRoute = require('./routes/projects');
const thoughtsRoute = require('./routes/thoughts');
const feedRoute = require('./routes/feed'); // Added Feed route

// Tell Express to use these routes
app.use('/api/contact', contactRoute);
app.use('/api/projects', projectsRoute);
app.use('/api/thoughts', thoughtsRoute);
app.use('/api/feed', feedRoute); // Added Feed endpoint

// --- Database Connection ---
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Connected to MongoDB successfully 🚀'))
    .catch((err) => console.error('MongoDB connection error:', err));

// --- Basic Test Route ---
app.get('/', (req, res) => {
    res.send('Portfolio API is fully operational!');
});

// --- Start the Server ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});