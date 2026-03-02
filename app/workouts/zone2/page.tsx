'use client';

import Link from 'next/link';
import { ArrowLeft, Search } from 'lucide-react';
import { kettlebellAndBagWorkouts } from '@/lib/workoutData';

export default function Zone2Page() {
  const workout = kettlebellAndBagWorkouts.zone2;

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

      <div className="bg-blue-900/30 rounded-xl p-4 mb-6 border border-blue-700">
        <p className="text-sm text-gray-200">{workout.description}</p>
      </div>

      <div className="space-y-4">
        {workout.exercises.map((exercise, index) => (
          <div key={index} className="bg-gray-900 rounded-xl p-5 border border-gray-700">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-xl font-semibold flex-1">{exercise.exercise}</h3>
              <button
                onClick={() => searchExercise(exercise.exercise)}
                className="p-2 bg-blue-600 rounded-lg active:scale-95 transition-transform ml-2"
              >
                <Search className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="flex gap-3 flex-wrap text-sm">
                {exercise.duration && (
                  <span className="bg-blue-600/20 text-blue-300 px-3 py-1 rounded-full border border-blue-600/50">
                    {exercise.duration}
                  </span>
                )}
                {exercise.intensity && (
                  <span className="bg-purple-600/20 text-purple-300 px-3 py-1 rounded-full border border-purple-600/50">
                    {exercise.intensity}
                  </span>
                )}
              </div>

              {exercise.notes && (
                <div className="bg-gray-800 rounded-lg p-4">
                  <p className="text-xs text-gray-400 mb-2 font-semibold">Instructions:</p>
                  <p className="text-sm whitespace-pre-line text-gray-300">{exercise.notes}</p>
                </div>
              )}

              {exercise.tips && (
                <div className="bg-blue-900/30 rounded-lg p-4 border border-blue-800/50">
                  <p className="text-xs text-blue-400 mb-2 font-semibold">💡 Pro Tips:</p>
                  <p className="text-sm text-gray-300">{exercise.tips}</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 bg-gray-900 rounded-xl p-4 border border-gray-700">
        <h3 className="font-semibold mb-2 text-lg">Why Zone 2 Training?</h3>
        <ul className="text-sm text-gray-300 space-y-2">
          <li>• Builds mitochondrial efficiency and density</li>
          <li>• Improves metabolic flexibility (fat burning)</li>
          <li>• Enhances cardiovascular health</li>
          <li>• Foundation for all other training</li>
          <li>• Minimum 3-4 hours per week recommended</li>
        </ul>
      </div>
    </div>
  );
}
