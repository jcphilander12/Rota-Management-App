// Time-off tracking utility for activity logging
interface TimeOffActivityLog {
  id: string;
  userId: string;
  userName: string;
  action: 'requested' | 'approved' | 'denied' | 'cancelled';
  type: 'time-off' | 'shift-swap';
  startDate: string;
  endDate: string;
  reason: string;
  approvedBy?: string;
  timestamp: string;
  details?: string;
}

// Track time-off activities
export const logTimeOffActivity = (
  user: { id: string; name: string },
  action: TimeOffActivityLog['action'],
  type: TimeOffActivityLog['type'],
  startDate: string,
  endDate: string,
  reason: string,
  approvedBy?: string,
  details?: string
) => {
  const activity: TimeOffActivityLog = {
    id: `timeoff_activity_${Date.now()}`,
    userId: user.id,
    userName: user.name,
    action,
    type,
    startDate,
    endDate,
    reason,
    approvedBy,
    timestamp: new Date().toISOString(),
    details
  };

  // Store activity (in a real app, this would go to a database)
  const existingActivities = JSON.parse(localStorage.getItem('timeOffActivities') || '[]');
  existingActivities.unshift(activity);
  
  // Keep only the last 100 activities
  const recentActivities = existingActivities.slice(0, 100);
  localStorage.setItem('timeOffActivities', JSON.stringify(recentActivities));

  console.log('Time-off activity logged:', activity);
};

// Get time-off activities
export const getTimeOffActivities = (): TimeOffActivityLog[] => {
  try {
    return JSON.parse(localStorage.getItem('timeOffActivities') || '[]');
  } catch (error) {
    console.error('Error retrieving time-off activities:', error);
    return [];
  }
};

// Get time-off activities for a specific user
export const getUserTimeOffActivities = (userId: string): TimeOffActivityLog[] => {
  return getTimeOffActivities().filter(activity => activity.userId === userId);
};

// Get pending time-off requests count
export const getPendingTimeOffCount = (): number => {
  return getTimeOffActivities().filter(activity => 
    activity.action === 'requested' && 
    new Date(activity.startDate) >= new Date()
  ).length;
};

// Generate activity summary for dashboard
export const getTimeOffSummary = () => {
  const activities = getTimeOffActivities();
  const today = new Date();
  const thisWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
  
  return {
    totalRequests: activities.filter(a => a.action === 'requested').length,
    approvedThisWeek: activities.filter(a => 
      a.action === 'approved' && 
      new Date(a.timestamp) >= thisWeek
    ).length,
    pendingRequests: activities.filter(a => 
      a.action === 'requested' && 
      new Date(a.startDate) >= today
    ).length,
    shiftSwaps: activities.filter(a => a.type === 'shift-swap').length
  };
};