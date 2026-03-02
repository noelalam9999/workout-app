export class NotificationManager {
  static async requestPermission(): Promise<boolean> {
    if (!('Notification' in window)) {
      console.log('This browser does not support notifications');
      return false;
    }

    if (Notification.permission === 'granted') {
      return true;
    }

    if (Notification.permission !== 'denied') {
      const permission = await Notification.requestPermission();
      return permission === 'granted';
    }

    return false;
  }

  static async scheduleWorkoutNotification(time: string = '09:00') {
    const hasPermission = await this.requestPermission();
    if (!hasPermission) return;

    if ('serviceWorker' in navigator) {
      const registration = await navigator.serviceWorker.ready;
      
      const [hours, minutes] = time.split(':').map(Number);
      const now = new Date();
      const notificationTime = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate(),
        hours,
        minutes
      );

      if (notificationTime <= now) {
        notificationTime.setDate(notificationTime.getDate() + 1);
      }

      const delay = notificationTime.getTime() - now.getTime();

      setTimeout(() => {
        registration.showNotification('Time to Workout! 💪', {
          body: 'Your Outlive workout is waiting. Train for your Centenarian Decathlon!',
          icon: '/icon-192x192.png',
          badge: '/icon-192x192.png',
          tag: 'workout-reminder',
          requireInteraction: true,
        });
      }, delay);
    }
  }

  static showImmediateNotification(title: string, body: string) {
    if (Notification.permission === 'granted') {
      new Notification(title, {
        body,
        icon: '/icon-192x192.png',
      });
    }
  }
}
