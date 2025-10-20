import React, { useState, useEffect } from 'react';
import { useNavigate } from './SimpleRouter';
import { useAuth } from './AuthProvider';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger, DropdownMenuCheckboxItem } from './ui/dropdown-menu';
import { Checkbox } from './ui/checkbox';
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

const Plus = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const Download = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
  </svg>
);

const Filter = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <polygon points="22,3 2,3 10,12.46 10,19 14,21 14,12.46" />
  </svg>
);

const ChevronLeft = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <polyline points="15,18 9,12 15,6" />
  </svg>
);

const ChevronRight = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <polyline points="9,18 15,12 9,6" />
  </svg>
);

const Trash2 = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <polyline points="3,6 5,6 21,6" />
    <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
    <line x1="10" y1="11" x2="10" y2="17" />
    <line x1="14" y1="11" x2="14" y2="17" />
  </svg>
);

const UserPlus = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
    <circle cx="8.5" cy="7" r="4" />
    <line x1="20" y1="8" x2="20" y2="14" />
    <line x1="23" y1="11" x2="17" y2="11" />
  </svg>
);

const Save = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z" />
    <polyline points="17,21 17,13 7,13 7,21" />
    <polyline points="7,3 7,8 15,8" />
  </svg>
);

const X = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const AlertTriangle = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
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

const List = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <line x1="8" y1="6" x2="21" y2="6" />
    <line x1="8" y1="12" x2="21" y2="12" />
    <line x1="8" y1="18" x2="21" y2="18" />
    <line x1="3" y1="6" x2="3.01" y2="6" />
    <line x1="3" y1="12" x2="3.01" y2="12" />
    <line x1="3" y1="18" x2="3.01" y2="18" />
  </svg>
);

const Settings = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1 1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const Search = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="11" cy="11" r="8" />
    <path d="M21 21l-4.35-4.35" />
  </svg>
);

const CalendarPlus = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
    <line x1="12" y1="15" x2="12" y2="19" />
    <line x1="10" y1="17" x2="14" y2="17" />
  </svg>
);

const RefreshCw = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <polyline points="23,4 23,10 17,10" />
    <polyline points="1,20 1,14 7,14" />
    <path d="M20.49 9A9 9 0 005.64 5.64L1 10m22 4a9 9 0 01-14.85 4.36L23 14" />
  </svg>
);

const CheckSquare = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <polyline points="9,11 12,14 22,4" />
    <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
  </svg>
);

const Edit = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);

const MoreHorizontal = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="1" />
    <circle cx="19" cy="12" r="1" />
    <circle cx="5" cy="12" r="1" />
  </svg>
);

const Copy = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
  </svg>
);
import { locationData } from '../data/locationData';
import { logRotaActivity } from '../utils/activityTracker';
import { getRateForEmployee } from './RateManagement';
import { 
  getGeneratedShifts, 
  getGeneratedShiftsForLocationAndWeek,
  clearAllGeneratedShifts,
  deleteGeneratedShift,
  GeneratedShift 
} from '../utils/shiftGenerator';
import { getWeeklyTemplates } from '../utils/templateManager';
import { getEmployeeNameFromId } from '../utils/dataHelpers';

// Session type from templates
type TemplateSessionType = 'GP' | 'IDTS' | 'Remote NR' | 'On-Call' | 'Onsite NR';

// Session type configurations (matching RotaTemplateBuilder)
const SESSION_CONFIG: Record<TemplateSessionType, { color: string; bgColor: string; borderColor: string; textColor: string }> = {
  'GP': {
    color: '#5B47C3',
    bgColor: 'bg-purple-600',
    borderColor: 'border-purple-600',
    textColor: 'text-purple-700'
  },
  'IDTS': {
    color: '#E91E63',
    bgColor: 'bg-pink-600',
    borderColor: 'border-pink-600',
    textColor: 'text-pink-700'
  },
  'Remote NR': {
    color: '#9E9E9E',
    bgColor: 'bg-gray-500',
    borderColor: 'border-gray-500',
    textColor: 'text-gray-700'
  },
  'On-Call': {
    color: '#FF9800',
    bgColor: 'bg-orange-500',
    borderColor: 'border-orange-500',
    textColor: 'text-orange-700'
  },
  'Onsite NR': {
    color: '#00BCD4',
    bgColor: 'bg-cyan-500',
    borderColor: 'border-cyan-500',
    textColor: 'text-cyan-700'
  }
};

// Helper function to get session type color config
const getSessionTypeConfig = (sessionType: string) => {
  return SESSION_CONFIG[sessionType as TemplateSessionType] || null;
};

interface RotaEntry {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  breakStart?: string;
  breakEnd?: string;
  location: string;
  team: string;
  assignedStaff?: string;
  status: 'vacant' | 'filled' | 'pending';
  rate?: number;
  sessionType: 'full-day' | 'half-day' | 'on-call' | TemplateSessionType;
  role?: string; // GP1D, Admin, etc.
}

// Generate comprehensive rota data - PERSISTENT AND CONSISTENT DATA
const generateRotaData = (): RotaEntry[] => {
  const rotaEntries: RotaEntry[] = [];
  let idCounter = 1;
  
  // Use current date and generate for 3 months - past, current, and future
  const baseDate = new Date();
  baseDate.setDate(baseDate.getDate() - 30); // Start 30 days ago
  
  // Generate data for 3 months from the base date for consistency
  for (let dayOffset = 0; dayOffset < 90; dayOffset++) {
    const currentDate = new Date(baseDate);
    currentDate.setDate(baseDate.getDate() + dayOffset);
    const dateStr = currentDate.toISOString().split('T')[0];
    
    // Skip Sundays for most locations (some may have reduced coverage)
    const isWeekend = currentDate.getDay() === 0 || currentDate.getDay() === 6;
    
    locationData.slice(0, 12).forEach((location, locationIndex) => {
      const employees = location.Employees.split(';').filter(emp => emp.trim());
      const locationName = location['Location Name'];
      const teamName = location['Team Name'];
      
      // Determine number of shifts based on location type and day - CONSISTENT LOGIC
      let shiftsPerDay = 2; // Default
      if (location.Type === 'Immigration Removal Centre') {
        shiftsPerDay = isWeekend ? 2 : 3; // IRC needs more coverage
      } else if (location.Type === 'Secure Training Centre') {
        shiftsPerDay = isWeekend ? 1 : 2; // STC has reduced weekend coverage
      } else {
        shiftsPerDay = isWeekend ? 1 : 2; // Prison standard coverage
      }
      
      // Use deterministic logic instead of random for consistency
      const seedValue = dayOffset + locationIndex;
      if (isWeekend && seedValue % 4 === 0) shiftsPerDay = 0; // Some weekend gaps
      
      for (let shiftIndex = 0; shiftIndex < shiftsPerDay; shiftIndex++) {
        const shiftTemplates = [
          { 
            start: '08:00', 
            end: '16:00', 
            breakStart: '12:00', 
            breakEnd: '13:00',
            type: 'Morning Shift' 
          },
          { 
            start: '16:00', 
            end: '00:00', 
            breakStart: '20:00', 
            breakEnd: '21:00',
            type: 'Evening Shift' 
          },
          { 
            start: '00:00', 
            end: '08:00', 
            breakStart: '04:00', 
            breakEnd: '05:00',
            type: 'Night Shift' 
          },
          { 
            start: '09:00', 
            end: '17:00', 
            breakStart: '12:30', 
            breakEnd: '13:30',
            type: 'Day Shift' 
          },
          { 
            start: '12:00', 
            end: '20:00', 
            breakStart: '16:00', 
            breakEnd: '17:00',
            type: 'Afternoon Shift' 
          }
        ];
        
        const shift = shiftTemplates[shiftIndex % shiftTemplates.length];
        
        // Assign staff based on deterministic patterns for consistency
        let assignedStaff: string | undefined;
        let role: string | undefined;
        const assignmentSeed = (dayOffset + shiftIndex + locationIndex) % 10;
        const assignmentChance = isWeekend ? 5 : 7; // Lower weekend coverage
        
        if (assignmentSeed < assignmentChance && employees.length > 0) {
          // More realistic staff assignment - deterministic selection
          const staffIndex = (dayOffset + shiftIndex) % employees.length;
          assignedStaff = employees[staffIndex].trim();
          
          // Assign roles based on staff name patterns (simplified for demo)
          if (assignedStaff.toLowerCase().includes('dr') || assignedStaff.toLowerCase().includes('doctor')) {
            role = 'GP1D';
          } else if (assignedStaff.toLowerCase().includes('admin') || assignmentSeed % 4 === 0) {
            role = 'Admin';
          } else {
            role = 'GP1D'; // Default to GP
          }
        }
        
        const status: RotaEntry['status'] = assignedStaff ? 'filled' : 
          (assignmentSeed === 8 ? 'pending' : 'vacant');
        
        rotaEntries.push({
          id: `rota_${idCounter++}`,
          date: dateStr,
          startTime: shift.start,
          endTime: shift.end,
          breakStart: shift.breakStart,
          breakEnd: shift.breakEnd,
          location: locationName,
          team: teamName,
          assignedStaff,
          status,
          rate: assignedStaff ? getRateForEmployee(assignedStaff, locationName) : undefined,
          sessionType: shiftIndex === 2 ? 'on-call' : (assignmentSeed % 5 === 0 ? 'half-day' : 'full-day'),
          role
        });
      }
    });
  }
  
  return rotaEntries.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
};

