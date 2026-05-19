// src/pages/LandingPage.jsx
import { Link } from 'react-router-dom';

const LandingPage = () => (
  <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800
                  flex flex-col items-center justify-center text-white px-4">
    <div className="text-center max-w-3xl">
      <div className="text-6xl mb-6">🧠</div>
      <h1 className="text-5xl font-bold mb-4">QuizAI</h1>
      <p className="text-xl text-blue-200 mb-2">
        Test your knowledge with AI-powered quizzes
      </p>
      <p className="text-blue-300 mb-10">
        Java • Python • Web Dev • DSA • SQL — at any difficulty, instantly.
      </p>
      <div className="flex gap-4 justify-center flex-wrap">
        <Link
          to="/register"
          className="bg-white text-blue-600 px-8 py-3 rounded-full font-bold 
                     text-lg hover:bg-blue-50 transition shadow-lg"
        >
          Get Started Free
        </Link>
        <Link
          to="/login"
          className="border-2 border-white text-white px-8 py-3 rounded-full 
                     font-bold text-lg hover:bg-white hover:text-blue-600 transition"
        >
          Login
        </Link>
      </div>
    </div>

    {/* Feature Cards */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 max-w-4xl w-full px-4">
      {[
        { icon: '⚡', title: 'AI-Generated',   desc: 'Fresh questions every time using Gemini AI' },
        { icon: '🎯', title: '5 Categories',    desc: 'Java, Python, Web Dev, DSA, SQL' },
        { icon: '📊', title: 'Track Progress',  desc: 'View your quiz history and scores' },
      ].map((f) => (
        <div key={f.title}
             className="bg-white/10 backdrop-blur rounded-2xl p-6 text-center">
          <div className="text-4xl mb-3">{f.icon}</div>
          <h3 className="font-bold text-lg mb-1">{f.title}</h3>
          <p className="text-blue-200 text-sm">{f.desc}</p>
        </div>
      ))}
    </div>
  </div>
);

export default LandingPage;