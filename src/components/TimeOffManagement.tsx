import React, { useState, useEffect } from 'react';
import { useAuth } from './AuthProvider';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { Calendar } from './ui/calendar';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { toast } from './ui/sonner';
// Icons as inline SVG components to avoid external import issues
const CalendarIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
  </svg>
);

const Clock = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="12,6 12,12 16,14"></polyline>
  </svg>
);

const Plus = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

const MoreHorizontal = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="1"></circle>
    <circle cx="19" cy="12" r="1"></circle>
    <circle cx="5" cy="12" r="1"></circle>
  </svg>
);

const Check = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <polyline points="20,6 9,17 4,12"></polyline>
  </svg>
);

const X = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

const User = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);

const MapPin = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3"></circle>
  </svg>
);

const RefreshCw = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"></path>
    <path d="M21 3v5h-5"></path>
    <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"></path>
    <path d="M3 21v-5h5"></path>
  </svg>
);

const AlertTriangle = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
    <line x1="12" y1="9" x2="12" y2="13"></line>
    <line x1="12" y1="17" x2="12.01" y2="17"></line>
  </svg>
);

const PaperclipIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66L9.64 16.2a2 2 0 0 1-2.83-2.83l8.49-8.49"></path>
  </svg>
);

const Send = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <line x1="22" y1="2" x2="11" y2="13"></line>
    <polygon points="22,2 15,22 11,13 2,9 22,2"></polygon>
  </svg>
);

const Eye = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
    <circle cx="12" cy="12" r="3"></circle>
  </svg>
);

const Edit = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
  </svg>
);

const Trash2 = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <polyline points="3,6 5,6 21,6"></polyline>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
    <line x1="10" y1="11" x2="10" y2="17"></line>
    <line x1="14" y1="11" x2="14" y2="17"></line>
  </svg>
);

const Shield = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
  </svg>
);
import { locationData } from '../data/locationData';

interface TimeOffRequest {
  id: string;
  userId: string;
  userName: string;
  userRole: string;
  location: string;
  team: string;
  type: 'time-off' | 'shift-swap';
  startDate: string;
  endDate: string;
  reason: string;
  status: 'pending' | 'approved' | 'denied';
  requestDate: string;
  approvedBy?: string;
  approvedDate?: string;
  swapWithUserId?: string;
  swapWithUserName?: string;
  swapDate?: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  notes?: string;
}

// Generate mock time-off requests
const generateTimeOffRequests = (): TimeOffRequest[] => {
  const requests: TimeOffRequest[] = [];
  const users = [
    { name: 'Dr. Sarah Johnson', role: 'gp', location: 'HMP Belmarsh', team: 'Medical Team A' },
    { name: 'Dr. Michael Brown', role: 'gp', location: 'HMP Wandsworth', team: 'Medical Team B' },
    { name: 'Dr. Emily Davis', role: 'anp', location: 'IRC Harmondsworth', team: 'Nursing Team' },
    { name: 'Dr. James Wilson', role: 'gp', location: 'HMP Pentonville', team: 'Medical Team C' },
    { name: 'Dr. Lisa Anderson', role: 'anp', location: 'STC Medway', team: 'Youth Team' },
    { name: 'Dr. Robert Taylor', role: 'gp', location: 'HMP Bristol', team: 'Medical Team D' },
    { name: 'Dr. Jennifer White', role: 'anp', location: 'Gatwick IRC', team: 'Medical Team E' }
  ];

  const reasons = [
    'Annual Leave',
    'Sick Leave',
    'Family Emergency',
    'Medical Appointment',
    'Personal Day',
    'Training Course',
    'Conference Attendance'
  ];

  for (let i = 0; i < 20; i++) {
    const user = users[Math.floor(Math.random() * users.length)];
    const startDate = new Date();
    startDate.setDate(startDate.getDate() + Math.floor(Math.random() * 60));
    const endDate = new Date(startDate);
    endDate.setDate(startDate.getDate() + Math.floor(Math.random() * 5));

    const request: TimeOffRequest = {
      id: `timeoff_${i + 1}`,
      userId: `user_${i + 1}`,
      userName: user.name,
      userRole: user.role,
      location: user.location,
      team: user.team,
      type: Math.random() > 0.7 ? 'shift-swap' : 'time-off',
      startDate: startDate.toISOString().split('T')[0],
      endDate: endDate.toISOString().split('T')[0],
      reason: reasons[Math.floor(Math.random() * reasons.length)],
      status: Math.random() > 0.6 ? 'pending' : Math.random() > 0.5 ? 'approved' : 'denied',
      requestDate: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      priority: ['low', 'medium', 'high', 'urgent'][Math.floor(Math.random() * 4)] as any,
      notes: Math.random() > 0.5 ? 'Additional context provided by staff member.' : undefined
    };

    if (request.type === 'shift-swap') {
      const swapUser = users[Math.floor(Math.random() * users.length)];
      request.swapWithUserName = swapUser.name;
      request.swapWithUserId = `user_swap_${i}`;
      request.swapDate = startDate.toISOString().split('T')[0];
    }

    if (request.status !== 'pending') {
      request.approvedBy = 'Admin User';
      request.approvedDate = new Date().toISOString().split('T')[0];
    }

    requests.push(request);
  }

  return requests.sort((a, b) => new Date(b.requestDate).getTime() - new Date(a.requestDate).getTime());
};

