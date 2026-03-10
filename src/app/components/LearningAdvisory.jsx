import React from 'react';
import { Lightbulb, BookOpen, Target, TrendingUp } from 'lucide-react';

export function LearningAdvisory() {
  const recommendations = [
    {
      icon: BookOpen,
      title: 'Focus on Problem Solving',
      description: 'Students showing difficulty in Mathematics should practice more problem-solving exercises.',
      priority: 'High',
      color: 'text-red-600 bg-red-50',
    },
    {
      icon: Target,
      title: 'Improve Writing Skills',
      description: 'Essay writing practice recommended for English language improvement.',
      priority: 'Medium',
      color: 'text-orange-600 bg-orange-50',
    },
    {
      icon: TrendingUp,
      title: 'Regular Assessment',
      description: 'Conduct weekly quizzes to track continuous improvement.',
      priority: 'Medium',
      color: 'text-yellow-600 bg-yellow-50',
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-100 rounded-full mb-4">
            <Lightbulb className="w-8 h-8 text-yellow-600" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Learning Advisory
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            AI-powered recommendations and personalized learning strategies
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 mb-8 text-white">
            <h3 className="text-2xl font-bold mb-3">Personalized Learning Insights</h3>
            <p className="text-blue-100 mb-6">
              Based on performance data analysis, here are customized recommendations to enhance student learning outcomes.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="bg-white bg-opacity-20 px-4 py-2 rounded-lg">
                <span className="text-sm">Students Analyzed: <strong>1,234</strong></span>
              </div>
              <div className="bg-white bg-opacity-20 px-4 py-2 rounded-lg">
                <span className="text-sm">Recommendations: <strong>24</strong></span>
              </div>
              <div className="bg-white bg-opacity-20 px-4 py-2 rounded-lg">
                <span className="text-sm">Success Rate: <strong>87%</strong></span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {recommendations.map((rec, index) => {
              const IconComponent = rec.icon;
              return (
                <div key={index} className="bg-white rounded-xl shadow-lg p-6 border border-gray-200 hover:shadow-xl transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="bg-blue-100 rounded-lg p-3 flex-shrink-0">
                      <IconComponent className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="text-lg font-semibold text-gray-900">{rec.title}</h4>
                        <span className={`${rec.color} px-3 py-1 rounded-full text-xs font-medium`}>
                          {rec.priority}
                        </span>
                      </div>
                      <p className="text-gray-600">{rec.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-colors">
              View All Recommendations
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}