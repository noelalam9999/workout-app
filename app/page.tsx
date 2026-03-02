import Link from "next/link";
import { Calendar, Target, TrendingUp, Dumbbell } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black">
      <div className="p-6">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Outlive Workout</h1>
          <p className="text-gray-400">Train for your Centenarian Decathlon</p>
        </div>

        <div className="grid gap-4 mb-6">
          <Link
            href="/calendar"
            className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 flex items-center justify-between active:scale-95 transition-transform"
          >
            <div className="flex items-center gap-4">
              <Calendar className="w-8 h-8" />
              <div>
                <h2 className="text-xl font-semibold">Workout Calendar</h2>
                <p className="text-sm text-gray-200">View your 90-day plan</p>
              </div>
            </div>
          </Link>

          <Link
            href="/workouts"
            className="bg-gradient-to-r from-green-600 to-teal-600 rounded-xl p-6 flex items-center justify-between active:scale-95 transition-transform"
          >
            <div className="flex items-center gap-4">
              <Dumbbell className="w-8 h-8" />
              <div>
                <h2 className="text-xl font-semibold">Browse Workouts</h2>
                <p className="text-sm text-gray-200">Kettlebell & Heavy Bag</p>
              </div>
            </div>
          </Link>

          <Link
            href="/goals"
            className="bg-gradient-to-r from-orange-600 to-red-600 rounded-xl p-6 flex items-center justify-between active:scale-95 transition-transform"
          >
            <div className="flex items-center gap-4">
              <Target className="w-8 h-8" />
              <div>
                <h2 className="text-xl font-semibold">Goals & Benchmarks</h2>
                <p className="text-sm text-gray-200">Track your progress</p>
              </div>
            </div>
          </Link>

          <Link
            href="/principles"
            className="bg-gradient-to-r from-pink-600 to-purple-600 rounded-xl p-6 flex items-center justify-between active:scale-95 transition-transform"
          >
            <div className="flex items-center gap-4">
              <TrendingUp className="w-8 h-8" />
              <div>
                <h2 className="text-xl font-semibold">Core Principles</h2>
                <p className="text-sm text-gray-200">From Outlive by Dr. Attia</p>
              </div>
            </div>
          </Link>
        </div>

        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
          <h3 className="text-lg font-semibold mb-3">About This Plan</h3>
          <p className="text-gray-300 text-sm leading-relaxed mb-4">
            This 90-day workout plan is based on Dr. Peter Attia's book <span className="font-semibold">Outlive</span>, 
            adapted for kettlebell and heavy bag training.
          </p>
          <div className="bg-gray-900 rounded-lg p-4 border border-gray-700">
            <p className="text-xs text-gray-400 mb-2">Four Pillars of Training:</p>
            <ul className="text-sm space-y-1 text-gray-300">
              <li>• Zone 2 Aerobic Training (Heavy Bag)</li>
              <li>• VO2 Max Work (HIIT on Bag)</li>
              <li>• Strength Training (Kettlebells)</li>
              <li>• Daily Stability Work</li>
            </ul>
          </div>
        </div>

        <Link
          href="/settings"
          className="mt-6 block text-center text-gray-400 text-sm underline"
        >
          Settings & Notifications
        </Link>
      </div>
    </div>
  );
}
