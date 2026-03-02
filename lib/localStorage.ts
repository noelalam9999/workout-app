export interface LocalWorkoutProgress {
  workoutId: string;
  date: string;
  completed: boolean;
  exercises: {
    exerciseId: string;
    completed: boolean;
    weight?: string;
    reps?: number;
    duration?: string;
    notes?: string;
  }[];
  completedAt?: string;
}

export const localStorageKeys = {
  WORKOUT_PROGRESS: 'workout_progress',
  USER_SETTINGS: 'user_settings',
  LAST_SYNC: 'last_sync',
  PENDING_SYNCS: 'pending_syncs',
};

export class LocalStorage {
  static getWorkoutProgress(): LocalWorkoutProgress[] {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(localStorageKeys.WORKOUT_PROGRESS);
    return data ? JSON.parse(data) : [];
  }

  static saveWorkoutProgress(progress: LocalWorkoutProgress) {
    const allProgress = this.getWorkoutProgress();
    const existingIndex = allProgress.findIndex(p => p.workoutId === progress.workoutId);
    
    if (existingIndex >= 0) {
      allProgress[existingIndex] = progress;
    } else {
      allProgress.push(progress);
    }
    
    localStorage.setItem(localStorageKeys.WORKOUT_PROGRESS, JSON.stringify(allProgress));
    this.addPendingSync(progress);
  }

  static getWorkoutById(workoutId: string): LocalWorkoutProgress | undefined {
    const allProgress = this.getWorkoutProgress();
    return allProgress.find(p => p.workoutId === workoutId);
  }

  static addPendingSync(data: any) {
    const pending = this.getPendingSyncs();
    pending.push({ data, timestamp: new Date().toISOString() });
    localStorage.setItem(localStorageKeys.PENDING_SYNCS, JSON.stringify(pending));
  }

  static getPendingSyncs(): any[] {
    const data = localStorage.getItem(localStorageKeys.PENDING_SYNCS);
    return data ? JSON.parse(data) : [];
  }

  static clearPendingSyncs() {
    localStorage.setItem(localStorageKeys.PENDING_SYNCS, JSON.stringify([]));
  }

  static getLastSync(): string | null {
    return localStorage.getItem(localStorageKeys.LAST_SYNC);
  }

  static setLastSync() {
    localStorage.setItem(localStorageKeys.LAST_SYNC, new Date().toISOString());
  }

  static getUserSettings() {
    const data = localStorage.getItem(localStorageKeys.USER_SETTINGS);
    return data ? JSON.parse(data) : {
      notificationsEnabled: true,
      notificationTime: '09:00',
      startDate: new Date().toISOString().split('T')[0],
      currentPhase: 1,
      currentWeek: 1,
    };
  }

  static saveUserSettings(settings: any) {
    localStorage.setItem(localStorageKeys.USER_SETTINGS, JSON.stringify(settings));
  }
}
