import Question from '../models/question.model.js';
import { calculateScore } from '../utils/scoring.js';

// @desc    Get all questions
// @route   GET /api/questions
// @access  Public
export const getQuestions = async (req, res, next) => {
    try {
        const questions = await Question.find().select('-createdAt -updatedAt -__v');
        res.status(200).json({
            success: true,
            data: questions,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Submit quiz answers
// @route   POST /api/submit
// @access  Public
export const submitQuiz = async (req, res, next) => {
    try {
        const { answers } = req.body;

        if (!answers || !Array.isArray(answers)) {
            const error = new Error('Invalid submission format');
            error.statusCode = 400;
            throw error;
        }

        const questions = await Question.find();

        // Validate if all questions are answered (optional based on requirements, but good practice)
        // For now, we will process what is sent.

        const result = calculateScore(questions, answers);

        res.status(200).json(result);
    } catch (error) {
        next(error);
    }
};

// @desc    Add new question
// @route   POST /api/questions
// @access  Public
export const createQuestion = async (req, res, next) => {
    try {

        const { questionText, options, correctAnswer, explanation } = req.body;

        console.log(questionText);
        if (!questionText || !options || !correctAnswer || !explanation) {
            const error = new Error('Please provide all fields');
            error.statusCode = 400;
            throw error;
        }

        if (options.length !== 4) {
            const error = new Error('There must be exactly 4 options');
            error.statusCode = 400;
            throw error;
        }

        if (!options.includes(correctAnswer)) {
            const error = new Error('Correct answer must be one of the options');
            error.statusCode = 400;
            throw error;
        }

        const question = await Question.create({
            questionText,
            options,
            correctAnswer,
            explanation,
        });

        res.status(201).json({
            success: true,
            data: question,
        });
        
    } catch (error) {
        next(error);
    }
};
