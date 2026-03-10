import React from 'react';
import { BarChart3, TrendingUp, Users, Award } from 'lucide-react';

export function PerformanceDashboard() {
  const stats = [
    { label: 'Total Students', value: '1,234', icon: Users, color: 'bg-blue-100 text-blue-600' },
    { label: 'Average Score', value: '78.5%', icon: Award, color: 'bg-purple-100 text-purple-600' },
    { label: 'Attendance Rate', value: '92.3%', icon: TrendingUp, color: 'bg-green-100 text-green-600' },
    { label: 'Pass Rate', value: '85.7%', icon: BarChart3, color: 'bg-orange-100 text-orange-600' },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
            <BarChart3 className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Performance Dashboard
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive analytics and insights into student performance
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                  <IconComponent className="w-6 h-6" />
                </div>
                <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Top Performers</h3>
            <div className="space-y-3">
              {[
                { name: 'Alice Johnson', score: '95.5%', subject: 'Mathematics' },
                { name: 'Bob Smith', score: '94.2%', subject: 'Science' },
                { name: 'Carol Davis', score: '93.8%', subject: 'English' },
              ].map((student, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{student.name}</p>
                    <p className="text-sm text-gray-600">{student.subject}</p>
                  </div>
                  <span className="text-lg font-semibold text-blue-600">{student.score}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Subject Performance</h3>
            <div className="space-y-4">
              {[
                { subject: 'Mathematics', percentage: 85 },
                { subject: 'Science', percentage: 78 },
                { subject: 'English', percentage: 82 },
                { subject: 'History', percentage: 75 },
              ].map((item, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">{item.subject}</span>
                    <span className="text-sm font-medium text-gray-700">{item.percentage}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}