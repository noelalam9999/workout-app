'use client';

import Link from 'next/link';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { corePrinciples } from '@/lib/workoutData';

export default function PrinciplesPage() {
  return (
    <div className="min-h-screen bg-black p-6">
      <div className="mb-6">
        <Link href="/" className="flex items-center gap-2 text-gray-400 mb-4">
          <ArrowLeft className="w-5 h-5" />
          Back
        </Link>
        <h1 className="text-3xl font-bold mb-2">Core Principles</h1>
        <p className="text-gray-400">From Outlive by Dr. Peter Attia</p>
      </div>

      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl p-6 mb-6 border border-indigo-500">
        <div className="flex items-start gap-4">
          <BookOpen className="w-8 h-8 flex-shrink-0 mt-1" />
          <div>
            <h2 className="text-xl font-bold mb-3">The Philosophy</h2>
            <p className="text-sm text-gray-100 leading-relaxed">
              Stop "exercising" aimlessly. Start training with purpose. Every workout is preparing you for 
              the physical tasks you want to accomplish in your 80s, 90s, and 100s.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4 mb-6">
        {corePrinciples.map((principle, index) => {
          const colors = [
            'from-blue-600 to-cyan-600',
            'from-green-600 to-teal-600',
            'from-purple-600 to-pink-600',
            'from-orange-600 to-red-600',
            'from-yellow-600 to-orange-600',
            'from-red-600 to-pink-600',
          ];

          return (
            <div key={index} className="bg-gray-900 rounded-xl border border-gray-700 overflow-hidden">
              <div className={`bg-gradient-to-r ${colors[index % colors.length]} p-4`}>
                <h3 className="font-bold text-lg">{principle.title}</h3>
              </div>
              <div className="p-5">
                <p className="text-sm text-gray-300 leading-relaxed">{principle.description}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="space-y-4">
        <div className="bg-gray-900 rounded-xl p-5 border border-gray-700">
          <h3 className="font-semibold text-lg mb-3">The Four Pillars</h3>
          <div className="space-y-3">
            <div className="bg-blue-900/30 rounded-lg p-4 border border-blue-700">
              <h4 className="font-semibold text-blue-400 mb-2">1. Zone 2 Aerobic Training</h4>
              <p className="text-sm text-gray-300">Mitochondrial efficiency and metabolic health. 3-4 hours per week minimum.</p>
            </div>
            <div className="bg-red-900/30 rounded-lg p-4 border border-red-700">
              <h4 className="font-semibold text-red-400 mb-2">2. VO2 Max Work</h4>
              <p className="text-sm text-gray-300">Maximum aerobic capacity. Strongest predictor of longevity.</p>
            </div>
            <div className="bg-green-900/30 rounded-lg p-4 border border-green-700">
              <h4 className="font-semibold text-green-400 mb-2">3. Strength Training</h4>
              <p className="text-sm text-gray-300">Muscle mass and functional strength, especially carrying capacity.</p>
            </div>
            <div className="bg-purple-900/30 rounded-lg p-4 border border-purple-700">
              <h4 className="font-semibold text-purple-400 mb-2">4. Stability</h4>
              <p className="text-sm text-gray-300">Foundation for injury-free movement. Do this every day.</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl p-5 border border-gray-700">
          <h3 className="font-semibold text-lg mb-3">Nutrition Support</h3>
          <div className="space-y-2 text-sm text-gray-300">
            <p>• <span className="text-green-400 font-semibold">Protein:</span> 1.6-2.2 g/kg body weight per day minimum</p>
            <p>• Essential for muscle mass maintenance and growth</p>
            <p>• Supports recovery and adaptation to training</p>
            <p>• Distribute protein intake throughout the day</p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl p-5 border border-gray-700">
          <h3 className="font-semibold text-lg mb-3">Recovery is Critical</h3>
          <div className="space-y-2 text-sm text-gray-300">
            <p>• <span className="text-blue-400 font-semibold">Sleep:</span> 7-9 hours per night</p>
            <p>• <span className="text-purple-400 font-semibold">Rest Days:</span> Minimum one full rest day per week</p>
            <p>• <span className="text-green-400 font-semibold">Active Recovery:</span> Walking, light yoga on rest days</p>
            <p>• <span className="text-orange-400 font-semibold">Stress Management:</span> High cortisol impairs recovery</p>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-gradient-to-r from-pink-600 to-purple-600 rounded-xl p-6 border border-pink-500">
        <h3 className="font-bold text-xl mb-3">Start Today</h3>
        <p className="text-sm text-gray-100 leading-relaxed mb-4">
          You're not training for next month or next year - you're training for the next 50-70 years.
        </p>
        <p className="text-sm text-gray-100 leading-relaxed font-semibold">
          Your 90-year-old self will thank you.
        </p>
      </div>
    </div>
  );
}
