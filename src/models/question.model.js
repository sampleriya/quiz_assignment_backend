import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema({
    questionText: {
        type: String,
        required: [true, 'Question text is required'],
    },
    options: {
        type: [String],
        required: [true, 'Options are required'],
        validate: {
            validator: function (v) {
                return v.length === 4;
            },
            message: 'There must be exactly 4 options',
        },
    },
    correctAnswer: {
        type: String,
        required: [true, 'Correct answer is required'],
    },
    explanation: {
        type: String,
        required: [true, 'Explanation is required'],
    },
}, {
    timestamps: true,
});

const Question = mongoose.model('Question', questionSchema);

export default Question;
