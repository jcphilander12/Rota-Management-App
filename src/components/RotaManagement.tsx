import React, { useState, useEffect } from 'react';
import { useAuth } from './AuthProvider';
import { useNavigate } from './SimpleRouter';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { toast } from './ui/sonner';

// Simple icon components
const Calendar = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const Clock = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12,6 12,12 16,14" />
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

const FileText = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);

const TrendingUp = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <polyline points="23,6 13.5,15.5 8.5,10.5 1,18" />
    <polyline points="17,6 23,6 23,12" />
  </svg>
);

const ChevronRight = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <polyline points="9,18 15,12 9,6" />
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

const CalendarDays = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
    <path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01" />
  </svg>
);

const BarChart3 = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M3 3v18h18" />
    <path d="M18 17V9" />
    <path d="M13 17V5" />
    <path d="M8 17v-3" />
  </svg>
);

const Play = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <polygon points="5,3 19,12 5,21" />
  </svg>
);
import { locationData } from '../data/locationData';
import { getRateForEmployee } from './RateManagement';

// Mock data for dashboard overview
interface DashboardStats {
  totalShifts: number;
  filledShifts: number;
  vacantShifts: number;
  pendingShifts: number;
  totalLocations: number;
  activeTemplates: number;
}

interface RecentActivity {
  id: string;
  type: 'schedule_generated' | 'template_created' | 'shift_filled';
  title: string;
  description: string;
  timestamp: string;
  location?: string;
}

interface UpcomingShift {
  id: string;
  date: string;
  time: string;
  location: string;
  status: 'vacant' | 'filled' | 'pending';
  assignedStaff?: string;
}

const generateMockData = () => {
  const stats: DashboardStats = {
    totalShifts: 156,
    filledShifts: 132,
    vacantShifts: 18,
    pendingShifts: 6,
    totalLocations: locationData.length,
    activeTemplates: 5
  };

  const recentActivities: RecentActivity[] = [
    {
      id: '1',
      type: 'schedule_generated',
      title: 'Schedule Generated',
      description: 'Weekly schedule created for 3 locations',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      location: 'Multiple'
    },
    {
      id: '2',
      type: 'shift_filled',
      title: 'Shift Assignment',
      description: 'Dr. Sarah Williams assigned to morning shift',
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
      location: 'HMP Bristol'
    },
    {
      id: '3',
      type: 'template_created',
      title: 'New Template',
      description: 'Weekend Coverage template created',
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString()
    },
    {
      id: '4',
      type: 'shift_filled',
      title: 'Staff Coverage',
      description: 'Emergency shift covered by Dr. Mike Johnson',
      timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
      location: 'Gatwick IRC'
    }
  ];

  const upcomingShifts: UpcomingShift[] = [
    {
      id: '1',
      date: '2025-01-16',
      time: '09:00 - 17:00',
      location: 'HMP Bristol',
      status: 'vacant'
    },
    {
      id: '2',
      date: '2025-01-16',
      time: '08:30 - 16:30',
      location: 'Gatwick IRC',
      status: 'filled',
      assignedStaff: 'Dr. Sarah Williams'
    },
    {
      id: '3',
      date: '2025-01-17',
      time: '12:00 - 20:00',
      location: 'HMP Bedford',
      status: 'pending'
    },
    {
      id: '4',
      date: '2025-01-17',
      time: '20:00 - 08:00',
      location: 'HMP Bronzefield',
      status: 'vacant'
    }
  ];

  return { stats, recentActivities, upcomingShifts };
};

