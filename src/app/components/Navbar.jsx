import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { GraduationCap, Menu, X, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout, isFaculty, isStudent } = useAuth();

  // Guest navigation (not logged in)
  const guestLinks = [
    { name: 'Home', path: '/' },
    { name: 'Performance Dashboard', path: '/dashboard' },
    { name: 'Learning Advisory', path: '/advisory' },
    { name: 'Login', path: '/login' },
  ];

  // Faculty navigation
  const facultyLinks = [
    { name: 'Home', path: '/' },
    { name: 'Marks Entry', path: '/marks-entry' },
    { name: 'Attendance Entry', path: '/attendance-entry' },
    { name: 'Performance Dashboard', path: '/dashboard' },
    { name: 'Learning Advisory', path: '/advisory' },
  ];

  // Student navigation
  const studentLinks = [
    { name: 'Home', path: '/' },
    { name: 'My Marks', path: '/student/my-marks' },
    { name: 'My Attendance', path: '/student/my-attendance' },
    { name: 'Performance Dashboard', path: '/dashboard' },
    { name: 'Learning Advisory', path: '/advisory' },
  ];

  const navLinks = isFaculty ? facultyLinks : isStudent ? studentLinks : guestLinks;

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-blue-600 rounded-lg p-2">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-semibold text-gray-900">EduPulse</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive(link.path)
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            {user && (
              <div className="flex items-center gap-2 ml-4 pl-4 border-l border-gray-200">
                <div className="px-3 py-1 bg-blue-50 rounded-lg">
                  <span className="text-xs font-medium text-blue-700">
                    {isFaculty ? 'Faculty' : 'Student'}: {user.name}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-2 text-gray-700 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {user && (
              <div className="px-3 py-2 mb-2 bg-blue-50 rounded-lg">
                <span className="text-xs font-medium text-blue-700">
                  {isFaculty ? 'Faculty' : 'Student'}: {user.name}
                </span>
              </div>
            )}
            
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                  isActive(link.path)
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            {user && (
              <button
                onClick={handleLogout}
                className="w-full text-left px-3 py-2 rounded-md text-base font-medium text-red-600 hover:bg-red-50 transition-colors flex items-center gap-2"
              >
                <LogOut className="w-5 h-5" />
                Logout
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
