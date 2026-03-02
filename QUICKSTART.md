# Quick Start Guide - Outlive Workout App

## 🎉 Your app is ready!

The workout app has been successfully built and is running at:
**http://localhost:3000**

## 📱 Testing on Mobile

Since this is a mobile-only app, you have two options:

### Option 1: Chrome DevTools Mobile Simulator
1. Open http://localhost:3000 in Chrome
2. Press F12 to open DevTools
3. Click the device toolbar icon (or press Ctrl+Shift+M / Cmd+Shift+M)
4. Select a mobile device (iPhone 14 Pro, Pixel 7, etc.)

### Option 2: Test on Real Device
1. Make sure your mobile device is on the same WiFi network
2. Open http://192.168.68.102:3000 (or your computer's local IP) on your mobile browser
3. For best experience, "Add to Home Screen"

## ✅ What's Included

### 1. **Home Page** (`/`)
   - Quick access to all sections
   - Beautiful gradient cards
   - Info about the program

### 2. **Calendar View** (`/calendar`)
   - 90-day workout schedule
   - Week-by-week navigation
   - Visual progress tracking with checkmarks
   - Today's workout highlighted

### 3. **Workout Details** (`/workout/[date]`)
   - Complete exercise instructions
   - Sets, reps, duration
   - Pro tips for each exercise
   - Web search button for video tutorials
   - Exercise completion tracking
   - Mark entire workout complete

### 4. **Browse Workouts** (`/workouts`)
   - Zone 2 Cardio (Heavy Bag)
   - VO2 Max HIIT (Heavy Bag)
   - Strength Training (Kettlebells - 4 workouts)
   - Daily Stability
   - Detailed instructions for each

### 5. **Goals & Benchmarks** (`/goals`)
   - Strength goals (dead hang, farmer's carry, etc.)
   - Aerobic goals (VO2 max targets)
   - Functional goals (real-world tasks)
   - Why each goal matters

### 6. **Core Principles** (`/principles`)
   - Dr. Attia's 6 core principles
   - The Four Pillars explained
   - Nutrition guidelines
   - Recovery recommendations

### 7. **Settings** (`/settings`)
   - Enable/disable notifications
   - Set notification time
   - Configure start date and current week
   - Test notifications

## 🏋️ Detailed Workout Content

### Zone 2 Cardio (Heavy Bag)
- Light continuous boxing
- 30-60 minutes
- Conversational pace
- 70-75% max heart rate
- Full technique breakdown

### VO2 Max (Heavy Bag HIIT)
- **4x4 Protocol**: 4 min hard / 4 min easy × 4 rounds
- **Tabata**: 20 sec on / 10 sec off × 8 rounds
- Maximum intensity (8-9/10)
- Detailed hard/easy interval instructions

### Strength Training (Kettlebells)
All 4 workouts fully detailed:

**Day 1 - Lower Body Strength:**
- Goblet Squats
- Romanian Deadlifts
- Bulgarian Split Squats
- Farmer's Carries

**Day 2 - Upper Body Pulling:**
- Kettlebell Deadlifts
- Bent-Over Rows
- Dead Hangs
- Suitcase Carries

**Day 3 - Lower Body Power:**
- Step-Ups (Slow Eccentric)
- Walking Lunges
- Kettlebell Swings
- Single-Leg RDLs

**Day 4 - Upper Body Pushing:**
- Floor Press
- Overhead Press
- Kettlebell Pushups
- Farmer's Carries
- Renegade Rows

### Stability (Daily - 10-15 min)
- Diaphragmatic Breathing
- Single-Leg Balance
- Planks & Side Planks
- Dead Bugs
- Bird Dogs
- Hip Hinge Practice

## 💪 Features

✅ **Offline Support**: Works completely offline after first load
✅ **Local Storage**: Progress saved on your device
✅ **Push Notifications**: Daily workout reminders
✅ **Web Search**: Click search icon on any exercise for video tutorials
✅ **Progress Tracking**: Check off completed exercises and workouts
✅ **Mobile-First PWA**: Installable on your phone's home screen
✅ **Database Integration**: Neon PostgreSQL for future cloud sync

## 🗄️ Database

The database schema has been pushed to Neon PostgreSQL:
- `workouts` - Workout sessions
- `workout_exercises` - Individual exercises
- `workout_progress` - Your progress tracking
- `user_settings` - App preferences

Connection string is in `.env.local`

## 📦 Available Scripts

```bash
npm run dev              # Start development server (currently running!)
npm run build            # Build for production
npm run start            # Start production server
npm run lint             # Lint code
npm run db:push          # Push schema changes to database
npm run db:studio        # Open Drizzle Studio (database GUI)
npm run generate-icons   # Regenerate PWA icons
```

## 🔧 Configuration

All app settings can be adjusted in the Settings page:
- Notification time (default: 9:00 AM)
- Program start date
- Current week (1-30)
- Current phase (1-6)

## 🎯 Goals Integration

The app includes all the key benchmarks from Outlive:

**Strength:**
- Dead hang: 2+ minutes
- Farmer's carry: Bodyweight per hand for 1 minute
- Step-up: 30-40% bodyweight per hand
- Goblet squat: 50% bodyweight

**Aerobic:**
- VO2 max: Top 75th percentile minimum
- Zone 2: 3-4 hours per week

**Functional:**
- Hike 1.5 miles on hills
- Carry luggage overhead
- Climb 4 flights of stairs
- Get up from floor without assistance

## 📖 Philosophy

Every workout follows Dr. Peter Attia's core principles:
1. Zone 2 is Foundation
2. Strength = Carrying Capacity
3. Stability First, Always
4. Eccentric Strength Matters
5. Train for Century Life
6. Progressive Decline Without Training

## 🚀 Next Steps

1. **Open the app** in mobile view (DevTools or real device)
2. **Go to Settings** and configure your start date
3. **Enable notifications** for daily reminders
4. **Check the Calendar** to see today's workout
5. **Start training** for your Centenarian Decathlon!

## 📱 Install as PWA

For the best experience, install the app:

**iOS (Safari):**
1. Tap Share button (square with arrow)
2. Scroll and tap "Add to Home Screen"
3. Tap "Add"

**Android (Chrome):**
1. Tap menu (three dots)
2. Tap "Install App" or "Add to Home Screen"
3. Tap "Install"

## ⚠️ Important Notes

- **Mobile-Only**: Desktop users will see a "mobile only" message
- **Offline-First**: Works without internet after initial load
- **Local Storage**: Progress saved locally (future: cloud sync)
- **Web Search**: Opens Google search for exercise tutorials
- **Notifications**: Require browser permission

## 🎓 About

This app is based on the 90-day workout plan from **Outlive: The Science and Art of Longevity** by Dr. Peter Attia, adapted specifically for:
- **Kettlebell training** (all strength work)
- **Heavy bag boxing** (all cardio work)

Perfect for minimalist home gyms or garage setups!

---

**Your 90-year-old self will thank you for starting today!** 💪

Train for your Centenarian Decathlon.
