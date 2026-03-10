import React from 'react';
import { Award, TrendingUp, BookOpen, Download } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function StudentMarksView() {
  const { user } = useAuth();

  const marksData = [
    {
      subject: 'Mathematics',
      test1: 85,
      test2: 88,
      finalExam: 90,
      total: 87.67,
      grade: 'A',
      color: 'bg-blue-100 text-blue-800'
    },
    {
      subject: 'Science',
      test1: 78,
      test2: 82,
      finalExam: 85,
      total: 81.67,
      grade: 'B+',
      color: 'bg-green-100 text-green-800'
    },
    {
      subject: 'English',
      test1: 92,
      test2: 90,
      finalExam: 94,
      total: 92.00,
      grade: 'A+',
      color: 'bg-purple-100 text-purple-800'
    },
    {
      subject: 'History',
      test1: 75,
      test2: 80,
      finalExam: 78,
      total: 77.67,
      grade: 'B',
      color: 'bg-yellow-100 text-yellow-800'
    },
    {
      subject: 'Geography',
      test1: 88,
      test2: 85,
      finalExam: 87,
      total: 86.67,
      grade: 'A',
      color: 'bg-indigo-100 text-indigo-800'
    },
  ];

  const overallAverage = (marksData.reduce((sum, item) => sum + item.total, 0) / marksData.length).toFixed(2);

  return (
    <section className="py-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl p-8 mb-8 text-white">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-3xl font-bold mb-2">My Marks</h2>
              <p className="text-purple-100 mb-4">Academic Performance Report</p>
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
            <button className="bg-white text-purple-600 px-4 py-2 rounded-lg font-medium hover:bg-purple-50 transition-colors flex items-center gap-2">
              <Download className="w-4 h-4" />
              Download Report
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Award className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-2xl font-bold text-gray-900">{overallAverage}%</span>
            </div>
            <h3 className="text-sm font-medium text-gray-600">Overall Average</h3>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-green-100 p-3 rounded-lg">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-2xl font-bold text-gray-900">A</span>
            </div>
            <h3 className="text-sm font-medium text-gray-600">Overall Grade</h3>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-purple-100 p-3 rounded-lg">
                <BookOpen className="w-6 h-6 text-purple-600" />
              </div>
              <span className="text-2xl font-bold text-gray-900">{marksData.length}</span>
            </div>
            <h3 className="text-sm font-medium text-gray-600">Total Subjects</h3>
          </div>
        </div>

        {/* Marks Table */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900">Subject-wise Performance</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Subject</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">Test 1</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">Test 2</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">Final Exam</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">Average</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">Grade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {marksData.map((item, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="bg-blue-100 p-2 rounded-lg">
                          <BookOpen className="w-4 h-4 text-blue-600" />
                        </div>
                        <span className="font-medium text-gray-900">{item.subject}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center text-gray-700">{item.test1}</td>
                    <td className="px-6 py-4 text-center text-gray-700">{item.test2}</td>
                    <td className="px-6 py-4 text-center text-gray-700">{item.finalExam}</td>
                    <td className="px-6 py-4 text-center">
                      <span className="font-semibold text-gray-900">{item.total.toFixed(2)}%</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`${item.color} px-3 py-1 rounded-full text-sm font-medium`}>
                        {item.grade}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Performance Insights */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Performance Insights</h3>
          <div className="space-y-2 text-sm text-gray-700">
            <p>✓ Your overall performance is excellent with an average of {overallAverage}%</p>
            <p>✓ You're performing best in English with 92% average</p>
            <p>✓ Consider focusing more on History to improve your overall grade</p>
          </div>
        </div>
      </div>
    </section>
  );
}
