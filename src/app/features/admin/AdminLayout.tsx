import { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  BarChart3,
  BookUser,
  ClipboardList,
  FileDown,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  SearchCheck,
  Settings,
  ShieldAlert,
  Sun,
  UserCircle2,
  X,
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

const adminNav = [
  { to: '/admin/dashboard', label: 'Dashboard Overview', icon: LayoutDashboard },
  { to: '/admin/faculty-analytics', label: 'Faculty Analytics', icon: BarChart3 },
  { to: '/admin/section-comparison', label: 'Section Comparison', icon: ClipboardList },
  { to: '/admin/student-explorer', label: 'Student Explorer', icon: SearchCheck },
  { to: '/admin/risk-heatmap', label: 'Risk Heatmap', icon: ShieldAlert },
  { to: '/admin/reports', label: 'Reports', icon: FileDown },
  { to: '/admin/audit-logs', label: 'Audit Logs', icon: BookUser },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
];

export function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('ssplas_theme');
    const isDark = stored === 'dark';
    setDarkMode(isDark);
    document.documentElement.classList.toggle('dark', isDark);
  }, []);

  const initials = useMemo(
    () => user?.name.split(' ').map((chunk) => chunk[0]).slice(0, 2).join('').toUpperCase() ?? 'AD',
    [user?.name],
  );

  const toggleTheme = () => {
    const next = !darkMode;
    setDarkMode(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('ssplas_theme', next ? 'dark' : 'light');
  };

  const onLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <div className="flex min-h-screen">
        <aside
          className={`fixed inset-y-0 left-0 z-50 w-72 border-r border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur transition-transform duration-200 lg:translate-x-0 ${
            drawerOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="h-16 px-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <Link to="/admin/dashboard" className="flex items-center gap-2 font-semibold">
              <span className="grid place-items-center w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white">
                <GraduationCap className="w-5 h-5" />
              </span>
              EduPulse Admin
            </Link>
            <button onClick={() => setDrawerOpen(false)} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden">
              <X className="w-4 h-4" />
            </button>
          </div>

          <nav className="p-3 space-y-1">
            {adminNav.map((link) => {
              const Icon = link.icon;
              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setDrawerOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors ${
                      isActive
                        ? 'bg-cyan-50 text-cyan-700 dark:bg-cyan-950/50 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-900/70'
                        : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900'
                    }`
                  }
                >
                  <Icon className="w-4 h-4" />
                  <span>{link.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </aside>

        <div className="flex-1 lg:pl-72">
          <header className="h-16 sticky top-0 z-40 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-950/90 backdrop-blur px-4 sm:px-6">
            <div className="h-full flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button onClick={() => setDrawerOpen(true)} className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden">
                  <Menu className="w-4 h-4" />
                </button>
                <p className="text-sm text-slate-600 dark:text-slate-300">Dean / HOD Panel</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={toggleTheme}
                  className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                  title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                >
                  {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </button>

                <div className="relative">
                  <button
                    onClick={() => setMenuOpen((prev) => !prev)}
                    className="flex items-center gap-2 border border-slate-200 dark:border-slate-700 rounded-xl px-2 py-1.5 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <span className="grid place-items-center w-7 h-7 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white text-xs">{initials}</span>
                    <span className="hidden sm:block text-sm font-medium">{user?.name ?? 'Admin'}</span>
                  </button>
                  {menuOpen && (
                    <div className="absolute right-0 mt-2 w-44 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg p-1 z-50">
                      <button
                        onClick={() => {
                          setMenuOpen(false);
                          navigate('/profile');
                        }}
                        className="w-full flex items-center gap-2 text-left px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-sm"
                      >
                        <UserCircle2 className="w-4 h-4" />
                        Profile
                      </button>
                      <button
                        onClick={onLogout}
                        className="w-full flex items-center gap-2 text-left px-3 py-2 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/40 text-rose-600 dark:text-rose-300 text-sm"
                      >
                        <LogOut className="w-4 h-4" />
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </header>

          <main className="px-4 sm:px-6 py-6">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
