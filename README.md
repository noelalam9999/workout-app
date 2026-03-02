# Outlive Workout Tracker

A Progressive Web App (PWA) for tracking the 90-day workout plan from **Outlive** by Dr. Peter Attia, adapted for kettlebell and heavy bag training.

## Features

✅ **90-Day Structured Plan** - 6 phases covering all four training pillars
✅ **Calendar View** - Visual workout scheduling with progress tracking
✅ **Detailed Workouts** - Kettlebell exercises and heavy bag cardio protocols
✅ **Offline Support** - Works completely offline after initial load
✅ **Local Progress Tracking** - Saves your workout completion locally
✅ **Push Notifications** - Daily reminders for your workouts
✅ **Mobile-First PWA** - Optimized for mobile devices only
✅ **Web Search Integration** - Search for exercise tutorials directly
✅ **Goals & Benchmarks** - Track progress toward longevity goals
✅ **Core Principles** - Dr. Attia's philosophy built-in

## Training Pillars

1. **Zone 2 Aerobic Training** - Heavy bag continuous boxing (70-75% max HR)
2. **VO2 Max Work** - HIIT protocols on heavy bag (8-9/10 intensity)
3. **Strength Training** - Kettlebell-focused functional movements
4. **Stability** - Daily foundation work (10-15 minutes)

## Tech Stack

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Drizzle ORM** - Database ORM
- **Neon PostgreSQL** - Serverless Postgres database
- **next-pwa** - Progressive Web App support
- **LocalStorage** - Offline data persistence
- **Web Notifications API** - Workout reminders

## Getting Started

### Prerequisites

- Node.js 20+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Generate PWA icons
npm run generate-icons

# Push database schema (if needed)
npm run db:push

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) on a mobile device or mobile simulator.

### Environment Variables

Create a `.env.local` file:

```env
DATABASE_URL=your_neon_postgres_connection_string
```

## Database Schema

The app uses the following tables:

- `workouts` - Workout sessions
- `workout_exercises` - Individual exercises per workout
- `workout_progress` - User progress on exercises
- `user_settings` - User preferences and settings

## Mobile-Only Design

This app is intentionally designed for mobile devices only. On desktop, you'll see a message to use a mobile device. This is because:

- Workouts are meant to be done at the gym
- Mobile-first UX is optimized for on-the-go tracking
- PWA features work best on mobile

To test on desktop, use Chrome DevTools mobile simulator:
1. Open DevTools (F12)
2. Click the device toolbar icon (Ctrl+Shift+M)
3. Select a mobile device

## Workout Details

### Zone 2 Cardio (Heavy Bag)
- Light continuous boxing
- Conversational pace
- 30-60 minutes
- 3-4x per week

### VO2 Max (Heavy Bag HIIT)
- 4x4 Protocol: 4 minutes hard, 4 minutes easy, repeat 4 times
- Tabata: 20 seconds on, 10 seconds off, 8 rounds
- Maximum intensity
- 1x per week

### Strength Training (Kettlebells)
**4-Day Split:**
1. Lower Body Strength
2. Upper Body Pulling
3. Lower Body Power/Eccentric
4. Upper Body Pushing

**Key Exercises:**
- Goblet Squats
- Romanian Deadlifts
- Farmer's Carries
- Overhead Press
- Kettlebell Swings
- Step-ups
- And more...

### Stability (Daily)
- Diaphragmatic breathing
- Single-leg balance
- Planks & side planks
- Dead bugs
- Bird dogs
- Hip hinging practice

## Goals & Benchmarks

**Strength Goals:**
- Dead hang: 2+ minutes
- Farmer's carry: Bodyweight per hand for 1 minute
- Step-up: 30-40% bodyweight per hand
- Goblet squat: 50% bodyweight for reps

**Aerobic Goals:**
- VO2 max: Top 75th percentile minimum
- Zone 2: 3-4 hours per week
- Zone 2 output: 2-3+ W/kg

**Functional Goals:**
- Hike 1.5 miles on hills
- Carry luggage overhead
- Climb 4 flights of stairs
- Get up from floor without assistance

## Core Principles (Dr. Attia)

1. **Zone 2 is Foundation** - Mitochondrial health & metabolic flexibility
2. **Strength = Carrying Capacity** - Functional > isolated movements
3. **Stability First, Always** - Never sacrifice form for weight
4. **Eccentric Strength Matters** - 3-4 second descent on all movements
5. **Train for Century Life** - Build reserves for your 80-100 year old self
6. **Progressive Decline** - Act now or decline 8-17% per decade

## Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Lint code
npm run db:push      # Push schema to database
npm run db:studio    # Open Drizzle Studio
npm run generate-icons  # Generate PWA icons
```

## Progressive Web App

### Installing the PWA

**iOS:**
1. Open the app in Safari
2. Tap the Share button
3. Select "Add to Home Screen"

**Android:**
1. Open the app in Chrome
2. Tap the menu (three dots)
3. Select "Install App"

### Offline Support

The app caches all workout data and works completely offline after the initial load. Your progress is saved locally using LocalStorage and will sync when you're back online.

## License

MIT

## Acknowledgments

- **Dr. Peter Attia** - For the Outlive book and longevity research
- **Centenarian Decathlon** - Training philosophy
- **Kettlebell & Heavy Bag Community** - For functional fitness inspiration

---

**Train for your Centenarian Decathlon. Your 90-year-old self will thank you.**
