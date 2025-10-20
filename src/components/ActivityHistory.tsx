import React, { useState, useEffect } from 'react';
import { useAuth } from './AuthProvider';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog';
import { toast } from './ui/sonner';

// Simple icon components
const History = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const Search = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="11" cy="11" r="8" />
    <path d="M21 21l-4.35-4.35" />
  </svg>
);

const RotateCcw = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <polyline points="1,4 1,10 7,10" />
    <path d="M20.49 15a9 9 0 11-2.12-9.36L7 10" />
  </svg>
);

const Eye = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const Filter = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <polygon points="22,3 2,3 10,12.46 10,19 14,21 14,12.46" />
  </svg>
);

const Calendar = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const User = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

const FileText = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);

const Database = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <ellipse cx="12" cy="5" rx="9" ry="3" />
    <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
    <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
  </svg>
);

const MapPin = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const Users = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
  </svg>
);

const DollarSign = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <line x1="12" y1="1" x2="12" y2="23" />
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </svg>
);

const AlertTriangle = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const Clock = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12,6 12,12 16,14" />
  </svg>
);

const Undo2 = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M9 14L4 9l5-5" />
    <path d="M4 9h10.5a5.5 5.5 0 015.5 5.5v0a5.5 5.5 0 01-5.5 5.5H11" />
  </svg>
);
import { activityTracker, ActivityRecord, Revision } from '../utils/activityTracker';

// ActivityRecord and Revision interfaces now imported from activityTracker

