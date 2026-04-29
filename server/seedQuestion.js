require('dotenv').config();
const mongoose = require('mongoose');
const Question = require('./models/Question');

// Sample Quiz Data (20 Questions)
const questions = [{
        question: "What is the capital of France?",
        options: ["Berlin", "Madrid", "Paris", "Rome"],
        correctAnswer: 2
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Mars", "Jupiter", "Saturn"],
        correctAnswer: 1
    },
    {
        question: "What is the largest ocean on Earth?",
        options: ["Atlantic", "Indian", "Arctic", "Pacific"],
        correctAnswer: 3
    },
    {
        question: "Who wrote 'Romeo and Juliet'?",
        options: ["Charles Dickens", "William Shakespeare", "Mark Twain", "J.K. Rowling"],
        correctAnswer: 1
    },
    {
        question: "What is the chemical symbol for Gold?",
        options: ["Go", "Gd", "Au", "Ag"],
        correctAnswer: 2
    },
    {
        question: "How many continents are there on Earth?",
        options: ["5", "6", "7", "8"],
        correctAnswer: 2
    },
    {
        question: "Which animal is known as the 'King of the Jungle'?",
        options: ["Tiger", "Elephant", "Lion", "Leopard"],
        correctAnswer: 2
    },
    {
        question: "What is the freezing point of water?",
        options: ["0°C", "100°C", "-10°C", "32°C"],
        correctAnswer: 0
    },
    {
        question: "Which country gifted the Statue of Liberty to the USA?",
        options: ["UK", "France", "Germany", "Spain"],
        correctAnswer: 1
    },
    {
        question: "What is the largest mammal in the world?",
        options: ["Elephant", "Blue Whale", "Giraffe", "Shark"],
        correctAnswer: 1
    },
    {
        question: "In which year did World War II end?",
        options: ["1942", "1945", "1950", "1939"],
        correctAnswer: 1
    },
    {
        question: "What is the main component of Earth's atmosphere?",
        options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
        correctAnswer: 2
    },
    {
        question: "Who painted the Mona Lisa?",
        options: ["Vincent Van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
        correctAnswer: 2
    },
    {
        question: "What is the square root of 64?",
        options: ["6", "7", "8", "9"],
        correctAnswer: 2
    },
    {
        question: "Which planet is closest to the Sun?",
        options: ["Venus", "Mercury", "Earth", "Mars"],
        correctAnswer: 1
    },
    {
        question: "What is the hardest natural substance on Earth?",
        options: ["Gold", "Iron", "Diamond", "Platinum"],
        correctAnswer: 2
    },
    {
        question: "Which language is most spoken worldwide?",
        options: ["English", "Spanish", "Mandarin Chinese", "Hindi"],
        correctAnswer: 2
    },
    {
        question: "What is the capital of Japan?",
        options: ["Seoul", "Beijing", "Bangkok", "Tokyo"],
        correctAnswer: 3
    },
    {
        question: "How many bones are in the adult human body?",
        options: ["186", "206", "226", "256"],
        correctAnswer: 1
    },
    {
        question: "Which gas do plants absorb from the atmosphere?",
        options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
        correctAnswer: 2
    }
];

// Function to connect and insert data
const seedDB = async() => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected for Seeding');

        // Delete existing questions to avoid duplicates
        await Question.deleteMany({});
        console.log('Existing questions deleted');

        // Insert new questions
        await Question.insertMany(questions);
        console.log('20 Questions have been added successfully!');

        mongoose.connection.close();
        console.log('Database connection closed');
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedDB();