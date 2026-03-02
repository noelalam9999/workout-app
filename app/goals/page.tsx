'use client';

import Link from 'next/link';
import { ArrowLeft, Target, Heart, Zap } from 'lucide-react';
import { goals } from '@/lib/workoutData';

export default function GoalsPage() {
  return (
    <div className="min-h-screen bg-black p-6">
      <div className="mb-6">
        <Link href="/" className="flex items-center gap-2 text-gray-400 mb-4">
          <ArrowLeft className="w-5 h-5" />
          Back
        </Link>
        <h1 className="text-3xl font-bold mb-2">Goals & Benchmarks</h1>
        <p className="text-gray-400">From Outlive by Dr. Peter Attia</p>
      </div>

      <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-xl p-6 mb-6 border border-orange-500">
        <h2 className="text-xl font-bold mb-3">The Centenarian Decathlon</h2>
        <p className="text-sm text-gray-100 leading-relaxed">
          What physical tasks do you want to be able to do when you're 80, 90, or 100 years old? 
          To be able to do X at 80, you need to be able to do 2X now.
        </p>
      </div>

      <div className="space-y-6">
        <section>
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-green-600 rounded-lg p-2">
              <Target className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold">Strength Goals</h2>
          </div>
          <div className="space-y-3">
            {goals.strength.map((goal, index) => (
              <div key={index} className="bg-gray-900 rounded-xl p-5 border border-gray-700">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-lg">{goal.name}</h3>
                  <span className="text-xs bg-green-600/20 text-green-300 px-2 py-1 rounded border border-green-600/50">
                    Target
                  </span>
                </div>
                <p className="text-green-400 font-mono text-sm mb-3">{goal.target}</p>
                <div className="bg-gray-800 rounded-lg p-3">
                  <p className="text-xs text-gray-400 mb-1">Why it matters:</p>
                  <p className="text-sm text-gray-300">{goal.importance}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-blue-600 rounded-lg p-2">
              <Heart className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold">Aerobic Goals</h2>
          </div>
          <div className="space-y-3">
            {goals.aerobic.map((goal, index) => (
              <div key={index} className="bg-gray-900 rounded-xl p-5 border border-gray-700">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-lg">{goal.name}</h3>
                  <span className="text-xs bg-blue-600/20 text-blue-300 px-2 py-1 rounded border border-blue-600/50">
                    Target
                  </span>
                </div>
                <p className="text-blue-400 font-mono text-sm mb-3">{goal.target}</p>
                <div className="bg-gray-800 rounded-lg p-3">
                  <p className="text-xs text-gray-400 mb-1">Why it matters:</p>
                  <p className="text-sm text-gray-300">{goal.importance}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-purple-600 rounded-lg p-2">
              <Zap className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold">Functional Goals</h2>
          </div>
          <div className="space-y-3">
            {goals.functional.map((goal, index) => (
              <div key={index} className="bg-gray-900 rounded-xl p-5 border border-gray-700">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-lg">{goal.name}</h3>
                  <span className="text-xs bg-purple-600/20 text-purple-300 px-2 py-1 rounded border border-purple-600/50">
                    Real-world
                  </span>
                </div>
                <p className="text-purple-400 font-mono text-sm mb-3">{goal.target}</p>
                <div className="bg-gray-800 rounded-lg p-3">
                  <p className="text-xs text-gray-400 mb-1">Why it matters:</p>
                  <p className="text-sm text-gray-300">{goal.importance}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="mt-6 bg-gradient-to-r from-yellow-600 to-orange-600 rounded-xl p-6 border border-yellow-500">
        <h3 className="font-bold text-lg mb-3">Remember</h3>
        <p className="text-sm text-gray-100 leading-relaxed italic">
          "It is impossible to produce superior performance unless you do something different from the majority." 
          <span className="block mt-2 text-right">- Sir John Templeton</span>
        </p>
        <p className="text-sm text-gray-100 leading-relaxed mt-4">
          The majority of people don't train with intentionality. They don't think about their 80-year-old selves. 
          You're different. You're training for your Centenarian Decathlon.
        </p>
      </div>
    </div>
  );
}