export default function ActivityHistory() {
  const { userRole, user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedModule, setSelectedModule] = useState<string>('all');
  const [selectedAction, setSelectedAction] = useState<string>('all');
  const [selectedUser, setSelectedUser] = useState<string>('all');
  const [dateRange, setDateRange] = useState<string>('7days');
  const [activities, setActivities] = useState<ActivityRecord[]>([]);
  const [revisions, setRevisions] = useState<Revision[]>([]);
  const [selectedActivity, setSelectedActivity] = useState<ActivityRecord | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showRevertModal, setShowRevertModal] = useState(false);

  // Initialize activity data from the activity tracker
  useEffect(() => {
    // Initialize sample data if none exists
    activityTracker.initializeSampleData();
    
    // Get real activities from the tracker
    setActivities(activityTracker.getActivities());
    setRevisions(activityTracker.getRevisions());
    
    // Set up polling to refresh activities every 5 seconds
    const interval = setInterval(() => {
      setActivities(activityTracker.getActivities());
      setRevisions(activityTracker.getRevisions());
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Prevent access for unauthorized users
  if (userRole !== 'super_admin' && userRole !== 'admin') {
    return (
      <div className="p-4 lg:p-8">
        <Card>
          <CardContent className="text-center py-12">
            <History className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Access Restricted</h3>
            <p className="text-gray-600">You don't have permission to access activity history.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Filter activities
  const filteredActivities = activities.filter(activity => {
    const matchesSearch = 
      activity.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      activity.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      activity.entityName.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesModule = selectedModule === 'all' || activity.module === selectedModule;
    const matchesAction = selectedAction === 'all' || activity.action === selectedAction;
    const matchesUser = selectedUser === 'all' || activity.userName === selectedUser;

    // Date range filter
    const activityDate = new Date(activity.timestamp);
    const now = new Date();
    let withinDateRange = true;

    switch (dateRange) {
      case '1day':
        withinDateRange = (now.getTime() - activityDate.getTime()) <= 24 * 60 * 60 * 1000;
        break;
      case '7days':
        withinDateRange = (now.getTime() - activityDate.getTime()) <= 7 * 24 * 60 * 60 * 1000;
        break;
      case '30days':
        withinDateRange = (now.getTime() - activityDate.getTime()) <= 30 * 24 * 60 * 60 * 1000;
        break;
      case '90days':
        withinDateRange = (now.getTime() - activityDate.getTime()) <= 90 * 24 * 60 * 60 * 1000;
        break;
    }

    return matchesSearch && matchesModule && matchesAction && matchesUser && withinDateRange;
  });

  const handleViewDetails = (activity: ActivityRecord) => {
    setSelectedActivity(activity);
    setShowDetailModal(true);
  };

  const handleRevertAction = (activity: ActivityRecord) => {
    setSelectedActivity(activity);
    setShowRevertModal(true);
  };

  const confirmRevert = () => {
    if (!selectedActivity) return;

    const success = activityTracker.revertActivity(selectedActivity.id, user?.name || 'System');
    
    if (success) {
      // Refresh activities from tracker
      setActivities(activityTracker.getActivities());
      setRevisions(activityTracker.getRevisions());
      
      setShowRevertModal(false);
      setSelectedActivity(null);
      
      toast.success('Action reverted successfully');
    } else {
      toast.error('Failed to revert action');
    }
  };

  const getModuleIcon = (module: string) => {
    switch (module) {
      case 'employees': return <User className="h-4 w-4" />;
      case 'teams': return <Users className="h-4 w-4" />;
      case 'locations': return <MapPin className="h-4 w-4" />;
      case 'rates': return <DollarSign className="h-4 w-4" />;
      case 'rotas': return <Calendar className="h-4 w-4" />;
      case 'system': return <Database className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const getActionColor = (action: string, reverted: boolean) => {
    if (reverted) return 'bg-gray-100 text-gray-800';
    
    switch (action) {
      case 'created': return 'bg-green-100 text-green-800';
      case 'updated': return 'bg-blue-100 text-blue-800';
      case 'deleted': return 'bg-red-100 text-red-800';
      case 'approved': return 'bg-green-100 text-green-800';
      case 'declined': return 'bg-red-100 text-red-800';
      case 'reverted': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const uniqueUsers = [...new Set(activities.map(a => a.userName))];

  return (
    <div className="p-4 lg:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Activity History</h1>
          <p className="text-gray-600 mt-1">Track and manage system activity with revision control</p>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Activities</p>
                <p className="text-2xl font-bold">{activities.length}</p>
              </div>
              <History className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Auto-Saved Revisions</p>
                <p className="text-2xl font-bold">{revisions.filter(r => r.autoSaved).length}</p>
              </div>
              <Database className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Reverted Actions</p>
                <p className="text-2xl font-bold">{activities.filter(a => a.reverted).length}</p>
              </div>
              <RotateCcw className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Today's Activities</p>
                <p className="text-2xl font-bold">
                  {activities.filter(a => {
                    const today = new Date();
                    const activityDate = new Date(a.timestamp);
                    return activityDate.toDateString() === today.toDateString();
                  }).length}
                </p>
              </div>
              <Clock className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search activities..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select value={selectedModule} onValueChange={setSelectedModule}>
              <SelectTrigger>
                <SelectValue placeholder="Module" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Modules</SelectItem>
                <SelectItem value="employees">Employees</SelectItem>
                <SelectItem value="teams">Teams</SelectItem>
                <SelectItem value="locations">Locations</SelectItem>
                <SelectItem value="rates">Rates</SelectItem>
                <SelectItem value="rotas">Rotas</SelectItem>
                <SelectItem value="system">System</SelectItem>
              </SelectContent>
            </Select>

            <Select value={selectedAction} onValueChange={setSelectedAction}>
              <SelectTrigger>
                <SelectValue placeholder="Action" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Actions</SelectItem>
                <SelectItem value="created">Created</SelectItem>
                <SelectItem value="updated">Updated</SelectItem>
                <SelectItem value="deleted">Deleted</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="declined">Declined</SelectItem>
                <SelectItem value="reverted">Reverted</SelectItem>
              </SelectContent>
            </Select>

            <Select value={selectedUser} onValueChange={setSelectedUser}>
              <SelectTrigger>
                <SelectValue placeholder="User" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Users</SelectItem>
                {uniqueUsers.map(user => (
                  <SelectItem key={user} value={user}>{user}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={dateRange} onValueChange={setDateRange}>
              <SelectTrigger>
                <SelectValue placeholder="Date Range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1day">Last 24 Hours</SelectItem>
                <SelectItem value="7days">Last 7 Days</SelectItem>
                <SelectItem value="30days">Last 30 Days</SelectItem>
                <SelectItem value="90days">Last 90 Days</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline" onClick={() => {
              setSearchTerm('');
              setSelectedModule('all');
              setSelectedAction('all');
              setSelectedUser('all');
              setDateRange('7days');
            }}>
              <Filter className="h-4 w-4 mr-2" />
              Clear
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Activity List */}
      <Card>
        <CardHeader>
          <CardTitle>Activity Log</CardTitle>
          <CardDescription>Detailed history of all system activities</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredActivities.map((activity) => (
              <div
                key={activity.id}
                className={`p-4 border rounded-lg hover:bg-gray-50 transition-colors ${
                  activity.reverted ? 'opacity-60' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      {getModuleIcon(activity.module)}
                      <Badge className={getActionColor(activity.action, activity.reverted)}>
                        {activity.reverted ? 'Reverted' : activity.action}
                      </Badge>
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-medium">{activity.userName}</span>
                        <span className="text-gray-500">•</span>
                        <span className="text-sm text-gray-600">{activity.action}</span>
                        <span className="text-sm text-gray-600">{activity.entityName}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <span>{new Date(activity.timestamp).toLocaleString()}</span>
                        <span>•</span>
                        <span>{activity.ipAddress}</span>
                        {activity.changes.length > 0 && (
                          <>
                            <span>•</span>
                            <span>{activity.changes.length} change{activity.changes.length !== 1 ? 's' : ''}</span>
                          </>
                        )}
                      </div>
                      {activity.reverted && activity.revertedBy && (
                        <div className="text-sm text-orange-600 mt-1">
                          Reverted by {activity.revertedBy} on {new Date(activity.revertedAt!).toLocaleString()}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleViewDetails(activity)}
                    >
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    {activity.canRevert && !activity.reverted && userRole === 'super_admin' && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleRevertAction(activity)}
                        className="text-orange-600"
                      >
                        <Undo2 className="h-4 w-4 mr-1" />
                        Revert
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredActivities.length === 0 && (
            <div className="text-center py-12">
              <History className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No activities found</h3>
              <p className="text-gray-600">Try adjusting your search terms or filters.</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Activity Detail Modal */}
      <Dialog open={showDetailModal} onOpenChange={setShowDetailModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Activity Details</DialogTitle>
            <DialogDescription>Detailed information about this activity</DialogDescription>
          </DialogHeader>

          {selectedActivity && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium">User Information</h4>
                  <div className="text-sm space-y-1 mt-2">
                    <p><strong>Name:</strong> {selectedActivity.userName}</p>
                    <p><strong>Role:</strong> {selectedActivity.userRole}</p>
                    <p><strong>IP Address:</strong> {selectedActivity.ipAddress}</p>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium">Activity Information</h4>
                  <div className="text-sm space-y-1 mt-2">
                    <p><strong>Action:</strong> {selectedActivity.action}</p>
                    <p><strong>Module:</strong> {selectedActivity.module}</p>
                    <p><strong>Entity:</strong> {selectedActivity.entityName}</p>
                    <p><strong>Timestamp:</strong> {new Date(selectedActivity.timestamp).toLocaleString()}</p>
                  </div>
                </div>
              </div>

              {selectedActivity.changes.length > 0 && (
                <div>
                  <h4 className="font-medium">Changes Made</h4>
                  <div className="mt-2 space-y-2">
                    {selectedActivity.changes.map((change, index) => (
                      <div key={index} className="p-3 bg-gray-50 rounded-lg">
                        <p className="font-medium text-sm">{change.field}</p>
                        <div className="grid grid-cols-2 gap-4 mt-1 text-sm">
                          <div>
                            <span className="text-red-600">Old:</span> {JSON.stringify(change.oldValue)}
                          </div>
                          <div>
                            <span className="text-green-600">New:</span> {JSON.stringify(change.newValue)}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDetailModal(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Revert Confirmation Modal */}
      <Dialog open={showRevertModal} onOpenChange={setShowRevertModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Revert Action</DialogTitle>
            <DialogDescription>
              Are you sure you want to revert this action? This cannot be undone.
            </DialogDescription>
          </DialogHeader>

          {selectedActivity && (
            <div className="space-y-4">
              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="h-5 w-5 text-yellow-600" />
                  <h4 className="font-medium text-yellow-800">Warning</h4>
                </div>
                <p className="text-sm text-yellow-700 mt-1">
                  This will revert the {selectedActivity.action} action on {selectedActivity.entityName}.
                  The system will attempt to restore the previous state.
                </p>
              </div>

              <div className="text-sm space-y-1">
                <p><strong>Action:</strong> {selectedActivity.action}</p>
                <p><strong>Entity:</strong> {selectedActivity.entityName}</p>
                <p><strong>Timestamp:</strong> {new Date(selectedActivity.timestamp).toLocaleString()}</p>
                <p><strong>User:</strong> {selectedActivity.userName}</p>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRevertModal(false)}>
              Cancel
            </Button>
            <Button onClick={confirmRevert} className="bg-orange-600 hover:bg-orange-700">
              <RotateCcw className="h-4 w-4 mr-2" />
              Revert Action
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}