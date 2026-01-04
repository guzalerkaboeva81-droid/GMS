
import React, { useState } from 'react';
import { Test, User, UserAnswer } from '../../../types';
import useData from '../../../hooks/useData';
import Card from '../../common/Card';

interface SolveTestProps {
  test: Test;
  user: User;
  onFinish: () => void;
}

const SolveTest: React.FC<SolveTestProps> = ({ test, user, onFinish }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<UserAnswer[]>([]);
  const { addResult } = useData();

  const currentQuestion = test.questions[currentQuestionIndex];

  const handleSelectOption = (optionId: string) => {
    const existingAnswerIndex = answers.findIndex(a => a.questionId === currentQuestion.id);
    const newAnswer: UserAnswer = { questionId: currentQuestion.id, selectedOptionId: optionId };

    if (existingAnswerIndex > -1) {
      const newAnswers = [...answers];
      newAnswers[existingAnswerIndex] = newAnswer;
      setAnswers(newAnswers);
    } else {
      setAnswers([...answers, newAnswer]);
    }
  };

  const handleSubmit = () => {
    let score = 0;
    for (const question of test.questions) {
      const userAnswer = answers.find(a => a.questionId === question.id);
      if (userAnswer && userAnswer.selectedOptionId === question.correctOptionId) {
        score++;
      }
    }

    addResult({
      testId: test.id,
      userId: user.id,
      score,
      totalQuestions: test.questions.length,
      dateTaken: new Date().toISOString(),
      answers,
    });

    onFinish();
  };

  const selectedOptionForCurrentQuestion = answers.find(a => a.questionId === currentQuestion.id)?.selectedOptionId;

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <div className="border-b border-gray-200 pb-4 mb-4">
            <h2 className="text-2xl font-bold text-gray-800">{test.title}</h2>
            <p className="text-gray-600 mt-1">{test.description}</p>
        </div>
        <div>
          <div className="flex justify-between items-baseline mb-4">
            <h3 className="text-lg font-semibold text-gray-700">{test.questions.length} savoldan {currentQuestionIndex + 1}-savol</h3>
            <p className="text-sm text-gray-500">{answers.length} ta javob berildi</p>
          </div>
          <p className="text-xl mb-6">{currentQuestion.questionText}</p>
          <div className="space-y-3">
            {currentQuestion.options.map(option => (
              <label
                key={option.id}
                className={`flex items-center p-4 border rounded-lg cursor-pointer transition-all ${
                  selectedOptionForCurrentQuestion === option.id
                    ? 'bg-indigo-100 border-indigo-500 ring-2 ring-indigo-500'
                    : 'bg-white border-gray-300 hover:bg-gray-50'
                }`}
              >
                <input
                  type="radio"
                  name={`question_${currentQuestion.id}`}
                  checked={selectedOptionForCurrentQuestion === option.id}
                  onChange={() => handleSelectOption(option.id)}
                  className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 sr-only"
                />
                <span className="ml-3 text-gray-800">{option.text}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="mt-8 flex justify-between items-center">
            <button 
                onClick={() => setCurrentQuestionIndex(i => i - 1)} 
                disabled={currentQuestionIndex === 0}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                Oldingi
            </button>
            {currentQuestionIndex < test.questions.length - 1 ? (
                <button 
                    onClick={() => setCurrentQuestionIndex(i => i + 1)}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                >
                    Keyingi
                </button>
            ) : (
                <button 
                    onClick={handleSubmit}
                    className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                >
                    Testni Yakunlash
                </button>
            )}
        </div>
      </Card>
    </div>
  );
};

export default SolveTest;
