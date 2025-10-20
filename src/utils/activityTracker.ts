// Centralized Activity Tracking System
export interface ActivityRecord {
  id: string;
  userId: string;
  userName: string;
  userRole: string;
  action: 'created' | 'updated' | 'deleted' | 'approved' | 'declined' | 'imported' | 'exported' | 'assigned' | 'unassigned' | 'reverted';
  module: 'employees' | 'teams' | 'locations' | 'rates' | 'rotas' | 'system';
  entityType: string;
  entityId: string;
  entityName: string;
  changes: {
    field: string;
    oldValue: any;
    newValue: any;
  }[];
  timestamp: string;
  ipAddress: string;
  userAgent: string;
  canRevert: boolean;
  reverted: boolean;
  revertedBy?: string;
  revertedAt?: string;
  metadata?: Record<string, any>;
}

export interface Revision {
  id: string;
  activityId: string;
  snapshot: any;
  createdAt: string;
  autoSaved: boolean;
}

// Global activity storage
let globalActivities: ActivityRecord[] = [];
let globalRevisions: Revision[] = [];

// Activity Tracker Class
export class ActivityTracker {
  private static instance: ActivityTracker;
  
  static getInstance(): ActivityTracker {
    if (!ActivityTracker.instance) {
      ActivityTracker.instance = new ActivityTracker();
    }
    return ActivityTracker.instance;
  }

  // Log an activity
  logActivity({
    userId,
    userName,
    userRole,
    action,
    module,
    entityType,
    entityId,
    entityName,
    changes = [],
    metadata = {}
  }: {
    userId: string;
    userName: string;
    userRole: string;
    action: ActivityRecord['action'];
    module: ActivityRecord['module'];
    entityType: string;
    entityId: string;
    entityName: string;
    changes?: ActivityRecord['changes'];
    metadata?: Record<string, any>;
  }): ActivityRecord {
    
    const activity: ActivityRecord = {
      id: `activity_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      userId,
      userName,
      userRole,
      action,
      module,
      entityType,
      entityId,
      entityName,
      changes,
      timestamp: new Date().toISOString(),
      ipAddress: this.getClientIP(),
      userAgent: navigator.userAgent,
      canRevert: action === 'updated' || action === 'deleted' || action === 'assigned' || action === 'unassigned',
      reverted: false,
      metadata
    };

    globalActivities.unshift(activity); // Add to beginning for most recent first
    
    // Auto-save revision if it's an update or assignment
    if (action === 'updated' || action === 'assigned' || action === 'unassigned') {
      this.createRevision(activity.id, metadata.snapshot || {});
    }

    return activity;
  }

  // Create a revision snapshot
  createRevision(activityId: string, snapshot: any, autoSaved: boolean = true): Revision {
    const revision: Revision = {
      id: `revision_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      activityId,
      snapshot,
      createdAt: new Date().toISOString(),
      autoSaved
    };

    globalRevisions.unshift(revision);
    return revision;
  }

  // Get all activities
  getActivities(): ActivityRecord[] {
    return [...globalActivities];
  }

  // Get activities by module
  getActivitiesByModule(module: ActivityRecord['module']): ActivityRecord[] {
    return globalActivities.filter(activity => activity.module === module);
  }

  // Get activities by user
  getActivitiesByUser(userId: string): ActivityRecord[] {
    return globalActivities.filter(activity => activity.userId === userId);
  }

  // Get all revisions
  getRevisions(): Revision[] {
    return [...globalRevisions];
  }

  // Get revisions for a specific activity
  getRevisionsForActivity(activityId: string): Revision[] {
    return globalRevisions.filter(revision => revision.activityId === activityId);
  }

  // Revert an activity
  revertActivity(activityId: string, revertedBy: string): boolean {
    const activityIndex = globalActivities.findIndex(a => a.id === activityId);
    if (activityIndex === -1) return false;

    const activity = globalActivities[activityIndex];
    if (!activity.canRevert || activity.reverted) return false;

    // Mark as reverted
    globalActivities[activityIndex] = {
      ...activity,
      reverted: true,
      revertedBy,
      revertedAt: new Date().toISOString()
    };

    // Create a revert activity
    this.logActivity({
      userId: 'system',
      userName: revertedBy,
      userRole: 'super_admin',
      action: 'reverted',
      module: activity.module,
      entityType: activity.entityType,
      entityId: activity.entityId,
      entityName: activity.entityName,
      changes: [{
        field: 'reverted_action',
        oldValue: activity.action,
        newValue: 'reverted'
      }],
      metadata: { originalActivityId: activityId }
    });

    return true;
  }

