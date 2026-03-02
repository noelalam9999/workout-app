'use client';

import Link from 'next/link';
import { ArrowLeft, Search, AlertCircle } from 'lucide-react';
import { kettlebellAndBagWorkouts } from '@/lib/workoutData';

export default function VO2MaxPage() {
  const workout = kettlebellAndBagWorkouts.vo2max;

  const searchExercise = (exerciseName: string) => {
    const query = encodeURIComponent(`${exerciseName} technique tutorial`);
    window.open(`https://www.google.com/search?q=${query}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-black p-6">
      <div className="mb-6">
        <Link href="/workouts" className="flex items-center gap-2 text-gray-400 mb-4">
          <ArrowLeft className="w-5 h-5" />
          Back to Workouts
        </Link>
        <h1 className="text-3xl font-bold mb-2">{workout.title}</h1>
      </div>

      <div className="bg-red-900/30 rounded-xl p-4 mb-4 border border-red-700">
        <p className="text-sm text-gray-200">{workout.description}</p>
      </div>

      <div className="bg-orange-900/30 rounded-xl p-4 mb-6 border border-orange-700 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
        <div className="text-sm text-gray-200">
          <p className="font-semibold mb-1">Important:</p>
          <p>This is HIGH intensity work. If you're new to fitness, wait until Phase 2 (Weeks 7-8) before starting VO2 max training.</p>
        </div>
      </div>

      <div className="space-y-6">
        {workout.workouts.map((workoutType, workoutIndex) => (
          <div key={workoutIndex} className="bg-gray-900 rounded-xl border border-gray-700 overflow-hidden">
            <div className="bg-gradient-to-r from-red-600 to-orange-600 p-4">
              <h2 className="text-xl font-bold">{workoutType.type}</h2>
            </div>

            <div className="p-5 space-y-4">
              {workoutType.exercises.map((exercise, exIndex) => (
                <div key={exIndex} className="bg-gray-800 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-lg font-semibold flex-1">{exercise.exercise}</h3>
                    <button
                      onClick={() => searchExercise(exercise.exercise)}
                      className="p-2 bg-red-600 rounded-lg active:scale-95 transition-transform ml-2"
                    >
                      <Search className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="space-y-3">
                    <div className="flex gap-3 flex-wrap text-sm">
                      {exercise.sets && (
                        <span className="bg-red-600/20 text-red-300 px-3 py-1 rounded-full border border-red-600/50">
                          {exercise.sets} rounds
                        </span>
                      )}
                      {exercise.duration && (
                        <span className="bg-blue-600/20 text-blue-300 px-3 py-1 rounded-full border border-blue-600/50">
                          {exercise.duration}
                        </span>
                      )}
                      {exercise.intensity && (
                        <span className="bg-orange-600/20 text-orange-300 px-3 py-1 rounded-full border border-orange-600/50">
                          {exercise.intensity}
                        </span>
                      )}
                    </div>

                    {exercise.notes && (
                      <div className="bg-gray-900 rounded-lg p-4 border border-gray-700">
                        <p className="text-xs text-gray-400 mb-2 font-semibold">Instructions:</p>
                        <p className="text-sm whitespace-pre-line text-gray-300">{exercise.notes}</p>
                      </div>
                    )}

                    {exercise.tips && (
                      <div className="bg-red-900/30 rounded-lg p-4 border border-red-800/50">
                        <p className="text-xs text-red-400 mb-2 font-semibold">💡 Pro Tips:</p>
                        <p className="text-sm text-gray-300">{exercise.tips}</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 bg-gray-900 rounded-xl p-4 border border-gray-700">
        <h3 className="font-semibold mb-2 text-lg">Why VO2 Max Training?</h3>
        <ul className="text-sm text-gray-300 space-y-2">
          <li>• Strongest predictor of longevity</li>
          <li>• Increases maximum aerobic capacity</li>
          <li>• Improves cardiovascular efficiency</li>
          <li>• Goal: Top 75th percentile minimum (top 5% ideal)</li>
          <li>• 1x per week is sufficient for most people</li>
        </ul>
      </div>
    </div>
  );
}