// Quick Action Dialog Component
function QuickActionDialog({ 
  isOpen, 
  onClose, 
  onSubmit,
  type = 'time-off'
}: {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (request: Partial<TimeOffRequest>) => void;
  type?: 'time-off' | 'shift-swap';
}) {
  const { user, userRole } = useAuth();
  const [startDate, setStartDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();
  const [reason, setReason] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high' | 'urgent'>('medium');
  const [notes, setNotes] = useState('');
  const [swapWithUser, setSwapWithUser] = useState('');

  const handleSubmit = () => {
    if (!startDate || !reason) {
      toast.error('Please fill in all required fields');
      return;
    }

    const request: Partial<TimeOffRequest> = {
      userId: user?.id || 'current_user',
      userName: user?.name || 'Current User',
      userRole: userRole || 'gp',
      location: user?.location || 'Default Location',
      team: user?.team || 'Default Team',
      type,
      startDate: startDate.toISOString().split('T')[0],
      endDate: endDate ? endDate.toISOString().split('T')[0] : startDate.toISOString().split('T')[0],
      reason,
      status: 'pending',
      requestDate: new Date().toISOString().split('T')[0],
      priority,
      notes: notes || undefined,
      swapWithUserName: type === 'shift-swap' ? swapWithUser : undefined
    };

    onSubmit(request);
    onClose();
    
    // Reset form
    setStartDate(undefined);
    setEndDate(undefined);
    setReason('');
    setPriority('medium');
    setNotes('');
    setSwapWithUser('');
  };

  const availableStaff = (Array.isArray(locationData) ? locationData : [])
    .filter(loc => {
      return loc && 
             typeof loc === 'object' && 
             loc['Location Name'] && 
             typeof loc['Location Name'] === 'string' &&
             loc['Location Name'] === user?.location;
    })
    .flatMap(loc => {
      if (!loc.Employees) return [];
      if (typeof loc.Employees === 'string') {
        return loc.Employees.split(';').map(emp => emp.trim()).filter(emp => emp.length > 0);
      } else if (Array.isArray(loc.Employees)) {
        return loc.Employees.filter(emp => typeof emp === 'string' && emp.trim().length > 0).map(emp => emp.trim());
      }
      return [];
    })
    .filter(emp => emp !== user?.name);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>
            {type === 'time-off' ? 'Request Time Off' : 'Request Shift Swap'}
          </DialogTitle>
          <DialogDescription>
            {type === 'time-off' 
              ? 'Submit a time-off request for approval'
              : 'Request to swap your shift with another staff member'
            }
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Start Date *</Label>
            <Calendar
              mode="single"
              selected={startDate}
              onSelect={setStartDate}
              disabled={(date) => date < new Date()}
              className="rounded-md border"
            />
          </div>

          {type === 'time-off' && (
            <div className="space-y-2">
              <Label>End Date (optional)</Label>
              <Calendar
                mode="single"
                selected={endDate}
                onSelect={setEndDate}
                disabled={(date) => date < (startDate || new Date())}
                className="rounded-md border"
              />
            </div>
          )}

          {type === 'shift-swap' && (
            <div className="space-y-2">
              <Label>Swap with Staff Member</Label>
              <Select value={swapWithUser} onValueChange={setSwapWithUser}>
                <SelectTrigger>
                  <SelectValue placeholder="Select staff member..." />
                </SelectTrigger>
                <SelectContent>
                  {availableStaff.map(staff => (
                    <SelectItem key={staff} value={staff}>
                      {staff}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          <div className="space-y-2">
            <Label>Reason *</Label>
            <Select value={reason} onValueChange={setReason}>
              <SelectTrigger>
                <SelectValue placeholder="Select reason..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Annual Leave">Annual Leave</SelectItem>
                <SelectItem value="Sick Leave">Sick Leave</SelectItem>
                <SelectItem value="Family Emergency">Family Emergency</SelectItem>
                <SelectItem value="Medical Appointment">Medical Appointment</SelectItem>
                <SelectItem value="Personal Day">Personal Day</SelectItem>
                <SelectItem value="Training Course">Training Course</SelectItem>
                <SelectItem value="Conference Attendance">Conference Attendance</SelectItem>
                <SelectItem value="Other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Priority</Label>
            <Select value={priority} onValueChange={(value: any) => setPriority(value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="urgent">Urgent</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Additional Notes</Label>
            <Textarea
              placeholder="Any additional information..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>
            <Send className="h-4 w-4 mr-2" />
            Submit Request
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default function TimeOffManagement() {
  const { userRole, user } = useAuth();
  const [timeOffRequests, setTimeOffRequests] = useState<TimeOffRequest[]>([]);
  const [showQuickAction, setShowQuickAction] = useState(false);
  const [quickActionType, setQuickActionType] = useState<'time-off' | 'shift-swap'>('time-off');
  const [selectedRequest, setSelectedRequest] = useState<TimeOffRequest | null>(null);
  const [showRequestDetail, setShowRequestDetail] = useState(false);
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'approved' | 'denied'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    setTimeOffRequests(generateTimeOffRequests());
  }, []);

  // Enhanced approval logic for ANP restrictions
  const canApproveRequests = userRole === 'super_admin' || userRole === 'admin' || userRole === 'anp';
  
  // Helper function to check if ANP can approve a specific request
  const canApproveRequest = (request: TimeOffRequest) => {
    if (userRole === 'super_admin' || userRole === 'admin') {
      return true; // Admins can approve all requests
    }
    
    if (userRole === 'anp') {
      // ANPs cannot approve their own requests
      return request.userName !== user?.name;
    }
    
    return false; // GPs cannot approve requests
  };

  const filteredRequests = timeOffRequests.filter(request => {
    const matchesStatus = filterStatus === 'all' || request.status === filterStatus;
    const matchesSearch = !searchTerm || 
      request.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.reason.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Data isolation: ANP users see only their own requests, GP users see only their own requests
    if (userRole === 'gp' || userRole === 'anp') {
      return matchesStatus && matchesSearch && request.userName === user?.name;
    }
    
    // Admins and Super Admins see all requests
    return matchesStatus && matchesSearch;
  });

  const handleQuickAction = (request: Partial<TimeOffRequest>) => {
    const newRequest: TimeOffRequest = {
      id: `timeoff_${Date.now()}`,
      userId: request.userId!,
      userName: request.userName!,
      userRole: request.userRole!,
      location: request.location!,
      team: request.team!,
      type: request.type!,
      startDate: request.startDate!,
      endDate: request.endDate!,
      reason: request.reason!,
      status: 'pending',
      requestDate: new Date().toISOString().split('T')[0],
      priority: request.priority!,
      notes: request.notes,
      swapWithUserName: request.swapWithUserName
    };

    setTimeOffRequests(prev => [newRequest, ...prev]);
    
    toast.success(
      request.type === 'time-off' 
        ? 'Time-off request submitted successfully'
        : 'Shift swap request submitted successfully'
    );
  };

  const handleApproveRequest = (requestId: string) => {
    const request = timeOffRequests.find(r => r.id === requestId);
    
    if (request && !canApproveRequest(request)) {
      if (userRole === 'anp' && request.userName === user?.name) {
        toast.error('You cannot approve your own request');
        return;
      }
      toast.error('You do not have permission to approve this request');
      return;
    }

    setTimeOffRequests(prev => prev.map(request => 
      request.id === requestId 
        ? { 
            ...request, 
            status: 'approved' as const,
            approvedBy: user?.name || 'Admin',
            approvedDate: new Date().toISOString().split('T')[0]
          }
        : request
    ));
    toast.success('Request approved successfully');
  };

  const handleDenyRequest = (requestId: string) => {
    const request = timeOffRequests.find(r => r.id === requestId);
    
    if (request && !canApproveRequest(request)) {
      if (userRole === 'anp' && request.userName === user?.name) {
        toast.error('You cannot deny your own request');
        return;
      }
      toast.error('You do not have permission to deny this request');
      return;
    }

    setTimeOffRequests(prev => prev.map(request => 
      request.id === requestId 
        ? { 
            ...request, 
            status: 'denied' as const,
            approvedBy: user?.name || 'Admin',
            approvedDate: new Date().toISOString().split('T')[0]
          }
        : request
    ));
    toast.success('Request denied');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'denied': return 'bg-red-100 text-red-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'medium': return 'bg-blue-100 text-blue-800';
      case 'low': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDateRange = (startDate: string, endDate: string) => {
    const start = new Date(startDate).toLocaleDateString('en-GB');
    const end = new Date(endDate).toLocaleDateString('en-GB');
    return start === end ? start : `${start} - ${end}`;
  };

  return (
    <div className="p-4 lg:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1>Time Off Management</h1>
          <p className="text-gray-600 mt-1">
            {canApproveRequests ? (
              userRole === 'anp' ? 
                'Request time off and approve other staff requests (cannot approve your own)' :
                'Manage time-off requests and shift swaps'
            ) : 'Request time off and manage your leave'}
          </p>
        </div>
        
        <div className="flex items-center space-x-2 mt-4 sm:mt-0">
          <Button 
            onClick={() => {
              setQuickActionType('time-off');
              setShowQuickAction(true);
            }}
            className="flex items-center space-x-2"
          >
            <Plus className="h-4 w-4" />
            <span>Request Time Off</span>
          </Button>
          <Button 
            variant="outline"
            onClick={() => {
              setQuickActionType('shift-swap');
              setShowQuickAction(true);
            }}
            className="flex items-center space-x-2"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Shift Swap</span>
          </Button>
        </div>
      </div>

      {/* Role-based Information Alert for ANPs */}
      {userRole === 'anp' && (
        <Card className="border-blue-200 bg-blue-50">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2 text-blue-800">
              <Shield className="h-5 w-5" />
              <p className="text-sm">
                <strong>ANP Permissions:</strong> You can approve other staff requests but cannot approve your own time-off requests.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Pending Requests</p>
                <p className="text-orange-600">
                  {filteredRequests.filter(r => r.status === 'pending').length}
                </p>
              </div>
              <Clock className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Approved</p>
                <p className="text-green-600">
                  {filteredRequests.filter(r => r.status === 'approved').length}
                </p>
              </div>
              <Check className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Time Off Requests</p>
                <p className="text-blue-600">
                  {filteredRequests.filter(r => r.type === 'time-off').length}
                </p>
              </div>
              <CalendarIcon className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Shift Swaps</p>
                <p className="text-purple-600">
                  {filteredRequests.filter(r => r.type === 'shift-swap').length}
                </p>
              </div>
              <RefreshCw className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Label>Search</Label>
              <Input
                placeholder="Search by name, reason, or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <Label>Status Filter</Label>
              <Select value={filterStatus} onValueChange={(value: any) => setFilterStatus(value)}>
                <SelectTrigger className="w-40 mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Requests</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="denied">Denied</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Requests List */}
      <Card>
        <CardHeader>
          <CardTitle>Time Off Requests</CardTitle>
          <CardDescription>
            {filteredRequests.length} request(s) found
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredRequests.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <CalendarIcon className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No time-off requests found</p>
              </div>
            ) : (
              filteredRequests.map(request => {
                const canApproveThisRequest = canApproveRequest(request);
                const isOwnRequest = request.userName === user?.name;
                
                return (
                  <div
                    key={request.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h4 className="font-medium">{request.userName}</h4>
                        <Badge className={getStatusColor(request.status)}>
                          {request.status}
                        </Badge>
                        <Badge className={getPriorityColor(request.priority)}>
                          {request.priority}
                        </Badge>
                        {request.type === 'shift-swap' && (
                          <Badge variant="outline" className="flex items-center space-x-1">
                            <RefreshCw className="h-3 w-3" />
                            <span>Swap</span>
                          </Badge>
                        )}
                        {isOwnRequest && (
                          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                            Your Request
                          </Badge>
                        )}
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm text-gray-600">
                        <div className="flex items-center space-x-1">
                          <CalendarIcon className="h-4 w-4" />
                          <span>{formatDateRange(request.startDate, request.endDate)}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MapPin className="h-4 w-4" />
                          <span>{request.location}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <User className="h-4 w-4" />
                          <span>{request.reason}</span>
                        </div>
                      </div>
                      
                      {request.type === 'shift-swap' && request.swapWithUserName && (
                        <div className="mt-2 text-sm text-blue-600">
                          Swap with: {request.swapWithUserName}
                        </div>
                      )}
                      
                      {/* ANP Self-Request Warning */}
                      {userRole === 'anp' && isOwnRequest && request.status === 'pending' && (
                        <div className="mt-2 flex items-center space-x-1 text-xs text-amber-600">
                          <AlertTriangle className="h-3 w-3" />
                          <span>Waiting for admin/colleague approval (cannot self-approve)</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setSelectedRequest(request);
                          setShowRequestDetail(true);
                        }}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      
                      {canApproveThisRequest && request.status === 'pending' && (
                        <>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleApproveRequest(request.id)}
                            className="text-green-600 hover:text-green-700"
                          >
                            <Check className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDenyRequest(request.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </CardContent>
      </Card>

      {/* Quick Action Dialog */}
      <QuickActionDialog
        isOpen={showQuickAction}
        onClose={() => setShowQuickAction(false)}
        onSubmit={handleQuickAction}
        type={quickActionType}
      />

      {/* Request Detail Dialog */}
      {selectedRequest && (
        <Dialog open={showRequestDetail} onOpenChange={setShowRequestDetail}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Request Details</DialogTitle>
              <DialogDescription>
                {selectedRequest.type === 'time-off' ? 'Time Off Request' : 'Shift Swap Request'}
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Staff Member</Label>
                  <p className="text-sm text-gray-600">{selectedRequest.userName}</p>
                </div>
                <div>
                  <Label>Status</Label>
                  <Badge className={getStatusColor(selectedRequest.status)}>
                    {selectedRequest.status}
                  </Badge>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Date Range</Label>
                  <p className="text-sm text-gray-600">
                    {formatDateRange(selectedRequest.startDate, selectedRequest.endDate)}
                  </p>
                </div>
                <div>
                  <Label>Priority</Label>
                  <Badge className={getPriorityColor(selectedRequest.priority)}>
                    {selectedRequest.priority}
                  </Badge>
                </div>
              </div>
              
              <div>
                <Label>Reason</Label>
                <p className="text-sm text-gray-600">{selectedRequest.reason}</p>
              </div>
              
              <div>
                <Label>Location & Team</Label>
                <p className="text-sm text-gray-600">
                  {selectedRequest.location} - {selectedRequest.team}
                </p>
              </div>
              
              {selectedRequest.type === 'shift-swap' && selectedRequest.swapWithUserName && (
                <div>
                  <Label>Swap With</Label>
                  <p className="text-sm text-gray-600">{selectedRequest.swapWithUserName}</p>
                </div>
              )}
              
              {selectedRequest.notes && (
                <div>
                  <Label>Additional Notes</Label>
                  <p className="text-sm text-gray-600">{selectedRequest.notes}</p>
                </div>
              )}
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Request Date</Label>
                  <p className="text-sm text-gray-600">
                    {new Date(selectedRequest.requestDate).toLocaleDateString('en-GB')}
                  </p>
                </div>
                {selectedRequest.approvedBy && (
                  <div>
                    <Label>Approved By</Label>
                    <p className="text-sm text-gray-600">{selectedRequest.approvedBy}</p>
                  </div>
                )}
              </div>

              {/* ANP Permission Notice in Dialog */}
              {userRole === 'anp' && selectedRequest.userName === user?.name && selectedRequest.status === 'pending' && (
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
                  <div className="flex items-center space-x-2 text-amber-800">
                    <Shield className="h-4 w-4" />
                    <p className="text-sm">
                      As an ANP, you cannot approve your own request. It requires approval from an admin or colleague.
                    </p>
                  </div>
                </div>
              )}
            </div>
            
            <DialogFooter>
              {canApproveRequest(selectedRequest) && selectedRequest.status === 'pending' && (
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    onClick={() => {
                      handleDenyRequest(selectedRequest.id);
                      setShowRequestDetail(false);
                    }}
                    className="text-red-600 hover:text-red-700"
                  >
                    <X className="h-4 w-4 mr-2" />
                    Deny
                  </Button>
                  <Button
                    onClick={() => {
                      handleApproveRequest(selectedRequest.id);
                      setShowRequestDetail(false);
                    }}
                    className="text-green-600 hover:text-green-700"
                  >
                    <Check className="h-4 w-4 mr-2" />
                    Approve
                  </Button>
                </div>
              )}
              <Button variant="outline" onClick={() => setShowRequestDetail(false)}>
                Close
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}