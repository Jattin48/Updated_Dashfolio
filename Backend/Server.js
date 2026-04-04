// backend/server.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// --- Middleware ---
// cors() allows your React frontend to communicate with this server
app.use(cors());
// express.json() allows the server to read JSON data from incoming requests
app.use(express.json());

// --- Import Routes ---
const contactRoute = require('./routes/contact');
const projectsRoute = require('./routes/projects');
const thoughtsRoute = require('./routes/thoughts');
const feedRoute = require('./routes/feed');
const adminRoute = require('./routes/admin'); // Your secure login route

// --- Configure Routes ---
app.use('/api/contact', contactRoute);
app.use('/api/projects', projectsRoute);
app.use('/api/thoughts', thoughtsRoute);
app.use('/api/feed', feedRoute);
app.use('/api/admin', adminRoute);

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