  // Helper to get client IP (mock for now)
  private getClientIP(): string {
    return '192.168.1.100'; // In a real app, this would be determined server-side
  }

  // Clear all activities (for testing/demo purposes)
  clearActivities(): void {
    globalActivities = [];
    globalRevisions = [];
  }

  // Initialize with some sample data for demo
  initializeSampleData(): void {
    if (globalActivities.length > 0) return; // Don't initialize if data already exists

    // Add some initial sample activities
    const sampleActivities = [
      {
        userId: 'admin_1',
        userName: 'System Admin',
        userRole: 'super_admin',
        action: 'created' as const,
        module: 'system' as const,
        entityType: 'System',
        entityId: 'system_init',
        entityName: 'Application Initialized',
        changes: [],
        metadata: { reason: 'System startup' }
      }
    ];

    sampleActivities.forEach(activity => {
      this.logActivity(activity);
    });
  }
}

// Export singleton instance
export const activityTracker = ActivityTracker.getInstance();

// Helper functions for common activity logging patterns
export const logRateActivity = (
  user: { id: string; name: string },
  userRole: string,
  action: ActivityRecord['action'],
  rateData: any,
  changes: ActivityRecord['changes'] = []
) => {
  return activityTracker.logActivity({
    userId: user.id,
    userName: user.name,
    userRole,
    action,
    module: 'rates',
    entityType: 'Rate',
    entityId: rateData.id || 'unknown',
    entityName: rateData.employeeName ? 
      `${rateData.employeeName} - ${rateData.location || 'General'}` : 
      `Rate ${rateData.id}`,
    changes,
    metadata: { 
      snapshot: rateData,
      location: rateData.location,
      employeeName: rateData.employeeName,
      dayRate: rateData.dayRate
    }
  });
};

export const logEmployeeActivity = (
  user: { id: string; name: string },
  userRole: string,
  action: ActivityRecord['action'],
  employeeData: any,
  changes: ActivityRecord['changes'] = []
) => {
  return activityTracker.logActivity({
    userId: user.id,
    userName: user.name,
    userRole,
    action,
    module: 'employees',
    entityType: 'Employee',
    entityId: employeeData.id || 'unknown',
    entityName: employeeData.name || 'Unknown Employee',
    changes,
    metadata: { 
      snapshot: employeeData,
      role: employeeData.role,
      status: employeeData.status,
      locations: employeeData.locations
    }
  });
};

export const logTeamActivity = (
  user: { id: string; name: string },
  userRole: string,
  action: ActivityRecord['action'],
  teamData: any,
  changes: ActivityRecord['changes'] = []
) => {
  return activityTracker.logActivity({
    userId: user.id,
    userName: user.name,
    userRole,
    action,
    module: 'teams',
    entityType: 'Team',
    entityId: teamData.id || 'unknown',
    entityName: teamData.name || teamData['Team Name'] || 'Unknown Team',
    changes,
    metadata: { 
      snapshot: teamData,
      location: teamData.location || teamData['Location Name'],
      members: teamData.members || teamData.Employees
    }
  });
};

export const logLocationActivity = (
  user: { id: string; name: string },
  userRole: string,
  action: ActivityRecord['action'],
  locationData: any,
  changes: ActivityRecord['changes'] = []
) => {
  return activityTracker.logActivity({
    userId: user.id,
    userName: user.name,
    userRole,
    action,
    module: 'locations',
    entityType: 'Location',
    entityId: locationData.id || 'unknown',
    entityName: locationData.name || locationData['Location Name'] || 'Unknown Location',
    changes,
    metadata: { 
      snapshot: locationData,
      code: locationData.code || locationData['Location Code'],
      type: locationData.type || locationData.Type
    }
  });
};

export const logRotaActivity = (
  user: { id: string; name: string },
  userRole: string,
  action: ActivityRecord['action'],
  rotaData: any,
  changes: ActivityRecord['changes'] = []
) => {
  return activityTracker.logActivity({
    userId: user.id,
    userName: user.name,
    userRole,
    action,
    module: 'rotas',
    entityType: 'Rota',
    entityId: rotaData.id || 'unknown',
    entityName: `${rotaData.location || 'Unknown Location'} - ${rotaData.date || 'Unknown Date'}`,
    changes,
    metadata: { 
      snapshot: rotaData,
      location: rotaData.location,
      date: rotaData.date,
      time: rotaData.time,
      assignedStaff: rotaData.assignedStaff
    }
  });
};