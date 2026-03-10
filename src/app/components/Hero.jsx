import React from 'react';
import { Link } from 'react-router';
import { ArrowRight, BarChart3 } from 'lucide-react';

export function Hero() {
  return (
    <section id="about" className="bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Smart Student Performance & Learning Advisory System
            </h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              A comprehensive system that tracks student performance, analyzes academic data, 
              and provides personalized learning suggestions. Empower educators and students 
              with data-driven insights to enhance learning outcomes and academic excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/login" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 shadow-lg hover:shadow-xl">
                Get Started
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/dashboard" className="bg-white hover:bg-gray-50 text-blue-600 px-8 py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 border-2 border-blue-600">
                <BarChart3 className="w-5 h-5" />
                View Dashboard
              </Link>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1758270704534-fd9715bffc0e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZHVjYXRpb24lMjBzdHVkZW50JTIwbGVhcm5pbmclMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3MDg4NjY4NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Education Technology"
                className="w-full h-auto"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-200 rounded-full opacity-50 blur-2xl"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-purple-200 rounded-full opacity-50 blur-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

