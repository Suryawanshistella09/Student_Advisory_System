import React from 'react';
import { Calendar, CheckCircle, XCircle, Clock, TrendingUp } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function StudentAttendanceView() {
  const { user } = useAuth();

  const attendanceData = [
    { date: '2026-02-10', subject: 'Mathematics', status: 'present' },
    { date: '2026-02-10', subject: 'Science', status: 'present' },
    { date: '2026-02-10', subject: 'English', status: 'present' },
    { date: '2026-02-09', subject: 'Mathematics', status: 'present' },
    { date: '2026-02-09', subject: 'History', status: 'absent' },
    { date: '2026-02-09', subject: 'Geography', status: 'present' },
    { date: '2026-02-08', subject: 'Science', status: 'present' },
    { date: '2026-02-08', subject: 'English', status: 'present' },
    { date: '2026-02-07', subject: 'Mathematics', status: 'present' },
    { date: '2026-02-07', subject: 'History', status: 'present' },
  ];

  const totalClasses = attendanceData.length;
  const presentCount = attendanceData.filter(item => item.status === 'present').length;
  const absentCount = attendanceData.filter(item => item.status === 'absent').length;
  const attendancePercentage = ((presentCount / totalClasses) * 100).toFixed(1);

  const getStatusColor = (status) => {
    return status === 'present' 
      ? 'text-green-600 bg-green-50' 
      : 'text-red-600 bg-red-50';
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <section className="py-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-xl p-8 mb-8 text-white">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-3xl font-bold mb-2">My Attendance</h2>
              <p className="text-green-100 mb-4">Track your class attendance record</p>
              <div className="flex items-center gap-4">
                <div className="bg-white bg-opacity-20 px-4 py-2 rounded-lg">
                  <span className="text-sm">Student: <strong>{user?.name}</strong></span>
                </div>
                <div className="bg-white bg-opacity-20 px-4 py-2 rounded-lg">
                  <span className="text-sm">ID: <strong>{user?.studentId}</strong></span>
                </div>
                <div className="bg-white bg-opacity-20 px-4 py-2 rounded-lg">
                  <span className="text-sm">Class: <strong>{user?.class}</strong></span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Calendar className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-2xl font-bold text-gray-900">{totalClasses}</span>
            </div>
            <h3 className="text-sm font-medium text-gray-600">Total Classes</h3>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-green-100 p-3 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-2xl font-bold text-gray-900">{presentCount}</span>
            </div>
            <h3 className="text-sm font-medium text-gray-600">Present</h3>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-red-100 p-3 rounded-lg">
                <XCircle className="w-6 h-6 text-red-600" />
              </div>
              <span className="text-2xl font-bold text-gray-900">{absentCount}</span>
            </div>
            <h3 className="text-sm font-medium text-gray-600">Absent</h3>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-purple-100 p-3 rounded-lg">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <span className="text-2xl font-bold text-gray-900">{attendancePercentage}%</span>
            </div>
            <h3 className="text-sm font-medium text-gray-600">Attendance Rate</h3>
          </div>
        </div>

        {/* Attendance Status Alert */}
        {attendancePercentage < 75 && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-8">
            <div className="flex items-start gap-3">
              <XCircle className="w-6 h-6 text-red-600 mt-0.5" />
              <div>
                <h3 className="text-lg font-semibold text-red-900 mb-1">Low Attendance Warning</h3>
                <p className="text-sm text-red-700">
                  Your attendance is below 75%. Please attend classes regularly to meet the minimum requirement.
                </p>
              </div>
            </div>
          </div>
        )}

        {attendancePercentage >= 75 && attendancePercentage < 90 && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mb-8">
            <div className="flex items-start gap-3">
              <Clock className="w-6 h-6 text-yellow-600 mt-0.5" />
              <div>
                <h3 className="text-lg font-semibold text-yellow-900 mb-1">Good Attendance</h3>
                <p className="text-sm text-yellow-700">
                  You're maintaining good attendance. Keep it up!
                </p>
              </div>
            </div>
          </div>
        )}

        {attendancePercentage >= 90 && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-8">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-6 h-6 text-green-600 mt-0.5" />
              <div>
                <h3 className="text-lg font-semibold text-green-900 mb-1">Excellent Attendance!</h3>
                <p className="text-sm text-green-700">
                  Outstanding! You're maintaining excellent attendance. Keep up the great work!
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Attendance Records */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900">Recent Attendance Records</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Date</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Subject</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {attendanceData.map((record, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-700">{formatDate(record.date)}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-900 font-medium">{record.subject}</td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(record.status)}`}>
                        {record.status === 'present' ? (
                          <>
                            <CheckCircle className="w-4 h-4" />
                            Present
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4" />
                            Absent
                          </>
                        )}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
