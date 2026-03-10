import React from 'react';
import { UserPlus } from 'lucide-react';

export function CTA() {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-blue-700 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Empower Students with Data-Driven Insights
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of educators using EduPulse to transform student learning
          </p>
          <button className="bg-white hover:bg-gray-100 text-blue-600 px-10 py-4 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 mx-auto shadow-xl hover:shadow-2xl">
            <UserPlus className="w-5 h-5" />
            Register Now
          </button>
        </div>
      </div>
    </section>
  );
}