export default function RotaManagement() {
  const { userRole, user } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState(generateMockData());

  const canManageRotas = userRole === 'super_admin' || userRole === 'admin';

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'schedule_generated': return <CalendarDays className="h-5 w-5 text-blue-600" />;
      case 'template_created': return <FileText className="h-5 w-5 text-green-600" />;
      case 'shift_filled': return <Users className="h-5 w-5 text-orange-600" />;
      default: return <Clock className="h-5 w-5 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'filled': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'vacant': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleNavigateToBuilder = () => {
    navigate('/rota-templates');
  };

  const handleNavigateToScheduler = () => {
    navigate('/rota-scheduler');
  };

  const handleNavigateToSchedule = () => {
    navigate('/schedule');
  };

  const fillRate = ((data.stats.filledShifts / data.stats.totalShifts) * 100);

  return (
    <div className="p-4 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Rota Management</h1>
          <p className="text-gray-600 mt-1">Overview of schedules, templates, and assignments</p>
        </div>
        {canManageRotas && (
          <div className="flex items-center space-x-3 mt-4 sm:mt-0">
            <Button variant="outline" onClick={handleNavigateToBuilder}>
              <FileText className="h-4 w-4 mr-2" />
              Templates
            </Button>
            <Button onClick={handleNavigateToScheduler}>
              <Play className="h-4 w-4 mr-2" />
              Schedule
            </Button>
          </div>
        )}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Shifts</p>
                <p className="text-2xl font-bold text-gray-900">{data.stats.totalShifts}</p>
              </div>
              <Calendar className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Filled</p>
                <p className="text-2xl font-bold text-green-600">{data.stats.filledShifts}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Vacant</p>
                <p className="text-2xl font-bold text-red-600">{data.stats.vacantShifts}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{data.stats.pendingShifts}</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Locations</p>
                <p className="text-2xl font-bold text-blue-600">{data.stats.totalLocations}</p>
              </div>
              <MapPin className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Templates</p>
                <p className="text-2xl font-bold text-purple-600">{data.stats.activeTemplates}</p>
              </div>
              <FileText className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Fill Rate Progress */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-medium">Shift Fill Rate</h3>
              <p className="text-sm text-gray-600">
                {data.stats.filledShifts} of {data.stats.totalShifts} shifts filled
              </p>
            </div>
            <div className="text-2xl font-bold text-blue-600">
              {fillRate.toFixed(1)}%
            </div>
          </div>
          <Progress value={fillRate} className="w-full" />
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Shifts */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center space-x-2">
                  <CalendarDays className="h-5 w-5" />
                  <span>Upcoming Shifts</span>
                </CardTitle>
                <CardDescription>Next shifts requiring attention</CardDescription>
              </div>
              <Button variant="ghost" size="sm" onClick={handleNavigateToSchedule}>
                View All
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {data.upcomingShifts.map((shift) => (
                <div key={shift.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <p className="font-medium">{shift.location}</p>
                      <Badge className={getStatusColor(shift.status)}>
                        {shift.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600">
                      {new Date(shift.date).toLocaleDateString('en-GB')} • {shift.time}
                    </p>
                    {shift.assignedStaff && (
                      <p className="text-sm text-blue-600">
                        Assigned: {shift.assignedStaff}
                      </p>
                    )}
                  </div>
                  {shift.status === 'vacant' && (
                    <AlertTriangle className="h-4 w-4 text-red-600" />
                  )}
                  {shift.status === 'pending' && (
                    <Clock className="h-4 w-4 text-yellow-600" />
                  )}
                  {shift.status === 'filled' && (
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5" />
                  <span>Recent Activity</span>
                </CardTitle>
                <CardDescription>Latest rota management activities</CardDescription>
              </div>
              <Button variant="ghost" size="sm" onClick={() => navigate('/history')}>
                View All
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {data.recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3">
                  <div className="mt-1">
                    {getActivityIcon(activity.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">
                      {activity.title}
                    </p>
                    <p className="text-sm text-gray-600">
                      {activity.description}
                    </p>
                    <div className="flex items-center space-x-2 mt-1">
                      <p className="text-xs text-gray-500">
                        {new Date(activity.timestamp).toLocaleString()}
                      </p>
                      {activity.location && (
                        <>
                          <span className="text-xs text-gray-400">•</span>
                          <p className="text-xs text-gray-500">{activity.location}</p>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Common rota management tasks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {canManageRotas && (
              <>
                <Button 
                  variant="outline" 
                  className="h-auto p-4 flex flex-col items-center space-y-2"
                  onClick={handleNavigateToBuilder}
                >
                  <FileText className="h-6 w-6" />
                  <span>Create Template</span>
                </Button>
                <Button 
                  variant="outline" 
                  className="h-auto p-4 flex flex-col items-center space-y-2"
                  onClick={handleNavigateToScheduler}
                >
                  <CalendarDays className="h-6 w-6" />
                  <span>Generate Schedule</span>
                </Button>
                <Button 
                  variant="outline" 
                  className="h-auto p-4 flex flex-col items-center space-y-2"
                  onClick={() => navigate('/employees')}
                >
                  <Users className="h-6 w-6" />
                  <span>Manage Staff</span>
                </Button>
              </>
            )}
            <Button 
              variant="outline" 
              className="h-auto p-4 flex flex-col items-center space-y-2"
              onClick={handleNavigateToSchedule}
            >
              <CalendarDays className="h-6 w-6" />
              <span>View Schedule</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Notice for GPs/ANPs */}
      {(userRole === 'gp' || userRole === 'anp') && (
        <Card className="border-blue-200 bg-blue-50">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-blue-600" />
              <div>
                <p className="text-blue-800 font-medium">Staff View</p>
                <p className="text-blue-700 text-sm">
                  You can view your assigned shifts and request time off. 
                  Contact administrators for schedule changes or new assignments.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Coverage Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BarChart3 className="h-5 w-5" />
            <span>Coverage Analysis</span>
          </CardTitle>
          <CardDescription>Shift coverage by location (next 7 days)</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {locationData.slice(0, 6).map((location, index) => {
              // Mock coverage data
              const totalShifts = Math.floor(Math.random() * 20) + 10;
              const filledShifts = Math.floor(totalShifts * (0.6 + Math.random() * 0.3));
              const coveragePercent = (filledShifts / totalShifts) * 100;
              
              return (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-medium truncate">
                        {location['Location Name']}
                      </p>
                      <span className="text-sm text-gray-600 ml-2">
                        {filledShifts}/{totalShifts} shifts
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          coveragePercent >= 80 ? 'bg-green-600' :
                          coveragePercent >= 60 ? 'bg-yellow-600' : 'bg-red-600'
                        }`}
                        style={{ width: `${coveragePercent}%` }}
                      />
                    </div>
                  </div>
                  <div className="ml-4 text-sm font-medium">
                    {Math.round(coveragePercent)}%
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}