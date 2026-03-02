'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Circle } from 'lucide-react';
import { LocalStorage } from '@/lib/localStorage';
import { workoutPhases } from '@/lib/workoutData';
import { format, addDays, startOfWeek, isSameDay } from 'date-fns';

export default function CalendarPage() {
  const [currentWeek, setCurrentWeek] = useState(1);
  const [currentPhase, setCurrentPhase] = useState(1);
  const [startDate, setStartDate] = useState(new Date());
  const [completedWorkouts, setCompletedWorkouts] = useState<Set<string>>(new Set());

  useEffect(() => {
    const settings = LocalStorage.getUserSettings();
    setCurrentWeek(settings.currentWeek || 1);
    setCurrentPhase(settings.currentPhase || 1);
    setStartDate(new Date(settings.startDate || new Date()));

    const progress = LocalStorage.getWorkoutProgress();
    const completed = new Set(
      progress.filter(p => p.completed).map(p => p.date)
    );
    setCompletedWorkouts(completed);
  }, []);

  const getPhaseForWeek = (week: number) => {
    return workoutPhases.find(phase => phase.weeks.includes(week));
  };

  const currentPhaseData = getPhaseForWeek(currentWeek);

  const getWeekDates = () => {
    const weekStart = addDays(startDate, (currentWeek - 1) * 7);
    const dates = [];
    for (let i = 0; i < 7; i++) {
      dates.push(addDays(weekStart, i));
    }
    return dates;
  };

  const getDayWorkout = (dayIndex: number) => {
    if (!currentPhaseData) return null;
    
    const { structure } = currentPhaseData;
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const dayName = dayNames[dayIndex];

    if (currentPhase === 1) {
      if ([1, 3, 5].includes(dayIndex)) return { type: 'zone2', name: 'Zone 2 Cardio' };
      if (dayIndex === 0) return { type: 'rest', name: 'Rest Day' };
      if ([2, 4].includes(dayIndex)) return { type: 'strength', name: 'Strength Training' };
      return { type: 'stability', name: 'Stability Only' };
    }

    if (currentPhase >= 3) {
      if (dayIndex === 1) return { type: 'zone2', name: 'Zone 2 + Lower Strength' };
      if (dayIndex === 2) return { type: 'strength', name: 'Upper Pulling' };
      if (dayIndex === 3) return { type: 'zone2', name: 'Zone 2 Cardio' };
      if (dayIndex === 4) return { type: 'strength', name: 'Upper Pushing' };
      if (dayIndex === 5) return { type: 'zone2', name: 'Zone 2 Cardio' };
      if (dayIndex === 6) return { type: 'vo2max', name: 'Lower Power + VO2 Max' };
      return { type: 'rest', name: 'Active Recovery' };
    }

    return { type: 'mixed', name: 'Mixed Training' };
  };

  const weekDates = getWeekDates();

  const getWorkoutColor = (type: string) => {
    switch (type) {
      case 'zone2': return 'bg-blue-600';
      case 'vo2max': return 'bg-red-600';
      case 'strength': return 'bg-green-600';
      case 'stability': return 'bg-purple-600';
      case 'rest': return 'bg-gray-600';
      default: return 'bg-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-black p-6">
      <div className="mb-6">
        <Link href="/" className="flex items-center gap-2 text-gray-400 mb-4">
          <ArrowLeft className="w-5 h-5" />
          Back
        </Link>
        <h1 className="text-3xl font-bold mb-2">Workout Calendar</h1>
        <p className="text-gray-400">90-Day Training Plan</p>
      </div>

      <div className="bg-gray-900 rounded-xl p-4 mb-6 border border-gray-700">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-xl font-semibold">Week {currentWeek} of 30</h2>
            <p className="text-sm text-gray-400">Phase {currentPhase}: {currentPhaseData?.name}</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentWeek(Math.max(1, currentWeek - 1))}
              disabled={currentWeek === 1}
              className="px-4 py-2 bg-gray-800 rounded-lg disabled:opacity-50"
            >
              ←
            </button>
            <button
              onClick={() => setCurrentWeek(Math.min(30, currentWeek + 1))}
              disabled={currentWeek === 30}
              className="px-4 py-2 bg-gray-800 rounded-lg disabled:opacity-50"
            >
              →
            </button>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-3 mb-4">
          <p className="text-xs text-gray-400 mb-1">Focus:</p>
          <p className="text-sm">{currentPhaseData?.focus}</p>
        </div>
      </div>

      <div className="space-y-3">
        {weekDates.map((date, index) => {
          const workout = getDayWorkout(index);
          const dateStr = format(date, 'yyyy-MM-dd');
          const isCompleted = completedWorkouts.has(dateStr);
          const isToday = isSameDay(date, new Date());

          return (
            <Link
              key={index}
              href={`/workout/${dateStr}?type=${workout?.type}&week=${currentWeek}`}
              className={`block ${getWorkoutColor(workout?.type || 'mixed')} rounded-xl p-4 border-2 ${
                isToday ? 'border-yellow-400' : 'border-transparent'
              } active:scale-95 transition-transform`}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-sm font-medium">{format(date, 'EEEE, MMM d')}</p>
                    {isToday && (
                      <span className="text-xs bg-yellow-400 text-black px-2 py-0.5 rounded-full font-semibold">
                        Today
                      </span>
                    )}
                  </div>
                  <p className="text-lg font-semibold">{workout?.name}</p>
                </div>
                <div>
                  {isCompleted ? (
                    <CheckCircle2 className="w-8 h-8 text-green-400" />
                  ) : (
                    <Circle className="w-8 h-8 text-white/50" />
                  )}
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="mt-6 bg-gray-900 rounded-xl p-4 border border-gray-700">
        <h3 className="font-semibold mb-3">This Week's Structure</h3>
        <div className="space-y-2 text-sm text-gray-300">
          <p>• Zone 2: {currentPhaseData?.structure.zone2.frequency}x per week, {currentPhaseData?.structure.zone2.duration}</p>
          {currentPhaseData?.structure.vo2max && (
            <p>• VO2 Max: {currentPhaseData.structure.vo2max.frequency}x per week</p>
          )}
          <p>• Strength: {currentPhaseData?.structure.strength.frequency}x per week</p>
          <p>• Stability: {currentPhaseData?.structure.stability.frequency}x per week, {currentPhaseData?.structure.stability.duration}</p>
        </div>
      </div>
    </div>
  );
}
