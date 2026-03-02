'use client';

import Link from 'next/link';
import { ArrowLeft, Search } from 'lucide-react';
import { kettlebellAndBagWorkouts } from '@/lib/workoutData';

export default function StabilityPage() {
  const workout = kettlebellAndBagWorkouts.stability;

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

      <div className="bg-purple-900/30 rounded-xl p-4 mb-6 border border-purple-700">
        <p className="text-sm text-gray-200">{workout.description}</p>
      </div>

      <div className="bg-red-900/30 rounded-xl p-4 mb-6 border border-red-700">
        <p className="text-sm font-semibold text-red-300">
          ⚠️ Do this EVERY day. Stability is the foundation that prevents injuries and allows you to train safely for decades.
        </p>
      </div>

      <div className="space-y-4">
        {workout.exercises.map((exercise, index) => (
          <div key={index} className="bg-gray-900 rounded-xl p-5 border border-gray-700">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-2">{exercise.exercise}</h3>
                <div className="flex gap-3 flex-wrap text-sm">
                  {exercise.reps && (
                    <span className="bg-purple-600/20 text-purple-300 px-3 py-1 rounded-full border border-purple-600/50">
                      {exercise.reps}
                    </span>
                  )}
                  {exercise.duration && (
                    <span className="bg-blue-600/20 text-blue-300 px-3 py-1 rounded-full border border-blue-600/50">
                      {exercise.duration}
                    </span>
                  )}
                </div>
              </div>
              <button
                onClick={() => searchExercise(exercise.exercise)}
                className="p-2 bg-purple-600 rounded-lg active:scale-95 transition-transform ml-2"
              >
                <Search className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              {exercise.notes && (
                <div className="bg-gray-800 rounded-lg p-4">
                  <p className="text-xs text-gray-400 mb-2 font-semibold">Instructions:</p>
                  <p className="text-sm whitespace-pre-line text-gray-300">{exercise.notes}</p>
                </div>
              )}

              {exercise.tips && (
                <div className="bg-purple-900/30 rounded-lg p-4 border border-purple-800/50">
                  <p className="text-xs text-purple-400 mb-2 font-semibold">💡 Pro Tips:</p>
                  <p className="text-sm text-gray-300">{exercise.tips}</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 bg-gray-900 rounded-xl p-4 border border-gray-700">
        <h3 className="font-semibold mb-2 text-lg">Why Daily Stability Work?</h3>
        <ul className="text-sm text-gray-300 space-y-2">
          <li>• Prevents injuries that stem from chronic weakness</li>
          <li>• Allows you to lift heavier weights safely</li>
          <li>• Improves force transmission (like a race car chassis)</li>
          <li>• Builds balance and coordination for longevity</li>
          <li>• Only 10-15 minutes per day required</li>
        </ul>
      </div>

      <div className="mt-4 bg-blue-900/30 rounded-xl p-4 border border-blue-700">
        <h3 className="font-semibold mb-2">Dr. Attia's Philosophy:</h3>
        <p className="text-sm text-gray-300 italic">
          "Stability is like the foundation of a house. You can't build a strong structure on a weak foundation. 
          Most 'acute' injuries are actually the result of chronic stability deficits."
        </p>
      </div>
    </div>
  );
}
