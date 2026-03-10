import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { GraduationCap } from 'lucide-react';
import { registerStudent } from '../../services/mockApi';

interface FormState {
  name: string;
  id: string;
  email: string;
  password: string;
  confirmPassword: string;
  section: string;
  semester: string;
}

interface ErrorState {
  [key: string]: string;
}

const initialForm: FormState = {
  name: '',
  id: '',
  email: '',
  password: '',
  confirmPassword: '',
  section: '',
  semester: '',
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<ErrorState>({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const nextErrors: ErrorState = {};
    if (!form.name.trim()) nextErrors.name = 'Full name is required';
    if (!form.id.trim()) nextErrors.id = 'Student ID is required';
    if (!form.email.trim()) nextErrors.email = 'Email is required';
    if (form.email && !emailRegex.test(form.email)) nextErrors.email = 'Enter a valid email';
    if (!form.password) nextErrors.password = 'Password is required';
    if (form.password && form.password.length < 6) nextErrors.password = 'Password must be at least 6 characters';
    if (!form.confirmPassword) nextErrors.confirmPassword = 'Confirm your password';
    if (form.password && form.confirmPassword && form.password !== form.confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match';
    }
    if (!form.section.trim()) nextErrors.section = 'Section is required';
    if (!form.semester.trim()) nextErrors.semester = 'Semester is required';
    const sem = Number(form.semester);
    if (form.semester && (Number.isNaN(sem) || sem < 1 || sem > 8)) nextErrors.semester = 'Semester must be 1 to 8';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      await registerStudent({
        name: form.name,
        id: form.id,
        email: form.email,
        password: form.password,
        section: form.section,
        semester: Number(form.semester),
      });
      toast.success('Registration successful. Please login.');
      navigate('/login', { replace: true });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] grid place-items-center px-4">
      <div className="w-full max-w-3xl rounded-3xl overflow-hidden shadow-2xl shadow-slate-900/10 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="p-6 sm:p-8 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-blue-700 via-indigo-700 to-violet-700 text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 grid place-items-center">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-2xl font-semibold">Student Registration</h1>
              <p className="text-blue-100 text-sm">Create your student account</p>
            </div>
          </div>
        </div>

        <form onSubmit={onSubmit} className="p-6 sm:p-8 grid sm:grid-cols-2 gap-4">
          <Field label="Full Name" value={form.name} onChange={(value) => setForm((s) => ({ ...s, name: value }))} error={errors.name} />
          <Field label="Student ID" value={form.id} onChange={(value) => setForm((s) => ({ ...s, id: value.toUpperCase() }))} error={errors.id} />
          <Field label="Email" value={form.email} onChange={(value) => setForm((s) => ({ ...s, email: value }))} error={errors.email} />
          <Field type="password" label="Password" value={form.password} onChange={(value) => setForm((s) => ({ ...s, password: value }))} error={errors.password} />
          <Field
            type="password"
            label="Confirm Password"
            value={form.confirmPassword}
            onChange={(value) => setForm((s) => ({ ...s, confirmPassword: value }))}
            error={errors.confirmPassword}
          />
          <Field label="Section" value={form.section} onChange={(value) => setForm((s) => ({ ...s, section: value }))} error={errors.section} placeholder="CSE-5A" />
          <Field label="Semester" value={form.semester} onChange={(value) => setForm((s) => ({ ...s, semester: value }))} error={errors.semester} placeholder="5" />

          <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3 pt-2">
            <Link to="/login" className="text-sm text-blue-600 dark:text-blue-300 hover:underline">
              Already have an account? Login
            </Link>
            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-5 py-2.5 font-medium transition-colors"
            >
              {loading ? 'Registering...' : 'Register'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  error,
  type = 'text',
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={`mt-1 w-full rounded-xl border px-3 py-2.5 bg-transparent ${
          error ? 'border-rose-500' : 'border-slate-300 dark:border-slate-700'
        }`}
      />
      {error && <span className="text-xs text-rose-500 mt-1 block">{error}</span>}
    </label>
  );
}