// Enhanced Staff Assignment/Time Edit Modal
function ShiftEditModal({ 
  isOpen, 
  onClose, 
  shift, 
  onUpdate,
  canViewRates
}: { 
  isOpen: boolean;
  onClose: () => void;
  shift: RotaEntry | null;
  onUpdate: (shiftId: string, updates: Partial<RotaEntry>) => void;
  canViewRates: boolean;
}) {
  const [selectedStaff, setSelectedStaff] = useState<string>('');
  const [selectedRole, setSelectedRole] = useState<string>('');
  const [startTime, setStartTime] = useState<string>('');
  const [endTime, setEndTime] = useState<string>('');
  const [breakStart, setBreakStart] = useState<string>('');
  const [breakEnd, setBreakEnd] = useState<string>('');
  const { userRole } = useAuth();
  
  const canEditTimes = userRole === 'super_admin' || userRole === 'admin';

  useEffect(() => {
    if (shift) {
      setSelectedStaff(shift.assignedStaff || "unassigned");
      setSelectedRole(shift.role || "GP");
      setStartTime(shift.startTime);
      setEndTime(shift.endTime);
      setBreakStart(shift.breakStart || '');
      setBreakEnd(shift.breakEnd || '');
    }
  }, [shift]);

  const getStaffForLocation = (locationName: string) => {
    const location = locationData.find(loc => loc['Location Name'] === locationName);
    if (!location) return [];
    return location.Employees.split(';').filter(emp => emp.trim()).map(emp => emp.trim());
  };

  const handleUpdate = () => {
    if (shift) {
      const updates: Partial<RotaEntry> = {
        assignedStaff: selectedStaff === "unassigned" ? undefined : selectedStaff,
        status: selectedStaff === "unassigned" ? 'vacant' : 'filled',
        role: selectedStaff === "unassigned" ? undefined : selectedRole,
        // Always get the most current User Profile Location Rate
        rate: selectedStaff !== "unassigned" ? getRateForEmployee(selectedStaff, shift.location) : undefined
      };

      if (canEditTimes) {
        updates.startTime = startTime;
        updates.endTime = endTime;
        if (breakStart) updates.breakStart = breakStart;
        if (breakEnd) updates.breakEnd = breakEnd;
      }

      onUpdate(shift.id, updates);
    }
  };

  if (!shift) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Edit Shift - Complete Information</DialogTitle>
          <DialogDescription>
            View and modify all shift details for {shift.location}
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="p-4 bg-gray-50 rounded-lg">
            <h4 className="font-medium mb-2">Current Shift Details</h4>
            <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
              <p><strong>Date:</strong> {new Date(shift.date).toLocaleDateString('en-GB')}</p>
              <p><strong>Day:</strong> {new Date(shift.date).toLocaleDateString('en-GB', { weekday: 'long' })}</p>
              <p><strong>Location:</strong> {shift.location}</p>
              <p><strong>Team:</strong> {shift.team}</p>
              <p><strong>Type:</strong> {shift.sessionType}</p>
              <p><strong>Status:</strong> <Badge variant={shift.status === 'vacant' ? 'destructive' : shift.status === 'pending' ? 'secondary' : 'default'}>{shift.status.toUpperCase()}</Badge></p>
            </div>
          </div>

          {canEditTimes && (
            <div className="space-y-3">
              <Label>Time Settings (Admin/Super Admin Only)</Label>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label htmlFor="start-time" className="text-sm">Start Time</Label>
                  <Input
                    id="start-time"
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="end-time" className="text-sm">End Time</Label>
                  <Input
                    id="end-time"
                    type="time"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label htmlFor="break-start" className="text-sm">Break Start</Label>
                  <Input
                    id="break-start"
                    type="time"
                    value={breakStart}
                    onChange={(e) => setBreakStart(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="break-end" className="text-sm">Break End</Label>
                  <Input
                    id="break-end"
                    type="time"
                    value={breakEnd}
                    onChange={(e) => setBreakEnd(e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="staff">Staff Assignment</Label>
            <Select value={selectedStaff} onValueChange={setSelectedStaff}>
              <SelectTrigger>
                <SelectValue placeholder="Choose staff member" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="unassigned">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-200 rounded"></div>
                    <span>Vacant (Unassigned)</span>
                  </div>
                </SelectItem>
                {getStaffForLocation(shift.location).map((staff, index) => (
                  <SelectItem key={`${shift.location}-${staff}-${index}`} value={staff}>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-200 rounded"></div>
                      <span>{staff}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {selectedStaff !== "unassigned" && (
            <div className="space-y-2">
              <Label htmlFor="role">Session Type</Label>
              <Select value={selectedRole} onValueChange={setSelectedRole}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose session type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="GP">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-purple-600 rounded"></div>
                      <span>GP</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="IDTS">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-pink-600 rounded"></div>
                      <span>IDTS</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="Remote NR">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-gray-500 rounded"></div>
                      <span>Remote NR</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="On-Call">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-orange-500 rounded"></div>
                      <span>On-Call</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="Onsite NR">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-cyan-500 rounded"></div>
                      <span>Onsite NR</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          {shift.assignedStaff && (
            <div className="p-3 bg-blue-50 rounded-lg">
              <p className="text-sm">
                <strong>Currently assigned:</strong> {shift.assignedStaff}
                {shift.role && <Badge variant="secondary" className="ml-2">{shift.role}</Badge>}
              </p>
              {canViewRates && shift.rate && (
                <div className="mt-2 p-2 bg-green-50 rounded border border-green-200">
                  <p className="text-sm text-green-700">
                    <strong>User Profile Location Rate:</strong> £{shift.rate}/hr
                  </p>
                  <p className="text-xs text-green-600">
                    Applied for {shift.assignedStaff} at {shift.location}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Complete shift information display */}
          <div className="p-3 bg-gray-50 rounded-lg">
            <h4 className="text-sm font-medium mb-2">Complete Shift Information</h4>
            <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
              <p><strong>Time Range:</strong> {shift.startTime} - {shift.endTime}</p>
              <p><strong>Duration:</strong> {(() => {
                const start = new Date(`2000-01-01T${shift.startTime}`);
                const end = new Date(`2000-01-01T${shift.endTime}`);
                let duration = (end.getTime() - start.getTime()) / (1000 * 60 * 60);
                if (duration < 0) duration += 24;
                return `${duration}h`;
              })()}</p>
              {shift.breakStart && shift.breakEnd && (
                <>
                  <p><strong>Break:</strong> {shift.breakStart} - {shift.breakEnd}</p>
                  <p><strong>Break Duration:</strong> {(() => {
                    const start = new Date(`2000-01-01T${shift.breakStart}`);
                    const end = new Date(`2000-01-01T${shift.breakEnd}`);
                    const duration = (end.getTime() - start.getTime()) / (1000 * 60);
                    return `${duration}min`;
                  })()}</p>
                </>
              )}
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleUpdate}>
            <Save className="h-4 w-4 mr-2" />
            Save Changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// Add New Shift Modal for Super Admin
function AddShiftModal({ 
  isOpen, 
  onClose, 
  onAdd,
  selectedDate
}: { 
  isOpen: boolean;
  onClose: () => void;
  onAdd: (newShift: Omit<RotaEntry, 'id'>) => void;
  selectedDate: Date | null;
}) {
  const [selectedLocation, setSelectedLocation] = useState<string>('');
  const [selectedStaff, setSelectedStaff] = useState<string>('unassigned');
  const [selectedRole, setSelectedRole] = useState<string>('GP');
  const [startTime, setStartTime] = useState<string>('09:00');
  const [endTime, setEndTime] = useState<string>('17:00');
  const [breakStart, setBreakStart] = useState<string>('12:00');
  const [breakEnd, setBreakEnd] = useState<string>('13:00');
  const [sessionType, setSessionType] = useState<'full-day' | 'half-day' | 'on-call'>('full-day');
  const [shiftDate, setShiftDate] = useState<string>('');

  useEffect(() => {
    if (selectedDate) {
      setShiftDate(selectedDate.toISOString().split('T')[0]);
    }
  }, [selectedDate]);

  const getStaffForLocation = (locationName: string) => {
    const location = locationData.find(loc => loc['Location Name'] === locationName);
    if (!location) return [];
    return location.Employees.split(';').filter(emp => emp.trim()).map(emp => emp.trim());
  };

  const getTeamForLocation = (locationName: string) => {
    const location = locationData.find(loc => loc['Location Name'] === locationName);
    return location ? location['Team Name'] : '';
  };

  const handleAdd = () => {
    if (!selectedLocation || !shiftDate || !startTime || !endTime) {
      toast.error('Please fill in all required fields');
      return;
    }

    const newShift: Omit<RotaEntry, 'id'> = {
      date: shiftDate,
      startTime,
      endTime,
      breakStart: breakStart || undefined,
      breakEnd: breakEnd || undefined,
      location: selectedLocation,
      team: getTeamForLocation(selectedLocation),
      assignedStaff: selectedStaff === 'unassigned' ? undefined : selectedStaff,
      status: selectedStaff === 'unassigned' ? 'vacant' : 'filled',
      rate: selectedStaff !== 'unassigned' ? getRateForEmployee(selectedStaff, selectedLocation) : undefined,
      sessionType,
      role: selectedStaff === 'unassigned' ? undefined : selectedRole
    };

    onAdd(newShift);
  };

  const resetForm = () => {
    setSelectedLocation('');
    setSelectedStaff('unassigned');
    setSelectedRole('GP');
    setStartTime('09:00');
    setEndTime('17:00');
    setBreakStart('12:00');
    setBreakEnd('13:00');
    setSessionType('full-day');
    setShiftDate('');
  };

  useEffect(() => {
    if (!isOpen) {
      resetForm();
    }
  }, [isOpen]);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <CalendarPlus className="h-5 w-5" />
            <span>Add New Shift</span>
          </DialogTitle>
          <DialogDescription>
            Create a new shift manually for any location and date
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="shift-date" className="text-sm">Date</Label>
              <Input
                id="shift-date"
                type="date"
                value={shiftDate}
                onChange={(e) => setShiftDate(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="session-type" className="text-sm">Session Type</Label>
              <Select value={sessionType} onValueChange={(value: any) => setSessionType(value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="full-day">Full Day</SelectItem>
                  <SelectItem value="half-day">Half Day</SelectItem>
                  <SelectItem value="on-call">On Call</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="location" className="text-sm">Location</Label>
            <Select value={selectedLocation} onValueChange={setSelectedLocation}>
              <SelectTrigger>
                <SelectValue placeholder="Choose location" />
              </SelectTrigger>
              <SelectContent>
                {locationData.map((location, index) => (
                  <SelectItem key={`location-${location.ID}-${index}`} value={location['Location Name']}>
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-3 w-3" />
                      <span>{location['Location Name']}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3">
            <Label>Time Settings</Label>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <Label htmlFor="add-start-time" className="text-sm">Start Time</Label>
                <Input
                  id="add-start-time"
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="add-end-time" className="text-sm">End Time</Label>
                <Input
                  id="add-end-time"
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <Label htmlFor="add-break-start" className="text-sm">Break Start</Label>
                <Input
                  id="add-break-start"
                  type="time"
                  value={breakStart}
                  onChange={(e) => setBreakStart(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="add-break-end" className="text-sm">Break End</Label>
                <Input
                  id="add-break-end"
                  type="time"
                  value={breakEnd}
                  onChange={(e) => setBreakEnd(e.target.value)}
                />
              </div>
            </div>
          </div>

          {selectedLocation && (
            <div>
              <Label htmlFor="add-staff" className="text-sm">Staff Assignment</Label>
              <Select value={selectedStaff} onValueChange={setSelectedStaff}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="unassigned">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-red-200 rounded"></div>
                      <span>Vacant (Unassigned)</span>
                    </div>
                  </SelectItem>
                  {getStaffForLocation(selectedLocation).map((staff, index) => (
                    <SelectItem key={`${selectedLocation}-${staff}-${index}`} value={staff}>
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-green-200 rounded"></div>
                        <span>{staff}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {selectedStaff !== "unassigned" && (
            <div>
              <Label htmlFor="add-role" className="text-sm">Session Type</Label>
              <Select value={selectedRole} onValueChange={setSelectedRole}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="GP">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-purple-600 rounded"></div>
                      <span>GP</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="IDTS">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-pink-600 rounded"></div>
                      <span>IDTS</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="Remote NR">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-gray-500 rounded"></div>
                      <span>Remote NR</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="On-Call">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-orange-500 rounded"></div>
                      <span>On-Call</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="Onsite NR">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-cyan-500 rounded"></div>
                      <span>Onsite NR</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          {selectedLocation && selectedStaff !== 'unassigned' && (
            <div className="p-3 bg-green-50 rounded-lg border border-green-200">
              <p className="text-sm text-green-700">
                <strong>Rate Preview:</strong> £{getRateForEmployee(selectedStaff, selectedLocation)}/hr
              </p>
              <p className="text-xs text-green-600">
                This rate will be applied for {selectedStaff} at {selectedLocation}
              </p>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleAdd}>
            <Plus className="h-4 w-4 mr-2" />
            Add Shift
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default function RotaScheduleView() {
  const { userRole, user } = useAuth();
  const navigate = useNavigate();
  const [selectedWeek, setSelectedWeek] = useState(new Date());
  const [selectedMonth, setSelectedMonth] = useState(new Date());
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'week' | 'month' | 'list'>('week');
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingShift, setEditingShift] = useState<RotaEntry | null>(null);
  const [rotaData, setRotaData] = useState<RotaEntry[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  // Add multi-select state for super admin
  const [selectedScheduleIds, setSelectedScheduleIds] = useState<string[]>([]);
  const [isMultiSelectMode, setIsMultiSelectMode] = useState(false);
  // Add shift modal states
  const [showAddShiftModal, setShowAddShiftModal] = useState(false);
  const [selectedDateForAdd, setSelectedDateForAdd] = useState<Date | null>(null);
  // Import shifts states
  const [showImportDialog, setShowImportDialog] = useState(false);
  const [generatedShifts, setGeneratedShifts] = useState<GeneratedShift[]>([]);

  // Initialize rota data - PERSISTENT ACROSS NAVIGATION WITH FIXED SEED
  useEffect(() => {
    // Use a consistent key to ensure same data across sessions - updated key for fresh data
    const existingData = sessionStorage.getItem('rotaScheduleData_v6_enhanced');
    if (existingData) {
      const data = JSON.parse(existingData);
      setRotaData(data);
    } else {
      // Check if user has explicitly cleared data
      const wasCleared = sessionStorage.getItem('rotaScheduleCleared');
      if (!wasCleared) {
        const newData = generateRotaData();
        setRotaData(newData);
        sessionStorage.setItem('rotaScheduleData_v6_enhanced', JSON.stringify(newData));
      }
      // If cleared, start with empty data
    }

    // Listen for new schedules from RotaScheduler
    const handleNewSchedule = (event: CustomEvent) => {
      const { shifts } = event.detail;
      if (shifts && shifts.length > 0) {
        setRotaData(prev => {
          // Remove duplicates by ID and merge with existing data
          const existingIds = new Set(prev.map(rota => rota.id));
          const newShifts = shifts.filter((shift: any) => !existingIds.has(shift.id));
          const newData = [...prev, ...newShifts];
          sessionStorage.setItem('rotaScheduleData_v6_enhanced', JSON.stringify(newData));
          return newData;
        });
        toast.success(`${shifts.length} new shifts added to schedule from Rota Scheduler`);
      }
    };

    window.addEventListener('rotaScheduleGenerated', handleNewSchedule as EventListener);
    return () => {
      window.removeEventListener('rotaScheduleGenerated', handleNewSchedule as EventListener);
    };
  }, []);

  // Save data to sessionStorage whenever it changes
  useEffect(() => {
    if (rotaData.length > 0) {
      sessionStorage.setItem('rotaScheduleData_v6_enhanced', JSON.stringify(rotaData));
    }
  }, [rotaData]);

  // Function to refresh all rates based on current User Profile Location Rates
  const refreshAllRates = () => {
    setRotaData(prev => prev.map(rota => ({
      ...rota,
      rate: rota.assignedStaff ? getRateForEmployee(rota.assignedStaff, rota.location) : undefined
    })));
    toast.success('All rates refreshed successfully');
  };

  // Refresh rates on component mount to ensure latest rates from RateManagement
  useEffect(() => {
    if (rotaData.length > 0) {
      refreshAllRates();
    }
  }, []);

  // Get unique locations for filter
  const uniqueLocations = [...new Set(locationData.map(item => item['Location Name']))];

  // Filter rotas based on user role and selection
  const filteredRotas = rotaData.filter(rota => {
    const matchesLocation = selectedLocations.length === 0 || selectedLocations.includes(rota.location);
    const matchesSearch = !searchTerm || 
      rota.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (rota.assignedStaff && rota.assignedStaff.toLowerCase().includes(searchTerm.toLowerCase())) ||
      rota.team.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (rota.role && rota.role.toLowerCase().includes(searchTerm.toLowerCase())) ||
      rota.status.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rota.sessionType.toLowerCase().includes(searchTerm.toLowerCase());

    // GP role restrictions: can only see their own assigned shifts
    if (userRole === 'gp' || userRole === 'anp') {
      return matchesLocation && matchesSearch && rota.assignedStaff === user?.email;
    }

    // Admin and Super Admin can see all shifts
    return matchesLocation && matchesSearch;
  });

  // Week navigation helper functions - defined before use
  const getWeekStart = (date: Date) => {
    const start = new Date(date);
    const day = start.getDay();
    const diff = start.getDate() - day + (day === 0 ? -6 : 1); // Monday start
    start.setDate(diff);
    start.setHours(0, 0, 0, 0);
    return start;
  };

  const getWeekEnd = (date: Date) => {
    const start = getWeekStart(date);
    const end = new Date(start);
    end.setDate(start.getDate() + 6);
    end.setHours(23, 59, 59, 999);
    return end;
  };

  // Month navigation helper functions
  const getMonthStart = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1);
  };

  const getMonthEnd = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0);
  };

  // Determine permissions
  const canViewRates = userRole === 'super_admin' || userRole === 'admin';
  const canManageShifts = userRole === 'super_admin' || userRole === 'admin';

  // Get filtered data for current view
  const viewData = viewMode === 'week' 
    ? filteredRotas.filter(rota => {
        const rotaDate = new Date(rota.date);
        const weekStart = getWeekStart(selectedWeek);
        const weekEnd = getWeekEnd(selectedWeek);
        return rotaDate >= weekStart && rotaDate <= weekEnd;
      })
    : viewMode === 'month'
    ? filteredRotas.filter(rota => {
        const rotaDate = new Date(rota.date);
        return rotaDate.getMonth() === selectedMonth.getMonth() && 
               rotaDate.getFullYear() === selectedMonth.getFullYear();
      })
    : filteredRotas;

  // Navigation functions
  const navigateWeek = (direction: 'prev' | 'next') => {
    const newDate = new Date(selectedWeek);
    newDate.setDate(newDate.getDate() + (direction === 'next' ? 7 : -7));
    setSelectedWeek(newDate);
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    const newDate = new Date(selectedMonth);
    newDate.setMonth(newDate.getMonth() + (direction === 'next' ? 1 : -1));
    setSelectedMonth(newDate);
  };

  // Get color for shift based on status and location
  const getShiftColor = (rota: RotaEntry) => {
    if (rota.status === 'vacant') {
      return 'bg-red-100 border-red-200 text-red-800';
    }
    
    // Color code by location type for filled shifts
    const location = locationData.find(loc => loc['Location Name'] === rota.location);
    if (location) {
      switch (location.Type) {
        case 'Immigration Removal Centre':
          return 'bg-blue-100 border-blue-200 text-blue-800';
        case 'Secure Training Centre':
          return 'bg-green-100 border-green-200 text-green-800';
        case 'Prison':
          return 'bg-purple-100 border-purple-200 text-purple-800';
        default:
          return 'bg-gray-100 border-gray-200 text-gray-800';
      }
    }
    
    return 'bg-gray-100 border-gray-200 text-gray-800';
  };

  // Handle shift operations
  const handleUpdateShift = (shiftId: string, updates: Partial<RotaEntry>) => {
    const updatedShift = rotaData.find(rota => rota.id === shiftId);
    setRotaData(prev => prev.map(rota => 
      rota.id === shiftId ? { ...rota, ...updates } : rota
    ));
    setShowEditModal(false);
    setEditingShift(null);

    // Log activity
    if (user && updatedShift) {
      logRotaActivity(
        user,
        userRole,
        'update',
        { 
          id: shiftId,
          location: updatedShift.location, 
          date: updatedShift.date,
          time: `${updatedShift.startTime} - ${updatedShift.endTime}`,
          assignedStaff: updatedShift.assignedStaff
        },
        Object.keys(updates).map(field => ({
          field,
          oldValue: String(updatedShift[field as keyof RotaEntry] || ''),
          newValue: String(updates[field as keyof RotaEntry] || '')
        }))
      );
    }

    toast.success('Shift updated successfully');
  };

  const handleAddShift = (newShift: Omit<RotaEntry, 'id'>) => {
    const shiftWithId = {
      ...newShift,
      id: `rota_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    };
    
    setRotaData(prev => [...prev, shiftWithId]);
    setShowAddShiftModal(false);
    setSelectedDateForAdd(null);

    // Log activity
    if (user) {
      logRotaActivity(
        user,
        userRole,
        'create',
        { 
          id: shiftWithId.id,
          location: newShift.location, 
          date: newShift.date,
          time: `${newShift.startTime} - ${newShift.endTime}`,
          assignedStaff: newShift.assignedStaff
        },
        []
      );
    }

    toast.success('New shift added successfully');
  };

  const handleCopyShift = (shift: RotaEntry) => {
    const newShift = {
      ...shift,
      id: `rota_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      status: 'vacant' as const,
      assignedStaff: undefined,
      rate: undefined,
      role: undefined
    };
    
    setRotaData(prev => [...prev, newShift]);
    toast.success('Shift copied successfully (assigned as vacant)');
  };

  const handleDeleteShift = (shiftId: string) => {
    const deletedShift = rotaData.find(rota => rota.id === shiftId);
    setRotaData(prev => prev.filter(rota => rota.id !== shiftId));
    
    // Log activity
    if (user && deletedShift) {
      logRotaActivity(
        user,
        userRole,
        'delete',
        { 
          id: shiftId,
          location: deletedShift.location, 
          date: deletedShift.date,
          time: `${deletedShift.startTime} - ${deletedShift.endTime}`,
          assignedStaff: deletedShift.assignedStaff
        },
        []
      );
    }

    toast.success('Shift deleted successfully');
  };

  const handleBulkAssign = () => {
    // This would open a bulk assignment modal
    toast.info('Bulk assignment feature - would open assignment modal');
  };

  const handleBulkDelete = () => {
    if (selectedScheduleIds.length === 0) return;
    
    const deletedCount = selectedScheduleIds.length;
    setRotaData(prev => prev.filter(rota => !selectedScheduleIds.includes(rota.id)));
    setSelectedScheduleIds([]);
    
    // Log activity
    if (user) {
      logRotaActivity(
        user,
        userRole,
        'delete',
        { 
          id: 'bulk_delete',
          location: 'Multiple Locations', 
          date: new Date().toISOString().split('T')[0]
        },
        [{ field: 'shifts', oldValue: `${deletedCount} shifts`, newValue: '0 shifts' }]
      );
    }

    toast.success(`${deletedCount} shifts deleted successfully`);
  };

  // Render weekly view
  const renderWeekView = () => {
    const weekStart = getWeekStart(selectedWeek);
    const weekEnd = getWeekEnd(selectedWeek);
    const days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date(weekStart);
      date.setDate(weekStart.getDate() + i);
      return date;
    });

    return (
      <div className="flex flex-col h-full">
        {/* Compact Header */}
        <div className="flex items-center justify-between mb-3 flex-shrink-0">
          <div>
            <h2 className="text-lg font-semibold">Weekly Schedule</h2>
            <p className="text-xs text-gray-600">
              Week of {weekStart.toLocaleDateString('en-GB', { day: 'numeric', month: 'numeric', year: 'numeric' })} - {weekEnd.toLocaleDateString('en-GB', { day: 'numeric', month: 'numeric', year: 'numeric' })}
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" onClick={() => navigateWeek('prev')}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={() => setSelectedWeek(new Date())}>
              Today
            </Button>
            <Button variant="outline" size="sm" onClick={() => navigateWeek('next')}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Full Height Calendar Grid */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden flex-1 flex flex-col">
          {/* Day Headers */}
          <div className="grid grid-cols-7 border-b border-gray-200 flex-shrink-0">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
              <div key={day} className="p-3 text-center text-sm font-medium text-gray-700 bg-gray-50 border-r border-gray-200 last:border-r-0">
                {day}
              </div>
            ))}
          </div>

          {/* Day Cells - Full Height */}
          <div className="grid grid-cols-7 flex-1">
            {days.map((date, index) => {
              const dayShifts = viewData.filter(rota => 
                new Date(rota.date).toDateString() === date.toDateString()
              );
              const isToday = date.toDateString() === new Date().toDateString();

              return (
                <div 
                  key={date.toISOString()} 
                  className={`flex flex-col p-2 border-r border-gray-200 last:border-r-0 ${
                    isToday ? 'bg-blue-50' : 'bg-white'
                  }`}
                >
                  {/* Date Number */}
                  <div className="flex items-center justify-between mb-2 flex-shrink-0">
                    <span className={`text-sm font-medium ${
                      isToday ? 'text-blue-700' : 'text-gray-700'
                    }`}>
                      {date.getDate()}
                    </span>
                    {userRole === 'super_admin' && (
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-5 w-5 p-0"
                        onClick={() => {
                          setSelectedDateForAdd(date);
                          setShowAddShiftModal(true);
                        }}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    )}
                  </div>
                  
                  {/* Shifts - Scrollable */}
                  <div className="space-y-1 flex-1 overflow-y-auto">
                    {dayShifts.map(rota => (
                      <div
                        key={rota.id}
                        className={`p-1.5 rounded text-xs border cursor-pointer transition-all hover:shadow-sm ${getShiftColor(rota)} ${
                          selectedScheduleIds.includes(rota.id) ? 'ring-1 ring-blue-500' : ''
                        }`}
                        onClick={() => {
                          if (isMultiSelectMode && userRole === 'super_admin') {
                            if (selectedScheduleIds.includes(rota.id)) {
                              setSelectedScheduleIds(prev => prev.filter(id => id !== rota.id));
                            } else {
                              setSelectedScheduleIds(prev => [...prev, rota.id]);
                            }
                          } else if (canManageShifts) {
                            setEditingShift(rota);
                            setShowEditModal(true);
                          }
                        }}
                      >
                        {isMultiSelectMode && userRole === 'super_admin' && (
                          <div className="flex items-center mb-1">
                            <Checkbox
                              checked={selectedScheduleIds.includes(rota.id)}
                              readOnly
                              className="h-3 w-3"
                            />
                          </div>
                        )}
                        
                        <div className="font-medium truncate text-xs">
                          {rota.status === 'vacant' ? 'VACANT' : rota.assignedStaff}
                        </div>
                        
                        {rota.status === 'vacant' ? (
                          <>
                            <div className="text-red-600 font-medium text-xs truncate">
                              {rota.location}
                            </div>
                            <div className="text-red-600 text-xs truncate">
                              Team: {rota.team}
                            </div>
                            <div className="text-red-600 text-xs">
                              {rota.startTime} - {rota.endTime}
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="truncate text-xs">{rota.location}</div>
                            <div className="text-xs mt-1">
                              {rota.startTime} - {rota.endTime}
                            </div>
                            {rota.role && (() => {
                              const config = getSessionTypeConfig(rota.role);
                              if (config) {
                                return (
                                  <div className="flex items-center gap-1 text-xs opacity-90">
                                    <div className={`w-0.5 h-3 rounded ${config.bgColor}`}></div>
                                    <span className={config.textColor}>{rota.role}</span>
                                  </div>
                                );
                              }
                              return (
                                <div className="text-xs opacity-75">
                                  {rota.role}
                                </div>
                              );
                            })()}
                            {canViewRates && rota.rate && (
                              <div className="text-green-700 font-medium text-xs">
                                £{rota.rate}/hr
                              </div>
                            )}
                          </>
                        )}
                        
                        {rota.sessionType !== 'full-day' && (
                          <div className="text-xs opacity-75">
                            {rota.sessionType}
                          </div>
                        )}
                        
                        {rota.breakStart && rota.breakEnd && (
                          <div className="text-xs opacity-60">
                            Break: {rota.breakStart}-{rota.breakEnd}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  // Render monthly view
  const renderMonthView = () => {
    const monthStart = getMonthStart(selectedMonth);
    const monthEnd = getMonthEnd(selectedMonth);
    
    // Get first day of the month grid (start from Monday of the week containing the first day)
    const firstDayOfGrid = getWeekStart(monthStart);
    
    // Create a 6x7 grid to cover all possible month layouts
    const totalDays = 42;
    const days = Array.from({ length: totalDays }, (_, i) => {
      const date = new Date(firstDayOfGrid);
      date.setDate(firstDayOfGrid.getDate() + i);
      return date;
    });

    // Group shifts by date
    const shiftsByDate = viewData.reduce((acc, rota) => {
      const date = rota.date;
      if (!acc[date]) acc[date] = [];
      acc[date].push(rota);
      return acc;
    }, {} as Record<string, RotaEntry[]>);

    return (
      <div className="flex flex-col h-full">
        {/* Compact Header */}
        <div className="flex items-center justify-between mb-3 flex-shrink-0">
          <div>
            <h2 className="text-lg font-semibold">Monthly Schedule</h2>
            <p className="text-xs text-gray-600">
              {selectedMonth.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })} - Enhanced view with complete shift information
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" onClick={() => navigateMonth('prev')}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={() => setSelectedMonth(new Date())}>
              Today
            </Button>
            <Button variant="outline" size="sm" onClick={() => navigateMonth('next')}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Full Height Calendar Grid */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden flex-1 flex flex-col">
          {/* Day Headers */}
          <div className="grid grid-cols-7 border-b border-gray-200 flex-shrink-0">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
              <div key={day} className="p-2 text-center text-sm font-medium text-gray-700 bg-gray-50 border-r border-gray-200 last:border-r-0">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Body - 6 Rows */}
          <div className="grid grid-cols-7 grid-rows-6 flex-1">
            {days.map((date, index) => {
              const dayShifts = shiftsByDate[date.toISOString().split('T')[0]] || [];
              const isCurrentMonth = date.getMonth() === selectedMonth.getMonth();
              const isToday = date.toDateString() === new Date().toDateString();
              const isWeekend = date.getDay() === 0 || date.getDay() === 6;

              return (
                <div 
                  key={date.toISOString()}
                  className={`flex flex-col p-1.5 border-r border-b border-gray-200 last:border-r-0 ${
                    !isCurrentMonth ? 'bg-gray-50 text-gray-400' : 
                    isToday ? 'bg-blue-50' : 
                    isWeekend ? 'bg-gray-25' : 'bg-white'
                  }`}
                >
                  {/* Date Number */}
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-sm font-medium ${
                      !isCurrentMonth ? 'text-gray-400' :
                      isToday ? 'text-blue-700' : 'text-gray-700'
                    }`}>
                      {date.getDate()}
                    </span>
                    {userRole === 'super_admin' && isCurrentMonth && (
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-5 w-5 p-0 opacity-50 hover:opacity-100"
                        onClick={() => {
                          setSelectedDateForAdd(date);
                          setShowAddShiftModal(true);
                        }}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    )}
                  </div>
                  
                  {/* Shifts */}
                  <div className="space-y-1 max-h-[100px] overflow-y-auto">
                    {dayShifts.map(rota => (
                      <div
                        key={rota.id}
                        className={`p-1 rounded text-xs border cursor-pointer transition-all hover:shadow-sm ${getShiftColor(rota)} ${
                          selectedScheduleIds.includes(rota.id) ? 'ring-1 ring-blue-500' : ''
                        }`}
                        onClick={() => {
                          if (isMultiSelectMode && userRole === 'super_admin') {
                            if (selectedScheduleIds.includes(rota.id)) {
                              setSelectedScheduleIds(prev => prev.filter(id => id !== rota.id));
                            } else {
                              setSelectedScheduleIds(prev => [...prev, rota.id]);
                            }
                          } else if (canManageShifts) {
                            setEditingShift(rota);
                            setShowEditModal(true);
                          }
                        }}
                      >
                        {rota.status === 'vacant' ? (
                          <>
                            <div className="font-medium text-red-700">VACANT</div>
                            <div className="truncate text-xs leading-tight text-red-600">
                              {rota.location}
                            </div>
                            <div className="truncate text-xs leading-tight text-red-600">
                              Team: {rota.team}
                            </div>
                            <div className="text-xs leading-tight text-red-600">
                              {rota.startTime} - {rota.endTime}
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="font-medium truncate text-xs leading-tight">
                              {rota.assignedStaff}
                            </div>
                            <div className="truncate opacity-75 text-xs leading-tight">
                              {rota.location}
                            </div>
                            <div className="text-xs leading-tight opacity-75">
                              {rota.startTime} - {rota.endTime}
                            </div>
                            {canViewRates && rota.rate && (
                              <div className="text-xs font-medium text-green-700 leading-tight">
                                £{rota.rate}/hr
                              </div>
                            )}
                          </>
                        )}
                        
                        {rota.role && (() => {
                          const config = getSessionTypeConfig(rota.role);
                          if (config) {
                            return (
                              <div className="flex items-center gap-1 text-xs opacity-90 leading-tight">
                                <div className={`w-0.5 h-3 rounded ${config.bgColor}`}></div>
                                <span className={config.textColor}>{rota.role}</span>
                              </div>
                            );
                          }
                          return (
                            <div className="text-xs opacity-75 leading-tight">
                              {rota.role}
                            </div>
                          );
                        })()}
                        
                        {rota.sessionType && rota.sessionType !== 'full-day' && (
                          <div className="text-xs opacity-75 leading-tight">
                            {rota.sessionType}
                          </div>
                        )}
                        
                        {rota.breakStart && rota.breakEnd && (
                          <div className="text-xs opacity-60 leading-tight">
                            Break: {rota.breakStart}-{rota.breakEnd}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  // Render comprehensive list view
  const renderListView = () => {
    return (
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden flex-1 flex flex-col">
        <div className="overflow-x-auto flex-1">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                {isMultiSelectMode && userRole === 'super_admin' && (
                  <th className="w-12 px-4 py-3 text-left">
                    <Checkbox
                      checked={selectedScheduleIds.length === viewData.length && viewData.length > 0}
                      indeterminate={selectedScheduleIds.length > 0 && selectedScheduleIds.length < viewData.length}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          setSelectedScheduleIds(viewData.map(rota => rota.id));
                        } else {
                          setSelectedScheduleIds([]);
                        }
                      }}
                    />
                  </th>
                )}
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-900">Date</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-900">Time</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-900">Location</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-900">Team</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-900">Staff</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-900">Session Type</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-900">Status</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-900">Duration</th>
                {canViewRates && (
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-900">Rate</th>
                )}
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-900">Break</th>
                {canManageShifts && (
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-900">Actions</th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {viewData.map((rota, index) => {
                const isSelected = selectedScheduleIds.includes(rota.id);
                const locationType = locationData.find(loc => loc['Location Name'] === rota.location)?.Type;
                
                return (
                  <tr 
                    key={rota.id} 
                    className={`hover:bg-gray-50 ${isSelected ? 'bg-blue-50' : ''} ${
                      rota.status === 'vacant' ? 'border-l-4 border-red-400' : 
                      rota.status === 'pending' ? 'border-l-4 border-yellow-400' : 
                      'border-l-4 border-green-400'
                    }`}
                  >
                    {isMultiSelectMode && userRole === 'super_admin' && (
                      <td className="px-4 py-3">
                        <Checkbox
                          checked={isSelected}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setSelectedScheduleIds(prev => [...prev, rota.id]);
                            } else {
                              setSelectedScheduleIds(prev => prev.filter(id => id !== rota.id));
                            }
                          }}
                        />
                      </td>
                    )}
                    <td className="px-4 py-3 text-sm">
                      <div className="font-medium">
                        {new Date(rota.date).toLocaleDateString('en-GB', { 
                          weekday: 'short', 
                          day: 'numeric', 
                          month: 'short' 
                        })}
                      </div>
                      <div className="text-xs text-gray-500">
                        {new Date(rota.date).toLocaleDateString('en-GB')}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <div className="font-medium">
                        {rota.startTime} - {rota.endTime}
                      </div>
                      <div className="text-xs text-gray-500">
                        {(() => {
                          const start = new Date(`2000-01-01T${rota.startTime}`);
                          const end = new Date(`2000-01-01T${rota.endTime}`);
                          let duration = (end.getTime() - start.getTime()) / (1000 * 60 * 60);
                          if (duration < 0) duration += 24; // Handle overnight shifts
                          return `${duration}h duration`;
                        })()}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <div className="font-medium">{rota.location}</div>
                      <div className="text-xs text-gray-500">{locationType}</div>
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <div className="font-medium">{rota.team}</div>
                    </td>
                    <td className="px-4 py-3 text-sm">
                      {rota.status === 'vacant' ? (
                        <div className="text-red-600 font-medium">VACANT</div>
                      ) : (
                        <div className="font-medium">{rota.assignedStaff}</div>
                      )}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      {(() => {
                        const config = getSessionTypeConfig(rota.role || rota.sessionType);
                        if (config) {
                          return (
                            <div className="flex items-center gap-2">
                              <div className={`w-1 h-8 rounded ${config.bgColor}`}></div>
                              <Badge variant="secondary" className={`${config.textColor} text-xs`}>
                                {rota.role || rota.sessionType}
                              </Badge>
                            </div>
                          );
                        }
                        return rota.role ? (
                          <Badge variant="secondary" className="text-xs">
                            {rota.role}
                          </Badge>
                        ) : (
                          <div className="text-xs text-gray-600">{rota.sessionType}</div>
                        );
                      })()}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <Badge 
                        variant={
                          rota.status === 'vacant' ? 'destructive' : 
                          rota.status === 'pending' ? 'secondary' : 
                          'default'
                        }
                      >
                        {rota.status.toUpperCase()}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <div className="text-xs text-gray-600">
                        {(() => {
                          const start = new Date(`2000-01-01T${rota.startTime}`);
                          const end = new Date(`2000-01-01T${rota.endTime}`);
                          let duration = (end.getTime() - start.getTime()) / (1000 * 60 * 60);
                          if (duration < 0) duration += 24;
                          return `${duration}h`;
                        })()}
                      </div>
                    </td>
                    {canViewRates && (
                      <td className="px-4 py-3 text-sm">
                        {rota.rate && (
                          <div className="text-green-700 font-medium">
                            £{rota.rate}/hr
                          </div>
                        )}
                      </td>
                    )}
                    <td className="px-4 py-3 text-sm">
                      {rota.breakStart && rota.breakEnd && (
                        <div className="text-xs text-gray-600">
                          {rota.breakStart} - {rota.breakEnd}
                        </div>
                      )}
                    </td>
                    {canManageShifts && (
                      <td className="px-4 py-3 text-sm">
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setEditingShift(rota);
                              setShowEditModal(true);
                            }}
                          >
                            <Edit className="h-3 w-3" />
                          </Button>
                          {userRole === 'super_admin' && (
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  <MoreHorizontal className="h-3 w-3" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent>
                                <DropdownMenuItem onClick={() => handleCopyShift(rota)}>
                                  <Copy className="h-4 w-4 mr-2" />
                                  Copy Shift
                                </DropdownMenuItem>
                                <DropdownMenuItem 
                                  onClick={() => handleDeleteShift(rota.id)}
                                  className="text-red-600"
                                >
                                  <Trash2 className="h-4 w-4 mr-2" />
                                  Delete Shift
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          )}
                        </div>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        
        {viewData.length === 0 && (
          <div className="p-8 text-center text-gray-500">
            <Calendar className="h-12 w-12 mx-auto mb-4 text-gray-300" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No shifts found</h3>
            <p className="text-gray-500">
              {searchTerm || selectedLocations.length > 0
                ? 'Try adjusting your filters to see more results.'
                : 'No shifts are scheduled for the current criteria.'}
            </p>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="flex-shrink-0 p-4 border-b border-gray-200 bg-white">
        {/* Admin Access Notice */}
        {userRole === 'admin' && (
          <div className="mb-3 p-2 bg-green-50 border border-green-200 rounded-md flex items-center">
            <div className="flex-shrink-0">
              <svg className="h-4 w-4 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-xs text-green-700">
                Admin access: You can view all shifts including VACANT sessions, edit times, and manage staff assignments with complete visibility.
              </p>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between mb-3">
          <div>
            <h1 className="text-xl font-semibold text-gray-900">Schedule View - Complete Visibility</h1>
            <p className="text-sm text-gray-600">
              View and manage all rota schedules across all locations with comprehensive details
            </p>
          </div>
          
          {userRole === 'super_admin' && (
            <>
              <Button 
                onClick={() => setShowAddShiftModal(true)}
                className="flex items-center space-x-2"
                size="sm"
              >
                <CalendarPlus className="h-4 w-4" />
                <span>Add Shift</span>
              </Button>
              <Button
                onClick={() => {
                  const shifts = getGeneratedShifts();
                  setGeneratedShifts(shifts);
                  setShowImportDialog(true);
                }}
                variant="outline"
                className="flex items-center space-x-2"
                size="sm"
              >
                <Download className="h-4 w-4" />
                <span>Import Generated Shifts</span>
              </Button>
            </>
          )}
          {(userRole === 'super_admin' || userRole === 'admin') && rotaData.length > 0 && (
            <Button
              onClick={() => {
                if (window.confirm('Are you sure you want to clear ALL imported shifts? Generated shifts will not be affected. This action cannot be undone.')) {
                  const clearedCount = rotaData.length;
                  
                  // Clear all shifts from state
                  setRotaData([]);
                  
                  // Clear from sessionStorage to prevent reappearing
                  sessionStorage.removeItem('rotaScheduleData_v6_enhanced');
                  // Mark as cleared so it doesn't regenerate default data
                  sessionStorage.setItem('rotaScheduleCleared', 'true');
                  
                  toast.success(`All ${clearedCount} imported shifts cleared successfully`);
                  
                  // Log activity with details
                  if (user) {
                    logRotaActivity(
                      user,
                      userRole,
                      'deleted',
                      { 
                        id: 'all_shifts_cleared',
                        location: 'All Locations', 
                        date: new Date().toISOString().split('T')[0]
                      },
                      [{ 
                        field: 'imported_shifts', 
                        oldValue: `${clearedCount} imported shifts`, 
                        newValue: 'No imported shifts' 
                      }]
                    );
                  }
                }
              }}
              variant="destructive"
              className="flex items-center space-x-2"
              size="sm"
            >
              <Trash2 className="h-4 w-4" />
              <span>Clear All Shifts</span>
            </Button>
          )}
        </div>

        {/* Enhanced Filters and Actions */}
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <div className="flex items-center space-x-2">
            <Search className="h-4 w-4 text-gray-500" />
            <Input
              placeholder="Search locations, staff, team, roles, status..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-60"
              size="sm"
            />
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Locations ({selectedLocations.length > 0 ? selectedLocations.length : 'All'})
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-80 max-h-96 overflow-y-auto">
              <div className="p-3 border-b">
                <h4 className="text-sm font-medium text-gray-900">Filter by Locations</h4>
                <p className="text-xs text-gray-500 mt-1">Select one or more locations to filter</p>
              </div>
              <div className="p-2">
                <DropdownMenuCheckboxItem
                  checked={selectedLocations.length === 0}
                  onCheckedChange={() => setSelectedLocations([])}
                  className="font-medium"
                >
                  Show All Locations
                </DropdownMenuCheckboxItem>
                <DropdownMenuSeparator />
                {uniqueLocations.map((location, index) => {
                  const locationInfo = locationData.find(loc => loc['Location Name'] === location);
                  return (
                    <DropdownMenuCheckboxItem
                      key={`filter-location-${location}-${index}`}
                      checked={selectedLocations.includes(location)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          setSelectedLocations(prev => [...prev, location]);
                        } else {
                          setSelectedLocations(prev => prev.filter(l => l !== location));
                        }
                      }}
                    >
                      <div className="flex flex-col items-start">
                        <span className="font-medium">{location}</span>
                        {locationInfo && (
                          <span className="text-xs text-gray-500">{locationInfo.Type} • Team: {locationInfo['Team Name']}</span>
                        )}
                      </div>
                    </DropdownMenuCheckboxItem>
                  );
                })}
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4 mr-2" />
                View Options
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={refreshAllRates}>
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh All Rates
              </DropdownMenuItem>
              {userRole === 'super_admin' && (
                <>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => setIsMultiSelectMode(!isMultiSelectMode)}>
                    {isMultiSelectMode ? (
                      <>
                        <X className="h-4 w-4 mr-2" />
                        Exit Multi-Select
                      </>
                    ) : (
                      <>
                        <CheckSquare className="h-4 w-4 mr-2" />
                        Multi-Select Mode
                      </>
                    )}
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>

          <Button 
            variant="outline" 
            size="sm"
            onClick={() => {
              // Export to CSV
              const headers = ['Date', 'Day', 'Location', 'Team', 'Staff', 'Session Type', 'Status', 'Start Time', 'End Time', 'Break Start', 'Break End', 'Duration (hrs)', 'Rate (£/hr)'];
              const csvData = [
                headers.join(','),
                ...viewData.map(rota => {
                  const start = new Date(`2000-01-01T${rota.startTime}`);
                  const end = new Date(`2000-01-01T${rota.endTime}`);
                  let duration = (end.getTime() - start.getTime()) / (1000 * 60 * 60);
                  if (duration < 0) duration += 24;
                  
                  return [
                    new Date(rota.date).toLocaleDateString('en-GB'),
                    new Date(rota.date).toLocaleDateString('en-GB', { weekday: 'long' }),
                    `"${rota.location}"`,
                    `"${rota.team}"`,
                    rota.assignedStaff ? `"${rota.assignedStaff}"` : 'VACANT',
                    rota.role || rota.sessionType,
                    rota.status.toUpperCase(),
                    rota.startTime,
                    rota.endTime,
                    rota.breakStart || '',
                    rota.breakEnd || '',
                    duration.toFixed(2),
                    rota.rate || ''
                  ].join(',');
                })
              ].join('\n');

              // Create and download file
              const blob = new Blob([csvData], { type: 'text/csv' });
              const url = window.URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = `rota-schedule-${new Date().toISOString().split('T')[0]}.csv`;
              document.body.appendChild(a);
              a.click();
              document.body.removeChild(a);
              window.URL.revokeObjectURL(url);
              
              toast.success(`Exported ${viewData.length} shifts to CSV`);
            }}
          >
            <Download className="h-4 w-4 mr-2" />
            Export Complete Schedule
          </Button>

          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-100 border border-red-200 rounded"></div>
              <span>Vacant ({viewData.filter(r => r.status === 'vacant').length})</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-100 border border-green-200 rounded"></div>
              <span>Filled ({viewData.filter(r => r.status === 'filled').length})</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-yellow-100 border border-yellow-200 rounded"></div>
              <span>Pending ({viewData.filter(r => r.status === 'pending').length})</span>
            </div>
            <span>Total: {viewData.length} shifts</span>
          </div>
        </div>

        {/* Multi-Select Actions */}
        {userRole === 'super_admin' && selectedScheduleIds.length > 0 && (
          <div className="flex items-center space-x-2 p-2 bg-blue-50 rounded-lg border border-blue-200 mb-3">
            <span className="text-sm text-blue-700">
              {selectedScheduleIds.length} shifts selected
            </span>
            <Button size="sm" variant="outline" onClick={handleBulkAssign}>
              <UserPlus className="h-4 w-4 mr-2" />
              Bulk Assign
            </Button>
            <Button size="sm" variant="outline" onClick={handleBulkDelete}>
              <Trash2 className="h-4 w-4 mr-2" />
              Delete Selected
            </Button>
            <Button size="sm" variant="ghost" onClick={() => {
              setSelectedScheduleIds([]);
              setIsMultiSelectMode(false);
            }}>
              <X className="h-4 w-4 mr-2" />
              Clear
            </Button>
          </div>
        )}

        {/* Compact Schedule Summary Statistics */}
        <div className="grid grid-cols-4 gap-3 mb-3">
          <Card className="border-0 shadow-sm">
            <CardContent className="p-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-gray-600">Vacant</p>
                  <p className="text-lg font-bold text-red-600">
                    {viewData.filter(r => r.status === 'vacant').length}
                  </p>
                </div>
                <div className="w-2 h-2 bg-red-100 border border-red-200 rounded"></div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-0 shadow-sm">
            <CardContent className="p-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-gray-600">Filled</p>
                  <p className="text-lg font-bold text-green-600">
                    {viewData.filter(r => r.status === 'filled').length}
                  </p>
                </div>
                <div className="w-2 h-2 bg-green-100 border border-green-200 rounded"></div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-0 shadow-sm">
            <CardContent className="p-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-gray-600">Pending</p>
                  <p className="text-lg font-bold text-yellow-600">
                    {viewData.filter(r => r.status === 'pending').length}
                  </p>
                </div>
                <div className="w-2 h-2 bg-yellow-100 border border-yellow-200 rounded"></div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-0 shadow-sm">
            <CardContent className="p-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-gray-600">Total</p>
                  <p className="text-lg font-bold text-gray-900">
                    {viewData.length}
                  </p>
                </div>
                <Calendar className="h-3 w-3 text-gray-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs value={viewMode} onValueChange={(value: any) => setViewMode(value)} className="flex flex-col flex-1">
          <TabsList className="mb-3 bg-gray-100">
            <TabsTrigger value="week" className="flex items-center space-x-2 data-[state=active]:bg-white">
              <Calendar className="h-4 w-4" />
              <span>Weekly View</span>
            </TabsTrigger>
            <TabsTrigger value="month" className="flex items-center space-x-2 data-[state=active]:bg-white">
              <Calendar className="h-4 w-4" />
              <span>Monthly View</span>
            </TabsTrigger>
            <TabsTrigger value="list" className="flex items-center space-x-2 data-[state=active]:bg-white">
              <List className="h-4 w-4" />
              <span>Complete List View</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="week" className="flex-1 flex flex-col">
            {renderWeekView()}
          </TabsContent>

          <TabsContent value="month" className="flex-1 flex flex-col">
            {renderMonthView()}
          </TabsContent>

          <TabsContent value="list" className="flex-1 flex flex-col">
            {renderListView()}
          </TabsContent>
        </Tabs>
      </div>

      {/* Modals */}
      <ShiftEditModal
        isOpen={showEditModal}
        onClose={() => {
          setShowEditModal(false);
          setEditingShift(null);
        }}
        shift={editingShift}
        onUpdate={handleUpdateShift}
        canViewRates={canViewRates}
      />

      <AddShiftModal
        isOpen={showAddShiftModal}
        onClose={() => {
          setShowAddShiftModal(false);
          setSelectedDateForAdd(null);
        }}
        onAdd={handleAddShift}
        selectedDate={selectedDateForAdd}
      />

      {/* Import Generated Shifts Dialog */}
      <Dialog open={showImportDialog} onOpenChange={setShowImportDialog}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Import Generated Shifts</DialogTitle>
            <DialogDescription>
              Select shifts to import into the schedule. These shifts were generated from templates.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {generatedShifts.length === 0 ? (
              <div className="text-center py-12">
                <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900">No Generated Shifts Found</h3>
                <p className="text-gray-600 mt-2">
                  Go to Rota Templates and use the "Generate Shifts" button to create shifts from a template.
                </p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <div>
                    <h4 className="text-sm font-medium text-blue-900">
                      {generatedShifts.length} shifts available
                    </h4>
                    <p className="text-xs text-blue-700">
                      {new Set(generatedShifts.map(s => s.location)).size} locations • {' '}
                      {new Set(generatedShifts.map(s => s.date)).size} dates
                    </p>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      if (window.confirm('Clear all generated shifts? This will not affect imported shifts.')) {
                        clearAllGeneratedShifts();
                        setGeneratedShifts([]);
                        toast.success('Generated shifts cleared');
                      }
                    }}
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Clear All Generated
                  </Button>
                </div>

                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {generatedShifts.map((shift) => {
                    const templates = getWeeklyTemplates();
                    const template = templates.find(t => t.id === shift.templateId);
                    
                    return (
                      <div
                        key={shift.id}
                        className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50"
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            {(() => {
                              const config = getSessionTypeConfig(shift.sessionType);
                              if (config) {
                                return (
                                  <div className="flex items-center gap-1">
                                    <div className={`w-1 h-6 rounded ${config.bgColor}`}></div>
                                    <Badge variant="secondary" className={`${config.textColor} text-xs`}>
                                      {shift.sessionType}
                                    </Badge>
                                  </div>
                                );
                              }
                              return (
                                <Badge variant="secondary" className="text-xs">
                                  {shift.sessionType}
                                </Badge>
                              );
                            })()}
                            <span className="text-sm font-medium">{shift.location}</span>
                          </div>
                          <div className="flex items-center gap-4 text-xs text-gray-600">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {new Date(shift.date).toLocaleDateString('en-GB')}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {shift.startTime} - {shift.endTime}
                            </span>
                            <span className="flex items-center gap-1">
                              <Users className="h-3 w-3" />
                              {shift.assignedEmployeeIds.length > 0 
                                ? shift.assignedEmployeeIds.map(id => getEmployeeNameFromId(id)).join(', ')
                                : 'Vacant'}
                            </span>
                          </div>
                          {template && (
                            <div className="text-xs text-gray-500 mt-1">
                              From template: {template.name}
                            </div>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              deleteGeneratedShift(shift.id);
                              setGeneratedShifts(prev => prev.filter(s => s.id !== shift.id));
                              toast.success('Shift removed from generated list');
                            }}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => {
                              // Convert generated shift to rota entry
                              const employeeName = shift.assignedEmployeeIds.length > 0 
                                ? getEmployeeNameFromId(shift.assignedEmployeeIds[0])
                                : undefined;
                              
                              const newShift: RotaEntry = {
                                id: `rota_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
                                date: shift.date,
                                startTime: shift.startTime,
                                endTime: shift.endTime,
                                location: shift.location,
                                team: locationData.find(loc => loc['Location Name'] === shift.location)?.['Team Name'] || '',
                                assignedStaff: employeeName,
                                status: shift.status,
                                sessionType: shift.sessionType === 'GP' || shift.sessionType === 'GP1D' ? 'full-day' : 
                                            shift.sessionType === 'On-Call' ? 'on-call' : 'full-day',
                                role: shift.sessionType, // Store session type as role
                                rate: employeeName ? getRateForEmployee(employeeName, shift.location) : undefined
                              };
                              
                              setRotaData(prev => [...prev, newShift]);
                              deleteGeneratedShift(shift.id);
                              setGeneratedShifts(prev => prev.filter(s => s.id !== shift.id));
                              toast.success('Shift imported successfully');
                            }}
                          >
                            <Download className="h-3 w-3 mr-2" />
                            Import
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between pt-4 border-t">
                  <p className="text-sm text-gray-600">
                    Import shifts individually or clear all generated shifts
                  </p>
                  <Button
                    onClick={() => {
                      if (generatedShifts.length === 0) {
                        toast.error('No shifts to import');
                        return;
                      }
                      
                      const count = generatedShifts.length;
                      
                      // Import all generated shifts
                      const newShifts: RotaEntry[] = generatedShifts.map(shift => {
                        const employeeName = shift.assignedEmployeeIds.length > 0 
                          ? getEmployeeNameFromId(shift.assignedEmployeeIds[0])
                          : undefined;
                        
                        return {
                          id: `rota_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
                          date: shift.date,
                          startTime: shift.startTime,
                          endTime: shift.endTime,
                          location: shift.location,
                          team: locationData.find(loc => loc['Location Name'] === shift.location)?.['Team Name'] || '',
                          assignedStaff: employeeName,
                          status: shift.status,
                          sessionType: shift.sessionType === 'GP' || shift.sessionType === 'GP1D' ? 'full-day' : 
                                      shift.sessionType === 'On-Call' ? 'on-call' : 'full-day',
                          role: shift.sessionType, // Store session type as role
                          rate: employeeName ? getRateForEmployee(employeeName, shift.location) : undefined
                        };
                      });
                      
                      setRotaData(prev => [...prev, ...newShifts]);
                      clearAllGeneratedShifts();
                      setGeneratedShifts([]);
                      setShowImportDialog(false);
                      
                      toast.success(`Imported ${count} shifts successfully`);
                      
                      if (user) {
                        // Get unique locations from imported shifts
                        const importedLocations = [...new Set(newShifts.map(s => s.location))];
                        const locationSummary = importedLocations.length === 1 
                          ? importedLocations[0] 
                          : `${importedLocations.length} Locations`;
                        
                        logRotaActivity(
                          user,
                          userRole,
                          'create',
                          { 
                            id: 'import_batch',
                            location: locationSummary, 
                            date: selectedWeek.toISOString().split('T')[0]
                          },
                          [{ field: 'shifts', oldValue: '0 shifts', newValue: `${count} shifts imported` }]
                        );
                      }
                    }}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Import All {generatedShifts.length} Shifts
                  </Button>
                </div>
              </>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowImportDialog(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}