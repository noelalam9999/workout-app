'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Bell, Calendar as CalendarIcon, Save } from 'lucide-react';
import { LocalStorage } from '@/lib/localStorage';
import { NotificationManager } from '@/lib/notifications';

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    notificationsEnabled: true,
    notificationTime: '09:00',
    startDate: new Date().toISOString().split('T')[0],
    currentPhase: 1,
    currentWeek: 1,
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const savedSettings = LocalStorage.getUserSettings();
    setSettings(savedSettings);
  }, []);

  const handleSave = async () => {
    LocalStorage.saveUserSettings(settings);
    
    if (settings.notificationsEnabled) {
      await NotificationManager.requestPermission();
      await NotificationManager.scheduleWorkoutNotification(settings.notificationTime);
    }
    
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleNotificationTest = async () => {
    const hasPermission = await NotificationManager.requestPermission();
    if (hasPermission) {
      NotificationManager.showImmediateNotification(
        'Test Notification',
        'Notifications are working! You\'ll receive workout reminders at your scheduled time.'
      );
    } else {
      alert('Please enable notifications in your browser settings.');
    }
  };

  return (
    <div className="min-h-screen bg-black p-6">
      <div className="mb-6">
        <Link href="/" className="flex items-center gap-2 text-gray-400 mb-4">
          <ArrowLeft className="w-5 h-5" />
          Back
        </Link>
        <h1 className="text-3xl font-bold mb-2">Settings</h1>
        <p className="text-gray-400">Customize your workout experience</p>
      </div>

      <div className="space-y-4">
        <div className="bg-gray-900 rounded-xl p-5 border border-gray-700">
          <div className="flex items-center gap-3 mb-4">
            <Bell className="w-6 h-6 text-blue-400" />
            <h2 className="text-xl font-semibold">Notifications</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Enable Notifications</p>
                <p className="text-sm text-gray-400">Get reminders for your workouts</p>
              </div>
              <button
                onClick={() => setSettings({ ...settings, notificationsEnabled: !settings.notificationsEnabled })}
                className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                  settings.notificationsEnabled ? 'bg-blue-600' : 'bg-gray-700'
                }`}
              >
                <span
                  className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                    settings.notificationsEnabled ? 'translate-x-7' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {settings.notificationsEnabled && (
              <>
                <div>
                  <label className="block mb-2 font-medium">Notification Time</label>
                  <input
                    type="time"
                    value={settings.notificationTime}
                    onChange={(e) => setSettings({ ...settings, notificationTime: e.target.value })}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white"
                  />
                  <p className="text-xs text-gray-400 mt-2">
                    You'll receive a daily reminder at this time
                  </p>
                </div>

                <button
                  onClick={handleNotificationTest}
                  className="w-full bg-blue-600/20 border border-blue-600 text-blue-400 rounded-lg px-4 py-3 font-medium active:scale-95 transition-transform"
                >
                  Test Notification
                </button>
              </>
            )}
          </div>
        </div>

        <div className="bg-gray-900 rounded-xl p-5 border border-gray-700">
          <div className="flex items-center gap-3 mb-4">
            <CalendarIcon className="w-6 h-6 text-green-400" />
            <h2 className="text-xl font-semibold">Program Settings</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block mb-2 font-medium">Start Date</label>
              <input
                type="date"
                value={settings.startDate}
                onChange={(e) => setSettings({ ...settings, startDate: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white"
              />
              <p className="text-xs text-gray-400 mt-2">
                The date you started or want to start the 90-day program
              </p>
            </div>

            <div>
              <label className="block mb-2 font-medium">Current Week</label>
              <input
                type="number"
                min="1"
                max="30"
                value={settings.currentWeek}
                onChange={(e) => setSettings({ ...settings, currentWeek: parseInt(e.target.value) })}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white"
              />
              <p className="text-xs text-gray-400 mt-2">
                Week 1-30 of the program
              </p>
            </div>

            <div>
              <label className="block mb-2 font-medium">Current Phase</label>
              <select
                value={settings.currentPhase}
                onChange={(e) => setSettings({ ...settings, currentPhase: parseInt(e.target.value) })}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white"
              >
                <option value={1}>Phase 1: Foundation (Weeks 1-4)</option>
                <option value={2}>Phase 2: Building Capacity (Weeks 5-8)</option>
                <option value={3}>Phase 3: Strength & Power (Weeks 9-12)</option>
                <option value={4}>Phase 4: Peak Performance (Weeks 13-18)</option>
                <option value={5}>Phase 5: Consolidation (Weeks 19-24)</option>
                <option value={6}>Phase 6: Peak & Sustain (Weeks 25-30+)</option>
              </select>
            </div>
          </div>
        </div>

        <button
          onClick={handleSave}
          className={`w-full py-4 rounded-xl font-semibold text-lg flex items-center justify-center gap-3 active:scale-95 transition-all ${
            saved
              ? 'bg-green-600'
              : 'bg-gradient-to-r from-blue-600 to-purple-600'
          }`}
        >
          {saved ? (
            <>
              <span>✓</span>
              <span>Settings Saved!</span>
            </>
          ) : (
            <>
              <Save className="w-5 h-5" />
              <span>Save Settings</span>
            </>
          )}
        </button>
      </div>

      <div className="mt-6 bg-gray-900 rounded-xl p-5 border border-gray-700">
        <h3 className="font-semibold mb-3">About This App</h3>
        <div className="text-sm text-gray-300 space-y-2">
          <p>• <span className="font-semibold">Offline Support:</span> All workouts work offline after first load</p>
          <p>• <span className="font-semibold">Local Storage:</span> Your progress is saved locally on your device</p>
          <p>• <span className="font-semibold">PWA:</span> Install this app on your home screen for a native app experience</p>
          <p>• <span className="font-semibold">Mobile-First:</span> Optimized for mobile devices</p>
        </div>
      </div>

      <div className="mt-4 bg-blue-900/30 rounded-xl p-4 border border-blue-700">
        <p className="text-sm text-gray-300">
          <span className="font-semibold text-blue-400">Tip:</span> Add this app to your home screen for the best experience. 
          On iPhone, tap the Share button and select "Add to Home Screen". On Android, tap the menu and select "Install App".
        </p>
      </div>
    </div>
  );
}
