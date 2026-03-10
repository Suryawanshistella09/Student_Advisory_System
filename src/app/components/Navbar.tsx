import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { GraduationCap, Moon, Sun } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { AccountDropdown } from './AccountDropdown';

const guestLinks = [
  { to: '/', label: 'Home' },
  { to: '/login', label: 'Login' },
];

const studentLinks = [
  { to: '/student/section-overview', label: 'Section Overview' },
  { to: '/student/marks', label: 'My Marks' },
  { to: '/student/attendance', label: 'My Attendance' },
  { to: '/student/attendance-calendar', label: 'Attendance Calendar' },
  { to: '/student/advisory', label: 'Learning Advisory' },
];

const facultyLinks = [
  { to: '/faculty/marks-entry', label: 'Marks Entry' },
  { to: '/faculty/attendance-entry', label: 'Attendance Entry' },
  { to: '/faculty/attendance-calendar', label: 'Attendance Calendar' },
  { to: '/faculty/dashboard', label: 'Dashboard Analytics' },
  { to: '/faculty/assistant-chat', label: 'Assistant Chat' },
];

const adminLinks = [
  { to: '/admin/dashboard', label: 'Admin Dashboard' },
  { to: '/admin/faculty-analytics', label: 'Faculty Analytics' },
  { to: '/admin/student-explorer', label: 'Student Explorer' },
];

export function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('ssplas_theme');
    const isDark = stored === 'dark';
    setDarkMode(isDark);
    document.documentElement.classList.toggle('dark', isDark);
  }, []);

  const toggleTheme = () => {
    const next = !darkMode;
    setDarkMode(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('ssplas_theme', next ? 'dark' : 'light');
  };

  const links =
    !isAuthenticated
      ? guestLinks
      : user?.role === 'faculty'
        ? facultyLinks
        : user?.role === 'admin'
          ? adminLinks
          : studentLinks;

  const onLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200/80 dark:border-slate-800 bg-white/90 dark:bg-slate-950/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-semibold tracking-tight">
          <span className="grid place-items-center w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-600/20">
            <GraduationCap className="w-5 h-5" />
          </span>
          EduPulse
        </Link>

        <div className="hidden md:flex items-center gap-1 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900 px-2 py-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-lg text-sm transition-all ${
                  isActive
                    ? 'bg-white dark:bg-slate-800 text-blue-700 dark:text-blue-300 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {!isAuthenticated && (
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              aria-label="Toggle theme"
              title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          )}

          {isAuthenticated && user && (
            <AccountDropdown user={user} onLogout={onLogout} />
          )}
        </div>
      </div>
    </nav>
  );
}


