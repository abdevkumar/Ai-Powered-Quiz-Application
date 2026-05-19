// src/pages/QuizResultPage.jsx
import { useLocation, Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const QuizResultPage = () => {
  const { state }  = useLocation();
  const navigate   = useNavigate();
  const result     = state?.result;

  if (!result) {
    navigate('/dashboard');
    return null;
  }

  const gradeColor = {
    'A+': 'text-green-600',  A: 'text-green-500',
     B:   'text-blue-600',   C: 'text-yellow-500',
     D:   'text-orange-500', F: 'text-red-600',
  }[result.grade] || 'text-gray-600';

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 py-10">

        {/* Score Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 
                        text-center mb-8">
          <div className="text-5xl mb-3">
            {result.percentage >= 70 ? '🎉' : result.percentage >= 50 ? '👍' : '📚'}
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-1">Quiz Complete!</h1>
          <p className="text-gray-500 mb-6">
            {result.category} • {result.difficulty}
          </p>

          <div className={`text-7xl font-bold mb-2 ${gradeColor}`}>
            {result.grade}
          </div>
          <p className="text-4xl font-bold text-gray-800">
            {result.score} / {result.totalQuestions}
          </p>
          <p className="text-gray-500 mt-1 text-lg">{result.percentage}% correct</p>

          {/* Progress ring substitute (simple bar) */}
          <div className="mt-6 w-full bg-gray-200 rounded-full h-3">
            <div
              className={`h-3 rounded-full transition-all ${
                result.percentage >= 70 ? 'bg-green-500' :
                result.percentage >= 50 ? 'bg-yellow-500' : 'bg-red-400'
              }`}
              style={{ width: `${result.percentage}%` }}
            />
          </div>

          <div className="flex gap-4 justify-center mt-8 flex-wrap">
            <Link
              to="/generate"
              className="bg-blue-600 text-white px-6 py-2.5 rounded-lg 
                         font-semibold hover:bg-blue-700 transition"
            >
              🚀 New Quiz
            </Link>
            <Link
              to="/history"
              className="border border-gray-300 text-gray-700 px-6 py-2.5 rounded-lg 
                         font-semibold hover:bg-gray-50 transition"
            >
              📋 History
            </Link>
          </div>
        </div>

        {/* Answer Review */}
        <h2 className="text-xl font-bold text-gray-800 mb-4">Answer Review</h2>
        <div className="space-y-4">
          {result.answerDetails.map((ans, idx) => (
            <div
              key={idx}
              className={`bg-white rounded-xl border-l-4 p-5 shadow-sm ${
                ans.isCorrect ? 'border-green-500' : 'border-red-400'
              }`}
            >
              <p className="font-medium text-gray-800 mb-3">
                <span className="text-gray-400 mr-2">Q{idx + 1}.</span>
                {ans.question}
              </p>
              <div className="space-y-1 text-sm">
                <p className={ans.isCorrect ? 'text-green-600 font-medium' : 'text-red-500'}>
                  {ans.isCorrect ? '✅' : '❌'} Your answer: {ans.selectedAnswer || 'Not answered'}
                </p>
                {!ans.isCorrect && (
                  <p className="text-green-600 font-medium">
                    ✅ Correct: {ans.correctAnswer}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default QuizResultPage;