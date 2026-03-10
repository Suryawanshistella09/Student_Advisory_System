import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Lock, User, GraduationCap, Award, Mail, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function StudentLogin() {
  const [role, setRole] = useState('student');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const { loginStudent, loginFaculty } = useAuth();
  const navigate = useNavigate();

  const isFaculty = role === 'faculty';

  const handleLogin = (e) => {
    e.preventDefault();

    if (isFaculty) {
      loginFaculty(identifier, password);
      navigate('/dashboard');
      return;
    }

    loginStudent(identifier, password);
    navigate('/student/my-marks');
  };

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
            {isFaculty ? (
              <Shield className="w-8 h-8 text-blue-600" />
            ) : (
              <GraduationCap className="w-8 h-8 text-blue-600" />
            )}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Login</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Access your account as student or faculty
          </p>
        </div>

        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-xl shadow-xl p-8 border border-gray-200">
            <div className="flex items-center gap-3 mb-6 p-4 bg-blue-50 rounded-lg">
              {isFaculty ? (
                <Shield className="w-5 h-5 text-blue-600" />
              ) : (
                <Award className="w-5 h-5 text-blue-600" />
              )}
              <div>
                <p className="text-sm font-medium text-gray-900">
                  {isFaculty ? 'Faculty Access' : 'Student Portal'}
                </p>
                <p className="text-xs text-gray-600">
                  {isFaculty ? 'Manage records and assessments' : 'Track your academic progress'}
                </p>
              </div>
            </div>

            <form onSubmit={handleLogin}>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Login As</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="student">Student</option>
                  <option value="faculty">Faculty</option>
                </select>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {isFaculty ? 'Faculty Email' : 'Student ID'}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    {isFaculty ? (
                      <Mail className="h-5 w-5 text-gray-400" />
                    ) : (
                      <User className="h-5 w-5 text-gray-400" />
                    )}
                  </div>
                  <input
                    type={isFaculty ? 'email' : 'text'}
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder={isFaculty ? 'faculty@edupulse.com' : 'STU001'}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="********"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>

              <div className="flex items-center justify-between mb-6">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-600">Remember me</span>
                </label>
                <a href="#" className="text-sm text-blue-600 hover:text-blue-700">
                  Forgot password?
                </a>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition-colors mb-4"
              >
                {isFaculty ? 'Sign In as Faculty' : 'Sign In as Student'}
              </button>
            </form>

            <div className="text-center">
              <p className="text-sm text-gray-600">
                New user?{' '}
                <Link to="/student-registration" className="text-blue-600 hover:text-blue-700 font-medium">
                  Register here
                </Link>
              </p>
            </div>
          </div>

          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-800">
              <strong>Demo Credentials:</strong> Use any valid value and password to login
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
