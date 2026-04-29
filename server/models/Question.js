const mongoose = require('mongoose');

const QuestionSchema = new mongoose.Schema({
    question: {
        type: String,
        required: true
    },
    options: {
        type: [String], // Array of strings
        required: true
    },
    correctAnswer: {
        type: Number, // Index of the correct option (0, 1, 2, or 3)
        required: true
    }
});

module.exports = mongoose.model('Question', QuestionSchema);