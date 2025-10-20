import React, { useState, useEffect } from 'react';
import { useNavigate } from './SimpleRouter';
import { useAuth } from './AuthProvider';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

// Simple icon components
const Calendar = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const Users = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
  </svg>
);

const MapPin = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const Clock = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12,6 12,12 16,14" />
  </svg>
);

const TrendingUp = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <polyline points="23,6 13.5,15.5 8.5,10.5 1,18" />
    <polyline points="17,6 23,6 23,12" />
  </svg>
);

const AlertTriangle = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const CheckCircle = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const Bell = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

const MessageSquare = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
  </svg>
);

const X = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const Plane = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
  </svg>
);

const RefreshCw = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <polyline points="23,4 23,10 17,10" />
    <polyline points="1,20 1,14 7,14" />
    <path d="M20.49 9A9 9 0 005.64 5.64L1 10m22 4a9 9 0 01-14.85 4.36L23 14" />
  </svg>
);
import { locationData } from '../data/locationData';
import { initializePeterborough } from '../utils/initializePeterborough';
import { toast } from './ui/sonner';
import { getGeneratedShifts, GeneratedShift } from '../utils/shiftGenerator';
import { getEmployeeNameFromId } from '../utils/dataHelpers';

// Mock notifications for rate approvals
interface Notification {
  id: string;
  type: 'approval' | 'decline' | 'general';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionRequired?: boolean;
}

