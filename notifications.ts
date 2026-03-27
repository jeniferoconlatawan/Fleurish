import {supabase} from './supabaseClient';
import { NotificationItem} from '../../Mobile/types/notification';

// Fetch notifications for a user
export async function fetchNotifications(userId: string): Promise<NotificationItem[]> {
  const { data, error } = await supabase
    .from('notifications')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

    if (error) throw error; 
    return data;
}

// Mark a notification as read
export async function markAsRead(notificationId: string) {
  const { error } = await supabase
    .from('notifications')
    .update({ is_read: true })
    .eq('id', notificationId);

  if (error) throw error;
  return true;
}