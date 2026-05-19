// src/pages/DashboardPage.jsx
import { Link } from 'react-router-dom';
import { getUser } from '../services/authService';
import Navbar from '../components/Navbar';

const CATEGORIES = [
  { name: 'Java',                        icon: '☕', color: 'bg-orange-100 text-orange-700 border-orange-200' },
  { name: 'Python',                      icon: '🐍', color: 'bg-green-100  text-green-700  border-green-200'  },
  { name: 'Web Development',             icon: '🌐', color: 'bg-blue-100   text-blue-700   border-blue-200'   },
  { name: 'Data Structures & Algorithms',icon: '🧮', color: 'bg-purple-100 text-purple-700 border-purple-200' },
  { name: 'SQL / Database',             icon: '🗄️', color: 'bg-gray-100   text-gray-700   border-gray-200'   },
];

const DashboardPage = () => {
  const user = getUser();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 py-10">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl 
                        text-white p-8 mb-10 shadow-lg">
          <h1 className="text-3xl font-bold mb-1">
            Welcome back, {user.username}! 👋
          </h1>
          <p className="text-blue-200">
            Ready to test your knowledge? Pick a category and start a quiz.
          </p>
          <Link
            to="/generate"
            className="mt-4 inline-block bg-white text-blue-600 px-6 py-2.5 
                       rounded-full font-semibold hover:bg-blue-50 transition"
          >
            🚀 Generate New Quiz
          </Link>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {[
            { label: 'Quizzes Available',   value: '5 Categories', icon: '📚' },
            { label: 'Difficulty Levels',   value: '3 Levels',     icon: '🎯' },
            { label: 'Questions per Quiz',  value: '5 – 20',       icon: '❓' },
          ].map((stat) => (
            <div key={stat.label}
                 className="bg-white rounded-xl border border-gray-200 p-6 
                            flex items-center gap-4 shadow-sm">
              <div className="text-3xl">{stat.icon}</div>
              <div>
                <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                <p className="text-gray-500 text-sm">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Categories */}
        <h2 className="text-xl font-bold text-gray-800 mb-4">Choose a Category</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              to={`/generate?category=${encodeURIComponent(cat.name)}`}
              className={`border-2 rounded-xl p-6 flex items-center gap-4 
                          hover:shadow-md transition ${cat.color}`}
            >
              <span className="text-3xl">{cat.icon}</span>
              <span className="font-semibold">{cat.name}</span>
            </Link>
          ))}
          <Link
            to="/history"
            className="border-2 border-dashed border-gray-300 rounded-xl p-6 
                       flex items-center gap-4 hover:shadow-md transition 
                       text-gray-500 hover:text-gray-700"
          >
            <span className="text-3xl">📋</span>
            <span className="font-semibold">View History</span>
          </Link>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;