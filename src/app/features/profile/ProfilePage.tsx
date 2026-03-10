import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { KeyRound, PencilLine, Save, UserCircle2, X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';
import { changeCurrentUserPassword, getCurrentUserProfile, updateCurrentUserProfile } from '../../services/mockApi';
import { useAuth } from '../../hooks/useAuth';

interface ProfileState {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'faculty';
  section?: string;
  semester?: number;
}

interface PasswordForm {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

const initialPassword: PasswordForm = {
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
};

function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('');
}

export function ProfilePage() {
  const { user, setAuthenticatedUser } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const [profile, setProfile] = useState<ProfileState | null>(null);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showPassword, setShowPassword] = useState(searchParams.get('tab') === 'password');
  const [passwordForm, setPasswordForm] = useState<PasswordForm>(initialPassword);

  useEffect(() => {
    const load = async () => {
      if (!user) return;
      setLoading(true);
      try {
        const data = await getCurrentUserProfile(user.id);
        setProfile(data);
        setName(data.name);
        setEmail(data.email);
      } finally {
        setLoading(false);
      }
    };
    void load();
  }, [user]);

  useEffect(() => {
    setShowPassword(searchParams.get('tab') === 'password');
  }, [searchParams]);

  const avatarText = useMemo(() => initials(profile?.name ?? user?.name ?? 'U'), [profile?.name, user?.name]);

  if (!user) return null;
  if (loading || !profile) {
    return <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">Loading profile...</div>;
  }

  const saveProfile = async (e: FormEvent) => {
    e.preventDefault();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!name.trim()) {
      toast.error('Name is required');
      return;
    }
    if (!validEmail) {
      toast.error('Enter a valid email');
      return;
    }

    setSaving(true);
    try {
      const updatedUser = await updateCurrentUserProfile(user.id, { name, email });
      setProfile((prev) => (prev ? { ...prev, name: updatedUser.name, email: updatedUser.email ?? prev.email } : prev));
      setAuthenticatedUser(updatedUser);
      setEditing(false);
      toast.success('Profile updated successfully');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to update profile');
    } finally {
      setSaving(false);
    }
  };

  const changePassword = async (e: FormEvent) => {
    e.preventDefault();
    if (!passwordForm.currentPassword) {
      toast.error('Current password is required');
      return;
    }
    if (passwordForm.newPassword.length < 6) {
      toast.error('New password must be at least 6 characters');
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error('New password and confirm password must match');
      return;
    }

    try {
      await changeCurrentUserPassword(user.id, passwordForm.currentPassword, passwordForm.newPassword);
      setPasswordForm(initialPassword);
      setSearchParams({});
      toast.success('Password changed successfully');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to change password');
    }
  };

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm p-6 sm:p-8">
        <div className="flex flex-wrap items-start gap-5 justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white grid place-items-center font-semibold text-xl">
              {avatarText}
            </div>
            <div>
              <h1 className="text-2xl font-semibold">My Profile</h1>
              <p className="text-slate-500 dark:text-slate-300">{profile.role === 'student' ? 'Student Account' : 'Faculty Account'}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setEditing((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <PencilLine className="w-4 h-4" />
              {editing ? 'Cancel Edit' : 'Edit Profile'}
            </button>
            <button
              onClick={() => setSearchParams({ tab: 'password' })}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white px-4 py-2"
            >
              <KeyRound className="w-4 h-4" />
              Change Password
            </button>
          </div>
        </div>

        <form onSubmit={saveProfile} className="mt-6 grid md:grid-cols-2 gap-4">
          <Field label="Student ID / User ID" value={profile.id} disabled />
          <Field label="Role" value={profile.role} disabled />
          <Field label="Full Name" value={name} onChange={setName} disabled={!editing} />
          <Field label="Email" value={email} onChange={setEmail} disabled={!editing} />
          <Field label="Section" value={profile.section ?? '--'} disabled />
          <Field label="Semester" value={profile.semester ? String(profile.semester) : '--'} disabled />

          {editing && (
            <div className="md:col-span-2 flex justify-end">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 disabled:opacity-60"
              >
                <Save className="w-4 h-4" />
                {saving ? 'Saving...' : 'Save Profile'}
              </button>
            </div>
          )}
        </form>
      </section>

      {showPassword && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 grid place-items-center p-4" onClick={() => setSearchParams({})}>
          <form
            onSubmit={changePassword}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Change Password</h2>
              <button type="button" onClick={() => setSearchParams({})} className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3">
              <Field
                type="password"
                label="Current Password"
                value={passwordForm.currentPassword}
                onChange={(value) => setPasswordForm((s) => ({ ...s, currentPassword: value }))}
              />
              <Field
                type="password"
                label="New Password"
                value={passwordForm.newPassword}
                onChange={(value) => setPasswordForm((s) => ({ ...s, newPassword: value }))}
              />
              <Field
                type="password"
                label="Confirm New Password"
                value={passwordForm.confirmPassword}
                onChange={(value) => setPasswordForm((s) => ({ ...s, confirmPassword: value }))}
              />
            </div>
            <button type="submit" className="mt-4 w-full rounded-xl bg-blue-600 hover:bg-blue-700 text-white py-2.5">
              Update Password
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  disabled,
  type = 'text',
}: {
  label: string;
  value: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      <div className="relative mt-1">
        {type === 'text' && <UserCircle2 className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />}
        <input
          type={type}
          value={value}
          disabled={disabled}
          onChange={(e) => onChange?.(e.target.value)}
          className={`w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent ${type === 'text' ? 'pl-9' : 'pl-3'} pr-3 py-2.5 ${disabled ? 'opacity-70 cursor-not-allowed' : ''}`}
        />
      </div>
    </label>
  );
}
