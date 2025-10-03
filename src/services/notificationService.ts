import { Notification } from '../types';
import { ApiService } from './api';

export const NotificationService = {
  // Get all notifications for the current user
  getNotifications: async (): Promise<Notification[]> => {
    try {
      const response = await ApiService.getNotifications();
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Mark a notification as read
  markNotificationAsRead: async (id: string): Promise<Notification> => {
    try {
      const response = await ApiService.markNotificationAsRead(id);
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Mark all notifications as read
  markAllNotificationsAsRead: async (): Promise<{ message: string }> => {
    try {
      const response = await ApiService.markAllNotificationsAsRead();
      return response;
    } catch (error) {
      throw error;
    }
  },
};