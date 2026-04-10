import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  image: { type: String },
  progress: [
    {
      subject: { type: String },
      scoreRound1: { type: Number, default: 0 },
      scoreRound2: { type: Number, default: 0 },
      historyRound1: [
        {
          question: String,
          userAnswer: String,
          correctAnswer: String,
          isCorrect: Boolean,
        }
      ],
      historyRound2: [
        {
          question: String,
          userAnswer: String,
          correctAnswer: String,
          isCorrect: Boolean,
        }
      ],
      completed: { type: Boolean, default: false }
    }
  ]
});

export const User = mongoose.models.User || mongoose.model('User', UserSchema);
