require('dotenv').config();
const express = require('express');
const connectDB = require('./db');

// 1. Import all your routes
const questionRoutes = require('./routes/questionRoutes');
const authRoutes = require('./routes/auth'); // Assuming this is your auth file
const quizRoutes = require('./routes/quizzes'); // Assuming this is your quizzes file

const app = express();

// Connect to Database
connectDB();

// Init Middleware (to parse JSON bodies)
app.use(express.json());

// 2. Define Routes (This connects the URL to the file)
app.use('/api/questions', questionRoutes);
app.use('/api/auth', authRoutes); // This means /api/auth goes to auth.js
app.use('/api/quizzes', quizRoutes); // This means /api/quizzes goes to quizzes.js

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));