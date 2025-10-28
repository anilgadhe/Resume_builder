import React, { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../app/features/authSlice';

const Navbar = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerRef = useRef(null);
  const [theme, setTheme] = useState('light');

  const logoutUser = () => {
    setDrawerOpen(false);
    setTimeout(() => {
      navigate('/');
      dispatch(logout());
    }, 300);
  };

  // ✅ Close drawer when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (drawerRef.current && !drawerRef.current.contains(event.target)) {
        setDrawerOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // ✅ Theme toggle
  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark');
  };


  
  return (
    <div className="shadow bg-white dark:bg-gray-900 relative z-50 transition-all">
      <nav className="flex items-center justify-between max-w-7xl mx-auto px-4 py-3.5 transition-all">
        {/* Logo */}
        <Link to="/">
          <img src="/logo.svg" alt="logo" className="h-11 w-auto" />
        </Link>

        {/* Center Welcome */}
        <h1 className="text-gray-700 dark:text-gray-200 text-lg font-semibold tracking-wide hidden sm:block">
          Welcome, <span className="text-indigo-600 dark:text-indigo-400">{user?.name || "User"}</span> 👋
        </h1>

        {/* Profile Section */}
        <div
          onClick={() => setDrawerOpen(true)}
          className="flex items-center gap-3 cursor-pointer group"
        >
          {/* Avatar */}
          <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold shadow-md group-hover:scale-105 transition-all duration-300">
            {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
          </div>

          {/* User info next to avatar */}
          <div className="hidden sm:flex flex-col leading-tight">
            <p className="text-gray-800 dark:text-gray-200 font-semibold text-sm group-hover:text-indigo-500 transition-colors">
              {user?.name || "User"}
            </p>
            <span className="text-xs text-gray-500 dark:text-gray-400 italic">
              AI Resume Builder
            </span>
          </div>
        </div>
      </nav>

      {/* Overlay */}
      {drawerOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm animate-fadeIn"></div>
      )}

      {/* Drawer */}
      <div
  ref={drawerRef}
  className={`fixed top-0 right-0 h-full w-80 bg-white/60 dark:bg-gray-800/70 backdrop-blur-2xl border-l border-gray-200/30 dark:border-gray-700/40 shadow-2xl transform transition-transform duration-300 ${
    drawerOpen ? 'translate-x-0 animate-slideInRight' : 'translate-x-full'
  }`}
>

        <div className="flex flex-col h-full p-6">
          {/* Header */}
          <div className="flex items-center gap-4 border-b border-gray-300/30 dark:border-gray-700/40 pb-4 mb-6">
            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold text-lg shadow-inner">
              {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
            </div>
            <div>
              <p className="font-semibold text-gray-800 dark:text-gray-200 text-base">
                {user?.name || "Unknown User"}
              </p>
              <p className="text-gray-500 dark:text-gray-400 text-xs truncate max-w-[160px]">
                {user?.email || "noemail@example.com"}
              </p>
            </div>
          </div>

          {/* Drawer Content */}
          <div className="flex-grow flex flex-col justify-start space-y-6">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="w-full bg-gray-100 dark:bg-gray-700/50 text-gray-700 dark:text-gray-200 py-2.5 rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-200"
            >
              {theme === 'light' ? '🌙 Switch to Dark Mode' : '☀️ Switch to Light Mode'}
            </button>

            {/* Mini Card */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-100 dark:border-indigo-900/40 shadow-inner text-center">
              <p className="text-sm text-gray-600 dark:text-gray-300">
                “Design your future — one resume at a time.” 💼
              </p>
            </div>

            {/* Quick Info */}
            <div className="flex justify-around mt-4 text-sm text-gray-700 dark:text-gray-300">
              <div className="text-center">
                <p className="font-semibold text-indigo-600 dark:text-indigo-400">12</p>
                <p>Resumes</p>
              </div>
              <div className="text-center">
                <p className="font-semibold text-indigo-600 dark:text-indigo-400">4</p>
                <p>Templates</p>
              </div>
              <div className="text-center">
                <p className="font-semibold text-indigo-600 dark:text-indigo-400">5⭐</p>
                <p>Rating</p>
              </div>
            </div>
          </div>

          {/* Logout */}
          <button
            onClick={logoutUser}
            className="mt-auto bg-gradient-to-r from-gray-800 to-gray-900 text-white w-full py-2.5 rounded-xl font-semibold hover:opacity-90 active:scale-95 transition-all duration-300 shadow-lg"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
