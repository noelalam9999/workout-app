'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams, useSearchParams } from 'next/navigation';
import { ArrowLeft, CheckCircle2, Circle, Search, ExternalLink } from 'lucide-react';
import { LocalStorage, LocalWorkoutProgress } from '@/lib/localStorage';
import { kettlebellAndBagWorkouts } from '@/lib/workoutData';
import { format } from 'date-fns';

export default function WorkoutDetailPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const date = params.date as string;
  const type = searchParams.get('type') || 'zone2';
  const week = searchParams.get('week') || '1';

  const [progress, setProgress] = useState<LocalWorkoutProgress | null>(null);
  const [selectedExercise, setSelectedExercise] = useState<string | null>(null);

  useEffect(() => {
    const workoutId = `${date}-${type}`;
    const savedProgress = LocalStorage.getWorkoutById(workoutId);
    setProgress(savedProgress || {
      workoutId,
      date,
      completed: false,
      exercises: []
    });
  }, [date, type]);

  const getWorkoutData = () => {
    switch (type) {
      case 'zone2':
        return kettlebellAndBagWorkouts.zone2;
      case 'vo2max':
        return kettlebellAndBagWorkouts.vo2max;
      case 'strength':
        return kettlebellAndBagWorkouts.strength.workouts.lowerBodyStrength;
      case 'stability':
        return kettlebellAndBagWorkouts.stability;
      default:
        return null;
    }
  };

  const workoutData = getWorkoutData();

  const toggleWorkoutComplete = () => {
    if (!progress) return;

    const updatedProgress = {
      ...progress,
      completed: !progress.completed,
      completedAt: !progress.completed ? new Date().toISOString() : undefined
    };

    setProgress(updatedProgress);
    LocalStorage.saveWorkoutProgress(updatedProgress);
  };

  const toggleExerciseComplete = (exerciseId: string) => {
    if (!progress) return;

    const exercises = progress.exercises || [];
    const existingIndex = exercises.findIndex(e => e.exerciseId === exerciseId);

    let updatedExercises;
    if (existingIndex >= 0) {
      updatedExercises = [...exercises];
      updatedExercises[existingIndex] = {
        ...updatedExercises[existingIndex],
        completed: !updatedExercises[existingIndex].completed
      };
    } else {
      updatedExercises = [...exercises, { exerciseId, completed: true }];
    }

    const updatedProgress = {
      ...progress,
      exercises: updatedExercises
    };

    setProgress(updatedProgress);
    LocalStorage.saveWorkoutProgress(updatedProgress);
  };

  const isExerciseCompleted = (exerciseId: string) => {
    return progress?.exercises?.some(e => e.exerciseId === exerciseId && e.completed) || false;
  };

  const searchExercise = (exerciseName: string) => {
    const query = encodeURIComponent(`${exerciseName} technique tutorial`);
    window.open(`https://www.google.com/search?q=${query}`, '_blank');
  };

  if (!workoutData) {
    return (
      <div className="min-h-screen bg-black p-6">
        <Link href="/calendar" className="flex items-center gap-2 text-gray-400 mb-4">
          <ArrowLeft className="w-5 h-5" />
          Back to Calendar
        </Link>
        <p>Workout type not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black p-6 pb-24">
      <div className="mb-6">
        <Link href="/calendar" className="flex items-center gap-2 text-gray-400 mb-4">
          <ArrowLeft className="w-5 h-5" />
          Back to Calendar
        </Link>
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-2xl font-bold">{workoutData.title}</h1>
          <button
            onClick={toggleWorkoutComplete}
            className="p-2 active:scale-95 transition-transform"
          >
            {progress?.completed ? (
              <CheckCircle2 className="w-8 h-8 text-green-400" />
            ) : (
              <Circle className="w-8 h-8 text-gray-400" />
            )}
          </button>
        </div>
        <p className="text-sm text-gray-400">{format(new Date(date), 'EEEE, MMMM d, yyyy')} • Week {week}</p>
      </div>

      {'description' in workoutData && workoutData.description && (
        <div className="bg-gray-900 rounded-xl p-4 mb-6 border border-gray-700">
          <p className="text-sm text-gray-300">{workoutData.description}</p>
        </div>
      )}

      <div className="space-y-4">
        {type === 'vo2max' && 'workouts' in workoutData ? (
          workoutData.workouts.map((workout, workoutIndex) => (
            <div key={workoutIndex} className="bg-gray-900 rounded-xl border border-gray-700">
              <div className="p-4 border-b border-gray-700">
                <h3 className="font-semibold text-lg">{workout.type}</h3>
              </div>
              {workout.exercises.map((exercise, exIndex) => {
                const exerciseId = `${workoutIndex}-${exIndex}`;
                const isCompleted = isExerciseCompleted(exerciseId);

                return (
                  <div key={exIndex} className="p-4 border-b border-gray-800 last:border-b-0">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h4 className="font-semibold mb-1">{exercise.exercise}</h4>
                        <div className="text-sm text-gray-400 space-y-1">
                          {'sets' in exercise && exercise.sets && <p>Sets: {exercise.sets}</p>}
                          {'duration' in exercise && exercise.duration && <p>Duration: {exercise.duration}</p>}
                          {'intensity' in exercise && exercise.intensity && <p>Intensity: {exercise.intensity}</p>}
                        </div>
                      </div>
                      <div className="flex gap-2 ml-2">
                        <button
                          onClick={() => searchExercise(exercise.exercise)}
                          className="p-2 bg-blue-600 rounded-lg active:scale-95 transition-transform"
                        >
                          <Search className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => toggleExerciseComplete(exerciseId)}
                          className="p-2 active:scale-95 transition-transform"
                        >
                          {isCompleted ? (
                            <CheckCircle2 className="w-6 h-6 text-green-400" />
                          ) : (
                            <Circle className="w-6 h-6 text-gray-400" />
                          )}
                        </button>
                      </div>
                    </div>

                    {exercise.notes && (
                      <div className="bg-gray-800 rounded-lg p-3 mb-2">
                        <p className="text-xs text-gray-400 mb-1">Instructions:</p>
                        <p className="text-sm whitespace-pre-line text-gray-300">{exercise.notes}</p>
                      </div>
                    )}

                    {exercise.tips && (
                      <div className="bg-blue-900/30 rounded-lg p-3 border border-blue-800/50">
                        <p className="text-xs text-blue-400 mb-1">💡 Tips:</p>
                        <p className="text-sm text-gray-300">{exercise.tips}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))
        ) : 'exercises' in workoutData ? (
          workoutData.exercises.map((exercise, index) => {
            const exerciseId = `${index}`;
            const isCompleted = isExerciseCompleted(exerciseId);

            return (
              <div key={index} className="bg-gray-900 rounded-xl p-4 border border-gray-700">
                  <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-2">{exercise.exercise}</h3>
                    <div className="text-sm text-gray-400 space-y-1">
                      {'sets' in exercise && exercise.sets && <p>Sets: {exercise.sets}</p>}
                      {'reps' in exercise && exercise.reps && <p>Reps: {exercise.reps}</p>}
                      {'duration' in exercise && exercise.duration && <p>Duration: {exercise.duration}</p>}
                      {'intensity' in exercise && exercise.intensity && <p>Intensity: {exercise.intensity}</p>}
                    </div>
                  </div>
                  <div className="flex gap-2 ml-2">
                    <button
                      onClick={() => searchExercise(exercise.exercise)}
                      className="p-2 bg-blue-600 rounded-lg active:scale-95 transition-transform"
                    >
                      <Search className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => toggleExerciseComplete(exerciseId)}
                      className="p-2 active:scale-95 transition-transform"
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="w-6 h-6 text-green-400" />
                      ) : (
                        <Circle className="w-6 h-6 text-gray-400" />
                      )}
                    </button>
                  </div>
                </div>

                {exercise.notes && (
                  <div className="bg-gray-800 rounded-lg p-3 mb-2">
                    <p className="text-xs text-gray-400 mb-1">Instructions:</p>
                    <p className="text-sm whitespace-pre-line text-gray-300">{exercise.notes}</p>
                  </div>
                )}

                {'tips' in exercise && exercise.tips && (
                  <div className="bg-blue-900/30 rounded-lg p-3 border border-blue-800/50">
                    <p className="text-xs text-blue-400 mb-1">💡 Tips:</p>
                    <p className="text-sm text-gray-300">{exercise.tips}</p>
                  </div>
                )}
              </div>
            );
          })
        ) : null}
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black to-transparent p-6">
        <button
          onClick={toggleWorkoutComplete}
          className={`w-full max-w-md mx-auto block py-4 rounded-xl font-semibold text-lg active:scale-95 transition-transform ${
            progress?.completed
              ? 'bg-green-600'
              : 'bg-gradient-to-r from-blue-600 to-purple-600'
          }`}
        >
          {progress?.completed ? '✓ Workout Completed' : 'Mark Workout Complete'}
        </button>
      </div>
    </div>
  );
}
