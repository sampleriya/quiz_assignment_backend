import express from 'express';
import { getQuestions, submitQuiz, createQuestion } from '../controllers/question.controller.js';

const router = express.Router();

router.get('/questions', getQuestions);
router.post('/submit', submitQuiz);
router.post('/questions', createQuestion);

export default router;
