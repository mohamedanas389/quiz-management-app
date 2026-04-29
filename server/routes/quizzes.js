const router = require('express').Router();
const Quiz = require('../models/Quiz');
const auth = require('../middleware/authMiddleware');

// Get all quizzes (Public)
router.get('/', async(req, res) => {
    try {
        const quizzes = await Quiz.find().populate('createdBy', 'username');
        res.json(quizzes);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// Create Quiz (Admin Only)
router.post('/', auth, async(req, res) => {
    try {
        const newQuiz = new Quiz({...req.body, createdBy: req.user.id });
        const quiz = await newQuiz.save();
        res.json(quiz);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// Delete Quiz (Admin Only)
router.delete('/:id', auth, async(req, res) => {
    try {
        await Quiz.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Quiz deleted' });
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// GET SINGLE QUIZ BY ID
// This is required for the "Loading Quiz..." page to work
router.get('/:id', async(req, res) => {
    try {
        const quiz = await Quiz.findById(req.params.id);
        if (!quiz) {
            return res.status(404).json({ msg: 'Quiz not found' });
        }
        res.json(quiz);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});


module.exports = router;