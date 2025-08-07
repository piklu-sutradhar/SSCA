/**
 * Utility functions for WebSocket operations
 */

/**
 * Broadcast activity update to all connected clients
 * @param {Object} activityData - The activity data to broadcast
 * @param {string} activityData.id - Unique identifier for the activity
 * @param {string} activityData.type - Type of activity ('user' or 'event')
 * @param {string} activityData.action - Description of the action
 * @param {string} activityData.subject - Subject of the activity
 * @param {string} activityData.timestamp - ISO timestamp of the activity
 */
function broadcastActivity(activityData) {
  try {
    if (global.dashboardWebSocket) {
      global.dashboardWebSocket.broadcastActivity(activityData);
      console.log('Activity broadcasted:', activityData.action);
    } else {
      console.warn('WebSocket server not available for broadcasting activity');
    }
  } catch (error) {
    console.error('Error broadcasting activity:', error);
  }
}

/**
 * Broadcast stats update to all connected clients
 * @param {Object} statsData - The stats data to broadcast
 */
function broadcastStats(statsData) {
  try {
    if (global.dashboardWebSocket) {
      global.dashboardWebSocket.broadcastStats(statsData);
      console.log('Stats broadcasted');
    } else {
      console.warn('WebSocket server not available for broadcasting stats');
    }
  } catch (error) {
    console.error('Error broadcasting stats:', error);
  }
}

/**
 * Generate a unique activity ID
 * @returns {string} Unique activity ID
 */
function generateActivityId() {
  return `activity_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Create standardized activity data
 * @param {string} type - Type of activity ('user' or 'event')
 * @param {string} action - Description of the action
 * @param {string} subject - Subject of the activity
 * @returns {Object} Standardized activity data
 */
function createActivityData(type, action, subject) {
  return {
    id: generateActivityId(),
    type,
    action,
    subject,
    timestamp: new Date().toISOString()
  };
}

/**
 * Get the number of connected WebSocket clients
 * @returns {number} Number of connected clients
 */
function getConnectedClientCount() {
  try {
    if (global.dashboardWebSocket) {
      return global.dashboardWebSocket.getClientCount();
    }
    return 0;
  } catch (error) {
    console.error('Error getting client count:', error);
    return 0;
  }
}

module.exports = {
  broadcastActivity,
  broadcastStats,
  generateActivityId,
  createActivityData,
  getConnectedClientCount
};
