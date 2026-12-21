import Notification from '../models/Notification.js';

// Creates a notification. Failure here should not break the main action,
// so errors are logged and swallowed.
export const notify = async (recipient, message, type = 'general') => {
  try {
    await Notification.create({ recipient, message, type });
  } catch (error) {
    console.error(`Notification failed: ${error.message}`);
  }
};