export default function Dashboard() {
  const { user, userRole } = useAuth();
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);

  // Initialize notifications
  useEffect(() => {
    const mockNotifications: Notification[] = [];
    
    // Add rate approval notifications for GPs
    if (userRole === 'gp') {
      mockNotifications.push(
        {
          id: 'notif_1',
          type: 'approval',
          title: 'Rate Approved',
          message: 'Your rate for HMP Bristol has been approved at £52/hr',
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          read: false
        },
        {
          id: 'notif_2',
          type: 'decline',
          title: 'Rate Request Declined',
          message: 'Your rate request for Gatwick IRC has been declined. Please review the budget guidelines.',
          timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
          read: false
        }
      );
    }

    // Add system notifications for admins
    if (userRole === 'super_admin' || userRole === 'admin') {
      mockNotifications.push(
        {
          id: 'notif_3',
          type: 'general',
          title: 'Pending Rate Reviews',
          message: '3 rate requests are pending your review',
          timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
          read: false,
          actionRequired: true
        },
        {
          id: 'notif_4',
          type: 'general',
          title: 'Daily Backup Completed',
          message: 'Automated backup completed successfully at 2:00 AM',
          timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
          read: true
        }
      );
    }

    setNotifications(mockNotifications);
  }, [userRole]);

  const markAsRead = (notificationId: string) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === notificationId ? { ...notif, read: true } : notif
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(notif => ({ ...notif, read: true })));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  // Calculate real statistics from data
  const totalLocations = [...new Set(locationData.map(item => item['Location Name']))].length;
  const totalTeams = locationData.length;
  const totalEmployees = [...new Set(locationData.flatMap(item => 
    item.Employees.split(';').filter(emp => emp.trim())
  ))].length;
  
  // Calculate active teams (assuming all teams in data are active)
  const activeTeams = totalTeams;
  
  // Get real shifts from generated shifts
  const allGeneratedShifts = getGeneratedShifts();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  // Filter for today's shifts
  const todaysShiftsList = allGeneratedShifts.filter(shift => {
    const shiftDate = new Date(shift.date);
    shiftDate.setHours(0, 0, 0, 0);
    return shiftDate.getTime() === today.getTime();
  });
  const todaysShifts = todaysShiftsList.length;

  // Get upcoming shifts (next 7 days, sorted by date)
  const upcomingDate = new Date();
  const nextWeek = new Date();
  nextWeek.setDate(nextWeek.getDate() + 7);
  
  const upcomingShiftsList = allGeneratedShifts
    .filter(shift => {
      const shiftDate = new Date(shift.date);
      return shiftDate >= upcomingDate && shiftDate <= nextWeek;
    })
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 5); // Show top 5 upcoming shifts

  const upcomingShifts = upcomingShiftsList.map(shift => ({
    id: shift.id,
    location: shift.location,
    team: shift.sessionType, // Use session type as team (GP, IDTS, Remote NR, On-Call, Onsite NR)
    time: `${shift.startTime} - ${shift.endTime}`,
    date: new Date(shift.date).toLocaleDateString(),
    status: shift.status === 'filled' ? 'confirmed' : 'pending',
    assignedStaff: shift.assignedEmployeeIds.map(id => getEmployeeNameFromId(id)).filter(Boolean).join(', ')
  }));

  const recentActivity = [
    { id: 1, action: 'Rota updated', location: 'HMP Bronzefield', time: '2 hours ago', type: 'update' },
    { id: 2, action: 'New team member added', location: 'DrPA Admin', time: '4 hours ago', type: 'addition' },
    { id: 3, action: 'Shift covered', location: 'HMP Highdown', time: '6 hours ago', type: 'coverage' },
  ];

  const quickStats = [
    { label: 'Total Locations', value: totalLocations, icon: MapPin, color: 'text-blue-600', bgColor: 'bg-blue-100', clickable: userRole === 'super_admin' || userRole === 'admin', route: '/locations' },
    { label: 'Active Teams', value: activeTeams, icon: Users, color: 'text-green-600', bgColor: 'bg-green-100', clickable: userRole === 'super_admin' || userRole === 'admin', route: '/teams' },
    { label: 'Total Staff', value: totalEmployees, icon: Users, color: 'text-purple-600', bgColor: 'bg-purple-100', clickable: userRole === 'super_admin' || userRole === 'admin', route: '/employees' },
    { label: 'Today\'s Shifts', value: todaysShifts, clickable: true, route: '/rotas', icon: Clock, color: 'text-orange-600', bgColor: 'bg-orange-100' },
  ];

  const handleStatClick = (route: string) => {
    navigate(route);
  };

  const handleQuickAction = (action: string) => {
    switch (action) {
      case 'view-rotas':
        navigate('/schedule');
        break;
      case 'manage-teams':
        navigate('/teams');
        break;
      case 'add-location':
        navigate('/locations');
        break;
      case 'request-time-off':
        navigate('/time-off');
        break;
      case 'request-shift-swap':
        navigate('/time-off');
        break;
      default:
        break;
    }
  };

  return (
    <div className="p-4 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">
            Welcome back, {user?.name}
          </h1>
          <p className="text-gray-600 mt-1">
            Here's what's happening with your rotas today
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex items-center space-x-4">
          <div className="relative">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative"
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <Badge className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center bg-red-500 text-white text-xs">
                  {unreadCount}
                </Badge>
              )}
            </Button>
            
            {/* Notifications Dropdown */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                <div className="p-4 border-b">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium">Notifications</h3>
                    <div className="flex items-center space-x-2">
                      {unreadCount > 0 && (
                        <Button variant="ghost" size="sm" onClick={markAllAsRead}>
                          Mark all read
                        </Button>
                      )}
                      <Button variant="ghost" size="sm" onClick={() => setShowNotifications(false)}>
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.length > 0 ? (
                    notifications.map((notification) => (
                      <div
                        key={notification.id}
                        className={`p-4 border-b hover:bg-gray-50 cursor-pointer ${
                          !notification.read ? 'bg-blue-50 border-l-4 border-l-blue-500' : ''
                        }`}
                        onClick={() => markAsRead(notification.id)}
                      >
                        <div className="flex items-start space-x-3">
                          <div className={`p-2 rounded-full ${
                            notification.type === 'approval' ? 'bg-green-100' :
                            notification.type === 'decline' ? 'bg-red-100' : 'bg-blue-100'
                          }`}>
                            {notification.type === 'approval' && <CheckCircle className="h-4 w-4 text-green-600" />}
                            {notification.type === 'decline' && <AlertTriangle className="h-4 w-4 text-red-600" />}
                            {notification.type === 'general' && <MessageSquare className="h-4 w-4 text-blue-600" />}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className={`text-sm font-medium ${
                              !notification.read ? 'text-gray-900' : 'text-gray-700'
                            }`}>
                              {notification.title}
                            </p>
                            <p className="text-sm text-gray-600 mt-1">
                              {notification.message}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                              {new Date(notification.timestamp).toLocaleString()}
                            </p>
                            {notification.actionRequired && (
                              <Badge className="mt-2 bg-orange-100 text-orange-800">
                                Action Required
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-4 text-center text-gray-500">
                      No notifications
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
          <Badge variant="outline" className="capitalize">
            {userRole?.replace('_', ' ')} Access
          </Badge>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickStats.map((stat, index) => (
          <Card 
            key={index} 
            className={stat.clickable ? "cursor-pointer hover:shadow-lg transition-shadow" : ""}
            onClick={() => stat.clickable && handleStatClick(stat.route)}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-full ${stat.bgColor}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming Shifts */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="h-5 w-5" />
              <span>Upcoming Shifts</span>
            </CardTitle>
            <CardDescription>Your scheduled shifts for the next few days</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingShifts.length > 0 ? upcomingShifts.map((shift) => (
                <div key={shift.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{shift.location}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="outline" className="text-xs">{shift.team}</Badge>
                      {shift.assignedStaff && (
                        <span className="text-xs text-gray-600">• {shift.assignedStaff}</span>
                      )}
                    </div>
                    <p className="text-sm text-gray-500 mt-1">
                      {shift.date} • {shift.time}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge 
                      variant={shift.status === 'confirmed' ? 'default' : 'secondary'}
                      className={shift.status === 'confirmed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}
                    >
                      {shift.status}
                    </Badge>
                    {shift.status === 'confirmed' && (
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    )}
                    {shift.status === 'pending' && (
                      <AlertTriangle className="h-4 w-4 text-yellow-600" />
                    )}
                  </div>
                </div>
              )) : (
                <div className="text-center py-8 text-gray-500">
                  <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p>No upcoming shifts scheduled</p>
                  <p className="text-sm mt-1">Generate shifts from templates to see them here</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5" />
              <span>Recent Activity</span>
            </CardTitle>
            <CardDescription>Latest updates across the system</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3">
                  <div className={`p-2 rounded-full ${
                    activity.type === 'update' ? 'bg-blue-100' :
                    activity.type === 'addition' ? 'bg-green-100' : 'bg-orange-100'
                  }`}>
                    <div className={`h-2 w-2 rounded-full ${
                      activity.type === 'update' ? 'bg-blue-600' :
                      activity.type === 'addition' ? 'bg-green-600' : 'bg-orange-600'
                    }`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                    <p className="text-sm text-gray-600">{activity.location}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions - Role-based */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Frequently used functions based on your role</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button 
              variant="outline" 
              className="h-auto p-4 flex flex-col items-center space-y-2"
              onClick={() => handleQuickAction('view-rotas')}
            >
              <Calendar className="h-6 w-6" />
              <span>View Schedule</span>
            </Button>
            
            {(userRole === 'super_admin' || userRole === 'admin') && (
              <>
                <Button 
                  variant="outline" 
                  className="h-auto p-4 flex flex-col items-center space-y-2"
                  onClick={() => handleQuickAction('manage-teams')}
                >
                  <Users className="h-6 w-6" />
                  <span>Manage Teams</span>
                </Button>
                <Button 
                  variant="outline" 
                  className="h-auto p-4 flex flex-col items-center space-y-2"
                  onClick={() => handleQuickAction('add-location')}
                >
                  <MapPin className="h-6 w-6" />
                  <span>Add Location</span>
                </Button>
              </>
            )}
            
            <Button 
              variant="outline" 
              className="h-auto p-4 flex flex-col items-center space-y-2"
              onClick={() => handleQuickAction('request-time-off')}
            >
              <Plane className="h-6 w-6" />
              <span>Request Time Off</span>
            </Button>

            <Button 
              variant="outline" 
              className="h-auto p-4 flex flex-col items-center space-y-2"
              onClick={() => handleQuickAction('request-shift-swap')}
            >
              <RefreshCw className="h-6 w-6" />
              <span>Shift Swap</span>
            </Button>

            {userRole === 'super_admin' && (
              <Button 
                variant="outline" 
                className="h-auto p-4 flex flex-col items-center space-y-2 border-green-200 hover:bg-green-50"
                onClick={() => handleQuickAction('init-peterborough')}
              >
                <RefreshCw className="h-6 w-6 text-green-600" />
                <span className="text-sm">Init Peterborough</span>
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Location Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Location Overview</CardTitle>
          <CardDescription>Summary of all locations and teams</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-2 font-medium">Location</th>
                  <th className="text-left p-2 font-medium">Team</th>
                  <th className="text-left p-2 font-medium">Code</th>
                  <th className="text-left p-2 font-medium">Staff Count</th>
                  <th className="text-left p-2 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {locationData.slice(0, 8).map((location, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="p-2 font-medium">{location['Location Name']}</td>
                    <td className="p-2">{location['Team Name']}</td>
                    <td className="p-2">
                      <Badge variant="outline">{location['Location Code']}</Badge>
                    </td>
                    <td className="p-2">
                      {location.Employees.split(';').filter(emp => emp.trim()).length}
                    </td>
                    <td className="p-2">
                      <Badge className="bg-green-100 text-green-800">Active</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}