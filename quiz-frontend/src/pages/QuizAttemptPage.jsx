// src/pages/QuizAttemptPage.jsx
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import Navbar from '../components/Navbar';
import { submitQuiz } from '../services/quizService';

const QuizAttemptPage = () => {
  const { state }    = useLocation();
  const navigate     = useNavigate();
  const quiz         = state?.quiz;

  const [current,     setCurrent]     = useState(0);
  const [answers,     setAnswers]     = useState({});   // { question: selectedAnswer }
  const [submitting,  setSubmitting]  = useState(false);

  if (!quiz) {
    navigate('/generate');
    return null;
  }

  const question   = quiz.questions[current];
  const totalQ     = quiz.questions.length;
  const answered   = Object.keys(answers).length;
  const progress   = ((current + 1) / totalQ) * 100;

  const selectAnswer = (option) => {
    setAnswers({ ...answers, [question.question]: option });
  };

  const handleNext = () => {
    if (!answers[question.question]) {
      toast.error('Please select an answer');
      return;
    }
    setCurrent((prev) => prev + 1);
  };

  const handleSubmit = async () => {
    if (answered < totalQ) {
      toast.error('Please answer all questions before submitting');
      return;
    }
    setSubmitting(true);
    try {
      const payload = {
        quizId: quiz.id,
        answers: quiz.questions.map((q) => ({
          question:       q.question,
          selectedAnswer: answers[q.question] || '',
        })),
      };
      const { data } = await submitQuiz(payload);
      toast.success('Quiz submitted!');
      navigate('/result', { state: { result: data } });
    } catch (err) {
      toast.error('Submission failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-10">

        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <div>
            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
              {quiz.category}
            </span>
            <span className="ml-2 bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm">
              {quiz.difficulty}
            </span>
          </div>
          <span className="text-gray-500 text-sm">
            {current + 1} / {totalQ}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 mb-6">
          <p className="text-sm text-gray-500 mb-3">Question {current + 1}</p>
          <h2 className="text-lg font-semibold text-gray-800 mb-6">
            {question.question}
          </h2>

          <div className="space-y-3">
            {question.options.map((option, idx) => {
              const isSelected = answers[question.question] === option;
              return (
                <button
                  key={idx}
                  onClick={() => selectAnswer(option)}
                  className={`w-full text-left px-5 py-3.5 border-2 rounded-xl 
                              transition font-medium ${
                                isSelected
                                  ? 'border-blue-600 bg-blue-50 text-blue-700'
                                  : 'border-gray-200 hover:border-gray-300 text-gray-700'
                              }`}
                >
                  <span className="mr-3 text-gray-400">
                    {String.fromCharCode(65 + idx)}.
                  </span>
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <button
            onClick={() => setCurrent((p) => Math.max(0, p - 1))}
            disabled={current === 0}
            className="px-6 py-2.5 border border-gray-300 rounded-lg text-gray-600 
                       hover:bg-gray-100 disabled:opacity-40 transition"
          >
            ← Previous
          </button>

          {current < totalQ - 1 ? (
            <button
              onClick={handleNext}
              className="px-6 py-2.5 bg-blue-600 text-white rounded-lg 
                         hover:bg-blue-700 transition font-medium"
            >
              Next →
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="px-8 py-2.5 bg-green-600 text-white rounded-lg 
                         hover:bg-green-700 transition font-semibold disabled:opacity-60"
            >
              {submitting ? 'Submitting...' : '✅ Submit Quiz'}
            </button>
          )}
        </div>

        {/* Answered count */}
        <p className="text-center text-sm text-gray-400 mt-4">
          {answered} of {totalQ} answered
        </p>
      </main>
    </div>
  );
};

export default QuizAttemptPage;