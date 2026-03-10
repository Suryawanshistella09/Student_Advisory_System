import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { GraduationCap, KeyRound, UserCircle2, X } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '../../hooks/useAuth';
import type { Role } from '../../types';
import { resetPasswordByIdentifier } from '../../services/mockApi';

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<Role>('student');
  const [loading, setLoading] = useState(false);
  const [showForgot, setShowForgot] = useState(false);
  const [resetIdentifier, setResetIdentifier] = useState('');
  const [resetRole, setResetRole] = useState<Role>('student');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login({ identifier, password, role });
      toast.success('Login successful');
      const target = role === 'faculty' ? '/faculty/dashboard' : role === 'admin' ? '/admin/dashboard' : '/student/section-overview';
      const from = (location.state as { from?: string } | null)?.from;
      navigate(from ?? target, { replace: true });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Unable to login');
    } finally {
      setLoading(false);
    }
  };

  const onForgotSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!resetIdentifier.trim()) {
      toast.error(resetRole === 'student' ? 'Student ID is required' : resetRole === 'faculty' ? 'Faculty email is required' : 'Admin email is required');
      return;
    }
    if (newPassword.length < 6) {
      toast.error('New password must be at least 6 characters');
      return;
    }
    if (newPassword !== confirmNewPassword) {
      toast.error('Passwords do not match');
      return;
    }

    try {
      await resetPasswordByIdentifier({
        identifier: resetIdentifier,
        role: resetRole,
        newPassword,
      });
      toast.success('Password reset successful. Please login.');
      setShowForgot(false);
      setNewPassword('');
      setConfirmNewPassword('');
      setPassword('');
      setIdentifier(resetIdentifier);
      setRole(resetRole);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Unable to reset password');
    }
  };

  return (
    <div className="min-h-[80vh] grid place-items-center px-4">
      <div className="w-full max-w-4xl grid lg:grid-cols-2 rounded-3xl overflow-hidden shadow-2xl shadow-slate-900/10 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="hidden lg:flex flex-col justify-between p-8 bg-gradient-to-br from-blue-700 via-indigo-700 to-fuchsia-700 text-white">
          <div>
            <div className="w-12 h-12 rounded-xl bg-white/15 grid place-items-center mb-6"><GraduationCap className="w-6 h-6" /></div>
            <h2 className="text-3xl font-semibold leading-tight">Welcome to EduPulse</h2>
            <p className="mt-4 text-blue-100 leading-7">Sign in to access student insights, analytics dashboards, and personalized advisory workflows.</p>
          </div>
          <p className="text-sm text-blue-100">Demo: Student `STU001`, Faculty `faculty@ssplas.edu`, Admin `admin@ssplas.edu` with passwords `student123`, `faculty123`, `admin123`.</p>
        </div>

        <form onSubmit={onSubmit} className="p-6 sm:p-8 space-y-4">
          <h1 className="text-3xl font-semibold">Login</h1>
          <p className="text-sm text-slate-500">Access your account as student, faculty, or admin.</p>

          <label className="block text-sm font-medium">Role</label>
          <select
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-3"
            value={role}
            onChange={(e) => setRole(e.target.value as Role)}
          >
            <option value="student">Student</option>
            <option value="faculty">Faculty</option>
            <option value="admin">Admin</option>
          </select>

          <label className="block text-sm font-medium">{role === 'student' ? 'Student ID' : role === 'faculty' ? 'Faculty Email' : 'Admin Email'}</label>
          <div className="relative">
            <UserCircle2 className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent pl-10 pr-3 py-3"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder={role === 'student' ? 'STU001' : role === 'faculty' ? 'faculty@ssplas.edu' : 'admin@ssplas.edu'}
            />
          </div>

          <label className="block text-sm font-medium">Password</label>
          <div className="relative">
            <KeyRound className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="password"
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent pl-10 pr-3 py-3"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                setResetIdentifier(identifier);
                setResetRole(role);
                setShowForgot(true);
              }}
              className="text-sm text-blue-600 dark:text-blue-300 hover:underline"
            >
              Forgot password?
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white py-3 font-medium"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>

          <p className="text-sm text-slate-500 text-center">
            New student?{' '}
            <Link to="/register" className="text-blue-600 dark:text-blue-300 hover:underline">
              Register here
            </Link>
          </p>
        </form>
      </div>

      {showForgot && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 grid place-items-center p-4" onClick={() => setShowForgot(false)}>
          <form
            onSubmit={onForgotSubmit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 space-y-3"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Reset Password</h2>
              <button type="button" onClick={() => setShowForgot(false)} className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
                <X className="w-4 h-4" />
              </button>
            </div>

            <label className="block text-sm font-medium">Role</label>
            <select
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2.5"
              value={resetRole}
              onChange={(e) => setResetRole(e.target.value as Role)}
            >
              <option value="student">Student</option>
              <option value="faculty">Faculty</option>
              <option value="admin">Admin</option>
            </select>

            <label className="block text-sm font-medium">{resetRole === 'student' ? 'Student ID' : resetRole === 'faculty' ? 'Faculty Email' : 'Admin Email'}</label>
            <input
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2.5"
              value={resetIdentifier}
              onChange={(e) => setResetIdentifier(e.target.value)}
              placeholder={resetRole === 'student' ? 'STU001' : resetRole === 'faculty' ? 'faculty@ssplas.edu' : 'admin@ssplas.edu'}
            />

            <label className="block text-sm font-medium">New Password</label>
            <input
              type="password"
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2.5"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Minimum 6 characters"
            />

            <label className="block text-sm font-medium">Confirm New Password</label>
            <input
              type="password"
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2.5"
              value={confirmNewPassword}
              onChange={(e) => setConfirmNewPassword(e.target.value)}
              placeholder="Confirm new password"
            />

            <button type="submit" className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 text-white py-2.5 font-medium">
              Reset Password
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
