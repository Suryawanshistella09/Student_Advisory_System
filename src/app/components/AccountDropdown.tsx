import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { ChevronDown, LogOut, Moon, Sun, UserCircle2, BookOpen, KeyRound } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { AuthUser } from '../types';
import { getDashboardStats } from '../services/mockApi';
import { defaultFacultySelection, getFacultyDashboard, getFacultyFilterOptions } from '../features/faculty/facultyService';

interface AccountDropdownProps {
  user: AuthUser;
  onLogout: () => void;
}

interface StudentSummary {
  gpa: number;
  attendancePct: number;
  riskLevel: 'Low' | 'Medium' | 'High';
}

interface FacultySummary {
  subjectsHandled: number;
  totalStudents: number;
}

interface AdminSummary {
  managedDepartments: number;
  activeAlerts: number;
}

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/).slice(0, 2);
  return parts.map((p) => p[0]?.toUpperCase() ?? '').join('');
}

export function AccountDropdown({ user, onLogout }: AccountDropdownProps) {
  const navigate = useNavigate();
  const panelRef = useRef<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [studentSummary, setStudentSummary] = useState<StudentSummary | null>(null);
  const [facultySummary, setFacultySummary] = useState<FacultySummary | null>(null);
  const [adminSummary, setAdminSummary] = useState<AdminSummary | null>(null);

  const initials = useMemo(() => getInitials(user.name), [user.name]);

  useEffect(() => {
    const stored = localStorage.getItem('ssplas_theme');
    const isDark = stored === 'dark';
    setDarkMode(isDark);
    document.documentElement.classList.toggle('dark', isDark);
  }, []);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!panelRef.current) return;
      if (!panelRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  useEffect(() => {
    const loadSummary = async () => {
      if (user.role === 'student') {
        const studentId = user.studentId ?? 'STU001';
        const stats = await getDashboardStats(studentId);
        setStudentSummary({
          gpa: stats.currentGpa,
          attendancePct: stats.attendancePct,
          riskLevel: stats.risk.level,
        });
        return;
      }

      if (user.role === 'admin') {
        setAdminSummary({
          managedDepartments: 6,
          activeAlerts: 12,
        });
        return;
      }

      const selection = defaultFacultySelection();
      const dashboard = await getFacultyDashboard({ semester: selection.semester, section: selection.section });
      const options = getFacultyFilterOptions();
      const subjectsHandled = (options.subjectsBySemester[selection.semester] ?? []).length;
      setFacultySummary({
        subjectsHandled,
        totalStudents: dashboard.totalStudents,
      });
    };
    void loadSummary();
  }, [user.role, user.studentId]);

  const toggleTheme = () => {
    const next = !darkMode;
    setDarkMode(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('ssplas_theme', next ? 'dark' : 'light');
  };

  const roleBadgeClass =
    user.role === 'faculty'
      ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300'
      : user.role === 'admin'
        ? 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-300'
        : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300';

  return (
    <div className="relative" ref={panelRef}>
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
      >
        <span className="grid place-items-center w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white text-xs font-semibold">
          {initials}
        </span>
        <div className="hidden sm:block text-left">
          <p className="text-sm font-medium leading-4 text-slate-800 dark:text-slate-100">{user.name}</p>
          <span className={`inline-flex mt-1 px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide ${roleBadgeClass}`}>
            {user.role}
          </span>
        </div>
        <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      <div
        className={`absolute right-0 mt-2 w-80 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg shadow-xl origin-top-right transition-all duration-200 z-50 ${
          open ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto' : 'opacity-0 scale-95 -translate-y-1 pointer-events-none'
        }`}
      >
        <div className="p-4 border-b border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-3">
            <span className="grid place-items-center w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white text-sm font-semibold">
              {initials}
            </span>
            <div>
              <p className="font-semibold text-slate-900 dark:text-slate-100">{user.name}</p>
              <span className={`inline-flex mt-1 px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide ${roleBadgeClass}`}>
                {user.role}
              </span>
            </div>
          </div>
        </div>

        <div className="p-4">
          {user.role === 'student' ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 p-3 text-sm mb-3">
              <p className="font-semibold mb-2">Profile Summary</p>
              <p className="text-slate-600 dark:text-slate-300">GPA: {studentSummary ? studentSummary.gpa.toFixed(1) : '--'}</p>
              <p className="text-slate-600 dark:text-slate-300">Attendance: {studentSummary ? `${studentSummary.attendancePct.toFixed(1)}%` : '--'}</p>
              <p className="text-slate-600 dark:text-slate-300">Risk: {studentSummary?.riskLevel ?? '--'}</p>
            </div>
          ) : user.role === 'faculty' ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 p-3 text-sm mb-3">
              <p className="font-semibold mb-2">Profile Summary</p>
              <p className="text-slate-600 dark:text-slate-300">Subjects handled: {facultySummary?.subjectsHandled ?? '--'}</p>
              <p className="text-slate-600 dark:text-slate-300">Total students: {facultySummary?.totalStudents ?? '--'}</p>
            </div>
          ) : (
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 p-3 text-sm mb-3">
              <p className="font-semibold mb-2">Profile Summary</p>
              <p className="text-slate-600 dark:text-slate-300">Departments managed: {adminSummary?.managedDepartments ?? '--'}</p>
              <p className="text-slate-600 dark:text-slate-300">Active alerts: {adminSummary?.activeAlerts ?? '--'}</p>
            </div>
          )}

          <div className="space-y-1">
            {user.role === 'student' ? (
              <>
                <ActionButton icon={<UserCircle2 className="w-4 h-4" />} label="My Profile" onClick={() => navigate('/profile')} />
                <ActionButton
                  icon={<KeyRound className="w-4 h-4" />}
                  label="Change Password"
                  onClick={() => navigate('/profile?tab=password')}
                />
              </>
            ) : user.role === 'faculty' ? (
              <ActionButton icon={<BookOpen className="w-4 h-4" />} label="My Subjects" onClick={() => navigate('/faculty/marks-entry')} />
            ) : (
              <ActionButton icon={<UserCircle2 className="w-4 h-4" />} label="Admin Dashboard" onClick={() => navigate('/admin/dashboard')} />
            )}

            <ActionButton
              icon={darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              label={darkMode ? 'Light Mode' : 'Dark Mode'}
              onClick={toggleTheme}
            />

            <ActionButton
              icon={<LogOut className="w-4 h-4" />}
              label="Logout"
              tone="danger"
              onClick={onLogout}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function ActionButton({
  icon,
  label,
  onClick,
  tone,
}: {
  icon: ReactNode;
  label: string;
  onClick: () => void;
  tone?: 'danger';
}) {
  const toneClass =
    tone === 'danger'
      ? 'text-rose-600 hover:bg-rose-50 dark:text-rose-300 dark:hover:bg-rose-900/30'
      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800';

  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${toneClass}`}
    >
      {icon}
      {label}
    </button>
  );
}
