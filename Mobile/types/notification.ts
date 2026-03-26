// types/notification.ts
export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  image?: any; // require('../assets/...') or url string
  read?: boolean;
}