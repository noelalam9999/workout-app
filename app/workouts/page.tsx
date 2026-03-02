'use client';

import Link from 'next/link';
import { ArrowLeft, Dumbbell, Heart, Zap, Target } from 'lucide-react';
import { kettlebellAndBagWorkouts } from '@/lib/workoutData';

export default function WorkoutsPage() {
  return (
    <div className="min-h-screen bg-black p-6">
      <div className="mb-6">
        <Link href="/" className="flex items-center gap-2 text-gray-400 mb-4">
          <ArrowLeft className="w-5 h-5" />
          Back
        </Link>
        <h1 className="text-3xl font-bold mb-2">Browse Workouts</h1>
        <p className="text-gray-400">Kettlebell & Heavy Bag Edition</p>
      </div>

      <div className="space-y-4">
        <Link
          href="/workouts/zone2"
          className="block bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl p-6 border border-blue-500 active:scale-95 transition-transform"
        >
          <div className="flex items-start gap-4">
            <Heart className="w-8 h-8 flex-shrink-0" />
            <div>
              <h2 className="text-xl font-semibold mb-2">Zone 2 Cardio</h2>
              <p className="text-sm text-gray-100 mb-3">
                Light continuous boxing on the heavy bag. Conversational pace, 70-75% max heart rate.
              </p>
              <div className="flex gap-2">
                <span className="text-xs bg-blue-500/30 px-2 py-1 rounded">30-60 min</span>
                <span className="text-xs bg-blue-500/30 px-2 py-1 rounded">Heavy Bag</span>
              </div>
            </div>
          </div>
        </Link>

        <Link
          href="/workouts/vo2max"
          className="block bg-gradient-to-r from-red-600 to-orange-600 rounded-xl p-6 border border-red-500 active:scale-95 transition-transform"
        >
          <div className="flex items-start gap-4">
            <Zap className="w-8 h-8 flex-shrink-0" />
            <div>
              <h2 className="text-xl font-semibold mb-2">VO2 Max HIIT</h2>
              <p className="text-sm text-gray-100 mb-3">
                Maximum intensity intervals on the heavy bag. 8-9/10 effort, you should be gasping for air.
              </p>
              <div className="flex gap-2 flex-wrap">
                <span className="text-xs bg-red-500/30 px-2 py-1 rounded">4x4 Protocol</span>
                <span className="text-xs bg-red-500/30 px-2 py-1 rounded">Tabata</span>
                <span className="text-xs bg-red-500/30 px-2 py-1 rounded">Heavy Bag</span>
              </div>
            </div>
          </div>
        </Link>

        <Link
          href="/workouts/strength"
          className="block bg-gradient-to-r from-green-600 to-teal-600 rounded-xl p-6 border border-green-500 active:scale-95 transition-transform"
        >
          <div className="flex items-start gap-4">
            <Dumbbell className="w-8 h-8 flex-shrink-0" />
            <div>
              <h2 className="text-xl font-semibold mb-2">Strength Training</h2>
              <p className="text-sm text-gray-100 mb-3">
                Functional kettlebell workouts. 4-day split: Lower Body, Upper Pulling, Lower Power, Upper Pushing.
              </p>
              <div className="flex gap-2 flex-wrap">
                <span className="text-xs bg-green-500/30 px-2 py-1 rounded">Kettlebells</span>
                <span className="text-xs bg-green-500/30 px-2 py-1 rounded">4 Workouts</span>
              </div>
            </div>
          </div>
        </Link>

        <Link
          href="/workouts/stability"
          className="block bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl p-6 border border-purple-500 active:scale-95 transition-transform"
        >
          <div className="flex items-start gap-4">
            <Target className="w-8 h-8 flex-shrink-0" />
            <div>
              <h2 className="text-xl font-semibold mb-2">Daily Stability</h2>
              <p className="text-sm text-gray-100 mb-3">
                Foundation for injury-free movement. Breathing, balance, core work. Do this EVERY day.
              </p>
              <div className="flex gap-2">
                <span className="text-xs bg-purple-500/30 px-2 py-1 rounded">10-15 min</span>
                <span className="text-xs bg-purple-500/30 px-2 py-1 rounded">Daily</span>
              </div>
            </div>
          </div>
        </Link>
      </div>

      <div className="mt-6 bg-gray-900 rounded-xl p-4 border border-gray-700">
        <h3 className="font-semibold mb-3">About These Workouts</h3>
        <p className="text-sm text-gray-300 leading-relaxed">
          All workouts are adapted from Dr. Peter Attia's <span className="font-semibold">Outlive</span> for 
          kettlebell and heavy bag training. Each workout includes detailed instructions, proper form cues, 
          and the ability to search for video tutorials.
        </p>
      </div>
    </div>
  );
}
