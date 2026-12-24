import api from './api.js';

export const getNotifications = async () => {
  const { data } = await api.get('/notifications');
  return { unreadCount: data.unreadCount, notifications: data.notifications };
};

export const markAllNotificationsRead = async () => {
  await api.patch('/notifications/read-all');
};