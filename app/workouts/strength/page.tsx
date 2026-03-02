'use client';

import Link from 'next/link';
import { ArrowLeft, Search } from 'lucide-react';
import { kettlebellAndBagWorkouts } from '@/lib/workoutData';

export default function StrengthPage() {
  const { strength } = kettlebellAndBagWorkouts;

  const searchExercise = (exerciseName: string) => {
    const query = encodeURIComponent(`${exerciseName} kettlebell technique tutorial`);
    window.open(`https://www.google.com/search?q=${query}`, '_blank');
  };

  const workouts = [
    { key: 'lowerBodyStrength', data: strength.workouts.lowerBodyStrength, color: 'from-green-600 to-emerald-600' },
    { key: 'upperBodyPulling', data: strength.workouts.upperBodyPulling, color: 'from-blue-600 to-cyan-600' },
    { key: 'lowerBodyPower', data: strength.workouts.lowerBodyPower, color: 'from-orange-600 to-red-600' },
    { key: 'upperBodyPushing', data: strength.workouts.upperBodyPushing, color: 'from-purple-600 to-pink-600' },
  ];

  return (
    <div className="min-h-screen bg-black p-6">
      <div className="mb-6">
        <Link href="/workouts" className="flex items-center gap-2 text-gray-400 mb-4">
          <ArrowLeft className="w-5 h-5" />
          Back to Workouts
        </Link>
        <h1 className="text-3xl font-bold mb-2">Strength Training</h1>
        <p className="text-gray-400">4-Day Kettlebell Split</p>
      </div>

      <div className="bg-green-900/30 rounded-xl p-4 mb-6 border border-green-700">
        <p className="text-sm text-gray-200">{strength.description}</p>
      </div>

      <div className="space-y-6">
        {workouts.map(({ data, color }, workoutIndex) => (
          <div key={workoutIndex} className="bg-gray-900 rounded-xl border border-gray-700 overflow-hidden">
            <div className={`bg-gradient-to-r ${color} p-4`}>
              <h2 className="text-xl font-bold">{data.title}</h2>
            </div>

            <div className="p-5 space-y-4">
              {data.exercises.map((exercise, exIndex) => (
                <div key={exIndex} className="bg-gray-800 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-lg font-semibold flex-1">{exercise.exercise}</h3>
                    <button
                      onClick={() => searchExercise(exercise.exercise)}
                      className="p-2 bg-green-600 rounded-lg active:scale-95 transition-transform ml-2"
                    >
                      <Search className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="space-y-3">
                    <div className="flex gap-3 flex-wrap text-sm">
                      {exercise.sets && (
                        <span className="bg-green-600/20 text-green-300 px-3 py-1 rounded-full border border-green-600/50">
                          {exercise.sets} sets
                        </span>
                      )}
                      {'reps' in exercise && exercise.reps && (
                        <span className="bg-blue-600/20 text-blue-300 px-3 py-1 rounded-full border border-blue-600/50">
                          {exercise.reps}
                        </span>
                      )}
                      {'duration' in exercise && exercise.duration && (
                        <span className="bg-purple-600/20 text-purple-300 px-3 py-1 rounded-full border border-purple-600/50">
                          {exercise.duration}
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
                      <div className="bg-green-900/30 rounded-lg p-4 border border-green-800/50">
                        <p className="text-xs text-green-400 mb-2 font-semibold">💡 Pro Tips:</p>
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
        <h3 className="font-semibold mb-2 text-lg">Why Kettlebell Training?</h3>
        <ul className="text-sm text-gray-300 space-y-2">
          <li>• Functional strength for real-world movements</li>
          <li>• Focus on carrying capacity (#1 longevity marker)</li>
          <li>• Builds muscle mass to prevent age-related decline</li>
          <li>• Eccentric strength prevents injuries</li>
          <li>• Train for your 80-100 year old self NOW</li>
        </ul>
      </div>

      <div className="mt-4 bg-blue-900/30 rounded-xl p-4 border border-blue-700">
        <h3 className="font-semibold mb-2">Key Principles:</h3>
        <ul className="text-sm text-gray-300 space-y-2">
          <li>• <span className="text-blue-400 font-semibold">Stability First:</span> Never sacrifice form for weight</li>
          <li>• <span className="text-blue-400 font-semibold">Eccentric Focus:</span> 3-4 second lowering phase on every rep</li>
          <li>• <span className="text-blue-400 font-semibold">Progressive Overload:</span> Gradually increase weight over time</li>
        </ul>
      </div>
    </div>
  );
}
