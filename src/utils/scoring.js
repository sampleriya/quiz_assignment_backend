export const calculateScore = (questions, userAnswers) => {
    let score = 0;
    const results = [];

    // Create a map for quick lookup of questions by ID
    const questionMap = new Map(questions.map(q => [q._id.toString(), q]));

    userAnswers.forEach(answer => {
        const question = questionMap.get(answer.questionId);

        if (question) {
            const isCorrect = question.correctAnswer === answer.selectedOption;
            if (isCorrect) {
                score++;
            }

            results.push({
                question: question.questionText,
                selected: answer.selectedOption,
                correct: question.correctAnswer,
                status: isCorrect ? 'correct' : 'wrong',
                explanation: question.explanation
            });
        }
    });

    return {
        score,
        total: questions.length,
        result: results
    };
};
