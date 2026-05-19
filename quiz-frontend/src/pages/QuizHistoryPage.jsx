// src/pages/QuizHistoryPage.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import LoadingSpinner from '../components/LoadingSpinner';
import { getHistory } from '../services/quizService';

const QuizHistoryPage = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getHistory()
      .then(({ data }) => setHistory(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const gradeColor = (pct) =>
    pct >= 80 ? 'text-green-600 bg-green-100' :
    pct >= 60 ? 'text-blue-600 bg-blue-100' :
    pct >= 40 ? 'text-yellow-600 bg-yellow-100' :
                'text-red-600 bg-red-100';

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 py-10">

        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Quiz History</h1>
            <p className="text-gray-500">All your previous quiz attempts</p>
          </div>
          <Link
            to="/generate"
            className="bg-blue-600 text-white px-5 py-2.5 rounded-lg 
                       font-semibold hover:bg-blue-700 transition"
          >
            + New Quiz
          </Link>
        </div>

        {loading && <LoadingSpinner />}

        {!loading && history.length === 0 && (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">📭</div>
            <p className="text-gray-500 text-lg">No quizzes attempted yet</p>
            <Link
              to="/generate"
              className="mt-4 inline-block bg-blue-600 text-white px-6 py-2.5 
                         rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Take Your First Quiz
            </Link>
          </div>
        )}

        <div className="space-y-4">
          {history.map((attempt) => {
            const date = new Date(attempt.attemptedAt);
            return (
              <div
                key={attempt.id}
                className="bg-white rounded-xl border border-gray-200 p-6 
                           shadow-sm flex justify-between items-center"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-gray-800">
                      {attempt.category}
                    </span>
                    <span className="text-xs bg-gray-100 text-gray-500 
                                     px-2 py-0.5 rounded-full">
                      {attempt.difficulty}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500">
                    {attempt.score} / {attempt.totalQuestions} correct •{' '}
                    {date.toLocaleDateString('en-US', {
                      day: 'numeric', month: 'short', year: 'numeric',
                    })}
                  </p>
                </div>
                <div className={`ml-4 px-4 py-2 rounded-full font-bold text-sm 
                                ${gradeColor(attempt.percentage)}`}>
                  {attempt.percentage}%
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
};

export default QuizHistoryPage;