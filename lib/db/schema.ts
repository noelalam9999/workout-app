import { pgTable, serial, text, timestamp, integer, boolean, date } from 'drizzle-orm/pg-core';

export const workouts = pgTable('workouts', {
  id: serial('id').primaryKey(),
  date: date('date').notNull(),
  phase: integer('phase').notNull(),
  week: integer('week').notNull(),
  day: text('day').notNull(),
  type: text('type').notNull(), // zone2, vo2max, strength, stability
  title: text('title').notNull(),
  description: text('description'),
  completed: boolean('completed').default(false),
  completedAt: timestamp('completed_at'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const workoutExercises = pgTable('workout_exercises', {
  id: serial('id').primaryKey(),
  workoutId: integer('workout_id').references(() => workouts.id),
  exercise: text('exercise').notNull(),
  sets: integer('sets'),
  reps: text('reps'),
  duration: text('duration'),
  intensity: text('intensity'),
  notes: text('notes'),
  completed: boolean('completed').default(false),
  createdAt: timestamp('created_at').defaultNow(),
});

export const workoutProgress = pgTable('workout_progress', {
  id: serial('id').primaryKey(),
  workoutId: integer('workout_id').references(() => workouts.id),
  exerciseId: integer('exercise_id').references(() => workoutExercises.id),
  weight: text('weight'),
  actualReps: integer('actual_reps'),
  actualDuration: text('actual_duration'),
  notes: text('notes'),
  completedAt: timestamp('completed_at').defaultNow(),
});

export const userSettings = pgTable('user_settings', {
  id: serial('id').primaryKey(),
  notificationsEnabled: boolean('notifications_enabled').default(true),
  notificationTime: text('notification_time').default('09:00'),
  startDate: date('start_date'),
  currentPhase: integer('current_phase').default(1),
  currentWeek: integer('current_week').default(1),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});
