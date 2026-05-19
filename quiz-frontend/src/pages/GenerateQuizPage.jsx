// src/pages/GenerateQuizPage.jsx
import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import Navbar from '../components/Navbar';
import LoadingSpinner from '../components/LoadingSpinner';
import { generateQuiz } from '../services/quizService';

const CATEGORIES   = ['Java', 'Python', 'Web Development',
                       'Data Structures & Algorithms', 'SQL / Database'];
const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];
const QUESTIONS    = [5, 10, 15, 20];

const GenerateQuizPage = () => {
  const navigate          = useNavigate();
  const [searchParams]    = useSearchParams();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    category:          searchParams.get('category') || '',
    difficulty:        '',
    numberOfQuestions: 10,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.category || !form.difficulty) {
      toast.error('Please select category and difficulty');
      return;
    }
    setLoading(true);
    try {
      const { data } = await generateQuiz(form);
      toast.success('Quiz generated!');
      navigate(`/quiz/${data.id}`, { state: { quiz: data } });
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to generate quiz');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <LoadingSpinner message="🤖 Gemini AI is generating your quiz..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-10">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Generate AI Quiz</h1>
          <p className="text-gray-500 mb-8">
            Customize your quiz and let Gemini AI generate fresh questions instantly.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Category */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Category
              </label>
              <div className="grid grid-cols-2 gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setForm({ ...form, category: cat })}
                    className={`p-3 border-2 rounded-lg text-sm font-medium text-left 
                                transition ${
                                  form.category === cat
                                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                                    : 'border-gray-200 hover:border-gray-300'
                                }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Difficulty */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Difficulty
              </label>
              <div className="flex gap-3">
                {DIFFICULTIES.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setForm({ ...form, difficulty: d })}
                    className={`flex-1 py-2.5 border-2 rounded-lg font-medium transition ${
                      form.difficulty === d
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {d === 'Easy' ? '🟢' : d === 'Medium' ? '🟡' : '🔴'} {d}
                  </button>
                ))}
              </div>
            </div>

            {/* Number of Questions */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Number of Questions
              </label>
              <div className="flex gap-3">
                {QUESTIONS.map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setForm({ ...form, numberOfQuestions: n })}
                    className={`flex-1 py-2.5 border-2 rounded-lg font-medium transition ${
                      form.numberOfQuestions === n
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            {/* Summary */}
            {form.category && form.difficulty && (
              <div className="bg-blue-50 rounded-lg p-4 text-sm text-blue-700">
                <strong>Quiz:</strong> {form.numberOfQuestions} questions on{' '}
                <strong>{form.category}</strong> at{' '}
                <strong>{form.difficulty}</strong> difficulty
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold 
                         hover:bg-blue-700 transition text-lg"
            >
              🚀 Generate Quiz
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default GenerateQuizPage;