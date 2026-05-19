// src/components/Navbar.jsx
import { Link, useNavigate } from 'react-router-dom';
import { logout, getUser } from '../services/authService';
import toast from 'react-hot-toast';

const Navbar = () => {
  const navigate  = useNavigate();
  const user      = getUser();

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center shadow-lg">
      <Link to="/dashboard" className="text-2xl font-bold tracking-tight">
        🧠 QuizAI
      </Link>
      <div className="flex items-center gap-6">
        <Link to="/dashboard" className="hover:text-blue-200 transition">Dashboard</Link>
        <Link to="/generate"  className="hover:text-blue-200 transition">New Quiz</Link>
        <Link to="/history"   className="hover:text-blue-200 transition">History</Link>
        <div className="flex items-center gap-3">
          <span className="text-blue-200 text-sm">Hi, {user.username}</span>
          <button
            onClick={handleLogout}
            className="bg-white text-blue-600 px-4 py-1.5 rounded-full text-sm 
                       font-semibold hover:bg-blue-50 transition"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;