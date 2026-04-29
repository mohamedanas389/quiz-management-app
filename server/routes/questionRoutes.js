const express = require('express');
const router = express.Router();
const Question = require('../models/Question');

// @route   GET api/questions
// @desc    Get all questions (or limit to 20)
// @access  Public
router.get('/', async(req, res) => {
    try {
        // Fetch questions from database, limit to 20
        const questions = await Question.find().limit(20);

        // Send them to the frontend as JSON
        res.json(questions);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;