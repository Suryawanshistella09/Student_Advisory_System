import React from 'react';
import { TrendingUp, BarChart2, Lightbulb } from 'lucide-react';

export function Features() {
  const features = [
    {
      icon: TrendingUp,
      title: 'Track Performance',
      description: 'Monitor student progress in real-time with comprehensive tracking of marks, attendance, and overall academic performance across all subjects.',
      color: 'bg-blue-100 text-blue-600',
    },
    {
      icon: BarChart2,
      title: 'Analyze Results',
      description: 'Leverage powerful analytics tools to identify trends, patterns, and areas needing improvement through detailed reports and visualizations.',
      color: 'bg-purple-100 text-purple-600',
    },
    {
      icon: Lightbulb,
      title: 'Personalized Advisory',
      description: 'Receive intelligent, data-driven recommendations and learning strategies tailored to each student\'s unique strengths and weaknesses.',
      color: 'bg-green-100 text-green-600',
    },
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Powerful Features for Better Learning
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need to transform student performance and drive academic success
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100 hover:border-blue-200"
              >
                <div className={`${feature.color} w-14 h-14 rounded-lg flex items-center justify-center mb-6`}>
                  <IconComponent className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

