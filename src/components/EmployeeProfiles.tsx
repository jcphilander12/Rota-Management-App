import React, { useState } from 'react';
import { useAuth } from './AuthProvider';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Checkbox } from './ui/checkbox';
import { toast } from './ui/sonner';

// Icons as inline SVG components to avoid external import issues
const Search = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="11" cy="11" r="8"></circle>
    <path d="m21 21-4.35-4.35"></path>
  </svg>
);

const User = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);

const Mail = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
    <polyline points="22,6 12,13 2,6"></polyline>
  </svg>
);

const Phone = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
  </svg>
);

const MapPin = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3"></circle>
  </svg>
);

const Calendar = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
  </svg>
);

const Users = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
    <circle cx="9" cy="7" r="4"></circle>
    <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
  </svg>
);

const Edit = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
  </svg>
);

const Eye = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
    <circle cx="12" cy="12" r="3"></circle>
  </svg>
);

const DollarSign = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <line x1="12" y1="1" x2="12" y2="23"></line>
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
  </svg>
);

const Building2 = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"></path>
    <path d="M6 12H4a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"></path>
    <path d="M18 9h2a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-2"></path>
    <path d="M10 6h4"></path>
    <path d="M10 10h4"></path>
    <path d="M10 14h4"></path>
    <path d="M10 18h4"></path>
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

const UserPlus = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
    <circle cx="9" cy="7" r="4"></circle>
    <line x1="19" y1="8" x2="19" y2="14"></line>
    <line x1="22" y1="11" x2="16" y2="11"></line>
  </svg>
);

const ArrowLeft = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <line x1="19" y1="12" x2="5" y2="12"></line>
    <polyline points="12,19 5,12 12,5"></polyline>
  </svg>
);

const Save = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
    <polyline points="17,21 17,13 7,13 7,21"></polyline>
    <polyline points="7,3 7,8 15,8"></polyline>
  </svg>
);

const ClockIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="12,6 12,12 16,14"></polyline>
  </svg>
);

import { locationData, allEmployees } from '../data/locationData';
import { logEmployeeActivity, logRateActivity } from '../utils/activityTracker';
import { getGeneratedShifts } from '../utils/shiftGenerator';
import { getEmployeeNameFromId } from '../utils/dataHelpers';
import { SESSION_TYPES, getSessionTypeBadgeColor, type SessionType } from '../utils/constants';

/**
 * Employee Profiles Component
 * 
 * Key Features:
 * - Displays employee information with role-based permissions
 * - Shows assigned session types (GP, IDTS, Remote NR, On-Call, Onsite NR) as "Teams"
 * - Upcoming Shifts tab displays real shifts from Schedule view (using getGeneratedShifts)
 * - Shifts are filtered by employee ID and date range (today + 7 days)
 * - Color-coded session type badges match the Schedule view
 * - Quick preview card shows next 3 shifts with "View All" option
 */

interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'GP' | 'ANP' | 'Admin' | 'Manager';
  teams: string[];
  locations: string[];
  status: 'Active' | 'Inactive' | 'On Leave';
  joinDate: string;
  qualification: string;
  rate?: number;
  locationTeams?: { [location: string]: string[] }; // Teams per location
  locationRates?: { [location: string]: LocationRate }; // Rates per location
}

interface LocationRate {
  dayRate: number;
  sessionRate: number;
  hourlyRate: number;
  newReceptionRate: number;
  bankHolidayRate: number;
  isActive: boolean;
  lastUpdated: string;
}

interface EmployeeShift {
  id: string;
  employeeName: string;
  date: string;
  startTime: string;
  endTime: string;
  location: string;
  team: SessionType; // Use session type as team
  status: 'confirmed' | 'pending';
}

// Note: Upcoming shifts are now fetched from generated shifts in localStorage
// See getEmployeeUpcomingShifts function below

// Generate mock employee data based on real names from locationData
const generateEmployeeData = (): Employee[] => {
  const roles = ['GP', 'ANP', 'Admin', 'Manager'] as const;
  const statuses = ['Active', 'Inactive', 'On Leave'] as const;
  
  return allEmployees.map((name, index) => {
    // Find teams and locations for this employee
    const employeeTeams = locationData
      .filter(location => {
        const employees = parseEmployees(location?.Employees);
        return employees.includes(name);
      })
      .map(location => location['Team Name'])
      .filter(teamName => teamName); // Remove undefined values
    
    const employeeLocations = locationData
      .filter(location => {
        const employees = parseEmployees(location?.Employees);
        return employees.includes(name);
      })
      .map(location => location['Location Name'])
      .filter(locationName => locationName); // Remove undefined values

    // Create location-team mapping
    const locationTeams: { [location: string]: string[] } = {};
    employeeLocations.forEach(location => {
      const teamsForLocation = getTeamsForLocation(location);
      locationTeams[location] = teamsForLocation;
    });

    // Create location rates
    const locationRates: { [location: string]: LocationRate } = {};
    employeeLocations.forEach(location => {
      const baseRate = 45 + Math.floor(Math.random() * 25);
      locationRates[location] = {
        dayRate: baseRate,
        sessionRate: Math.round(baseRate * 1.5 * 100) / 100,
        hourlyRate: Math.round(baseRate * 1.2 * 100) / 100,
        newReceptionRate: Math.round(baseRate * 1.25 * 100) / 100,
        bankHolidayRate: Math.round(baseRate * 1.5 * 100) / 100,
        isActive: true,
        lastUpdated: new Date().toISOString()
      };
    });

    return {
      id: `emp_${index + 1}`,
      name,
      email: `${name.toLowerCase().replace(/\s+/g, '.')}@drpa.com`,
      phone: `+44 ${Math.floor(Math.random() * 9000000000) + 1000000000}`,
      role: roles[Math.floor(Math.random() * roles.length)],
      teams: [...new Set(employeeTeams.filter(Boolean))],
      locations: [...new Set(employeeLocations.filter(Boolean))],
      status: statuses[Math.floor(Math.random() * statuses.length)],
      joinDate: new Date(2020 + Math.floor(Math.random() * 5), Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString().split('T')[0],
      qualification: 'MBBS, MRCGP',
      rate: ['GP', 'ANP'].includes(roles[Math.floor(Math.random() * roles.length)]) ? 45 + Math.floor(Math.random() * 25) : undefined,
      locationTeams,
      locationRates
    };
  });
};

// Helper function to parse employees data
const parseEmployees = (employeesData: any): string[] => {
  if (!employeesData) return [];
  if (typeof employeesData === 'string') {
    return employeesData.split(';').map(emp => emp.trim()).filter(emp => emp);
  }
  if (Array.isArray(employeesData)) {
    return employeesData.filter(emp => emp);
  }
  return [];
};

// Get unique locations and teams from location data
const getUniqueLocations = () => {
  return [...new Set(locationData
    .filter(item => item && item['Location Name'])
    .map(item => item['Location Name'])
  )];
};

const getUniqueTeams = () => {
  return [...new Set(locationData
    .filter(item => item && item['Team Name'])
    .map(item => item['Team Name'])
  )];
};

const getTeamsForLocation = (locationName: string) => {
  return locationData
    .filter(item => 
      item && 
      item['Location Name'] === locationName && 
      item['Team Name']
    )
    .map(item => item['Team Name']);
};

// Get available teams for selected locations
const getAvailableTeamsForLocations = (selectedLocations: string[]) => {
  const availableTeams = new Set<string>();
  selectedLocations.forEach(location => {
    const teamsForLocation = getTeamsForLocation(location);
    teamsForLocation.forEach(team => availableTeams.add(team));
  });
  return Array.from(availableTeams);
};

// Location Rate Edit Modal Component
function LocationRateEditModal({ 
  isOpen, 
  onClose, 
  employee,
  location,
  rate,
  onSave 
}: { 
  isOpen: boolean;
  onClose: () => void;
  employee: Employee;
  location: string;
  rate: LocationRate;
  onSave: (location: string, newRate: LocationRate) => void;
}) {
  const [rateForm, setRateForm] = useState({
    dayRate: rate.dayRate,
    sessionRate: rate.sessionRate,
    hourlyRate: rate.hourlyRate,
    newReceptionRate: rate.newReceptionRate,
    bankHolidayRate: rate.bankHolidayRate
  });

  React.useEffect(() => {
    if (rate) {
      setRateForm({
        dayRate: rate.dayRate,
        sessionRate: rate.sessionRate,
        hourlyRate: rate.hourlyRate,
        newReceptionRate: rate.newReceptionRate,
        bankHolidayRate: rate.bankHolidayRate
      });
    }
  }, [rate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedRate: LocationRate = {
      ...rate,
      dayRate: rateForm.dayRate,
      sessionRate: rateForm.sessionRate,
      hourlyRate: rateForm.hourlyRate,
      newReceptionRate: rateForm.newReceptionRate,
      bankHolidayRate: rateForm.bankHolidayRate,
      lastUpdated: new Date().toISOString()
    };
    onSave(location, updatedRate);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Edit Location Rate - {employee.name}</DialogTitle>
          <DialogDescription>
            Update rates for {employee.name} at {location}
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="dayRate">Day Rate (£)</Label>
              <Input
                id="dayRate"
                type="number"
                step="0.01"
                value={rateForm.dayRate}
                onChange={(e) => setRateForm({ ...rateForm, dayRate: parseFloat(e.target.value) || 0 })}
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="sessionRate">Session Rate (£)</Label>
              <Input
                id="sessionRate"
                type="number"
                step="0.01"
                value={rateForm.sessionRate}
                onChange={(e) => setRateForm({ ...rateForm, sessionRate: parseFloat(e.target.value) || 0 })}
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-2">
              <Label htmlFor="hourlyRate">Hourly Rate (£)</Label>
              <Input
                id="hourlyRate"
                type="number"
                step="0.01"
                value={rateForm.hourlyRate}
                onChange={(e) => setRateForm({ ...rateForm, hourlyRate: parseFloat(e.target.value) || 0 })}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="newReceptionRate">New Reception Rate (£)</Label>
              <Input
                id="newReceptionRate"
                type="number"
                step="0.01"
                value={rateForm.newReceptionRate}
                onChange={(e) => setRateForm({ ...rateForm, newReceptionRate: parseFloat(e.target.value) || 0 })}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="bankHolidayRate">Bank Holiday Rate (£)</Label>
              <Input
                id="bankHolidayRate"
                type="number"
                step="0.01"
                value={rateForm.bankHolidayRate}
                onChange={(e) => setRateForm({ ...rateForm, bankHolidayRate: parseFloat(e.target.value) || 0 })}
              />
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default function EmployeeProfiles() {
  const { userRole, user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState<string>('all');
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showAddEmployee, setShowAddEmployee] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [employees, setEmployees] = useState<Employee[]>(generateEmployeeData());
  const [showLocationRateModal, setShowLocationRateModal] = useState(false);
  const [editingLocationRate, setEditingLocationRate] = useState<{ location: string; rate: LocationRate } | null>(null);
  
  // Form state for editing/adding employees
  const [profileForm, setProfileForm] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'GP' as 'GP' | 'ANP' | 'Admin' | 'Manager',
    status: 'Active' as 'Active' | 'Inactive' | 'On Leave',
    qualification: '',
    joinDate: '',
    selectedLocations: [] as string[],
    selectedTeams: [] as string[]
  });

  // Filter employees based on search and role
  const filteredEmployees = employees.filter(employee => {
    const matchesSearch = employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         employee.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = selectedRole === 'all' || employee.role === selectedRole;
    return matchesSearch && matchesRole;
  });

  // Role-based visibility
  const canViewRates = userRole === 'super_admin' || userRole === 'admin';
  const canEditProfiles = userRole === 'super_admin' || userRole === 'admin';

  const handleViewProfile = (employee: Employee) => {
    setSelectedEmployee(employee);
  };

  // Get upcoming shifts for an employee from generated shifts
  // This data matches exactly what's shown in the Schedule view
  const getEmployeeUpcomingShifts = (employeeName: string): EmployeeShift[] => {
    const allGeneratedShifts = getGeneratedShifts();
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Start of today
    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 7);
    nextWeek.setHours(23, 59, 59, 999); // End of day +7
    
    // Find employee ID from name
    const employee = employees.find(emp => emp.name === employeeName);
    const employeeId = employee?.id;
    
    if (!employeeId) {
      return []; // Employee not found
    }
    
    // Filter shifts for this employee (same logic as Schedule view)
    const employeeShifts = allGeneratedShifts
      .filter(shift => {
        const shiftDate = new Date(shift.date);
        const isInRange = shiftDate >= today && shiftDate <= nextWeek;
        const isAssignedToEmployee = shift.assignedEmployeeIds.includes(employeeId);
        return isInRange && isAssignedToEmployee;
      })
      .map(shift => ({
        id: shift.id,
        employeeName: employeeName,
        date: shift.date,
        startTime: shift.startTime,
        endTime: shift.endTime,
        location: shift.location,
        team: shift.sessionType, // Session type (GP, IDTS, Remote NR, On-Call, Onsite NR)
        status: shift.status === 'filled' ? 'confirmed' : 'pending'
      }))
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    
    return employeeShifts;
  };

  // Add Employee Functions
  const openAddEmployee = () => {
    setEditingEmployee(null);
    setProfileForm({
      name: '',
      email: '',
      phone: '',
      role: 'GP',
      status: 'Active',
      qualification: '',
      joinDate: new Date().toISOString().split('T')[0],
      selectedLocations: [],
      selectedTeams: []
    });
    setShowAddEmployee(true);
  };

  const handleAddEmployee = () => {
    if (!profileForm.name.trim() || !profileForm.email.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    // Create location-team mapping
    const locationTeams: { [location: string]: string[] } = {};
    profileForm.selectedLocations.forEach(location => {
      const teamsForLocation = getTeamsForLocation(location);
      const selectedTeamsForLocation = profileForm.selectedTeams.filter(team => 
        teamsForLocation.includes(team)
      );
      locationTeams[location] = selectedTeamsForLocation;
    });

    // Create location rates
    const locationRates: { [location: string]: LocationRate } = {};
    profileForm.selectedLocations.forEach(location => {
      const baseRate = 45;
      locationRates[location] = {
        dayRate: baseRate,
        sessionRate: Math.round(baseRate * 1.5 * 100) / 100,
        hourlyRate: Math.round(baseRate * 1.2 * 100) / 100,
        newReceptionRate: Math.round(baseRate * 1.25 * 100) / 100,
        bankHolidayRate: Math.round(baseRate * 1.5 * 100) / 100,
        isActive: true,
        lastUpdated: new Date().toISOString()
      };
    });

    const newEmployee: Employee = {
      id: `emp_${Date.now()}`,
      name: profileForm.name.trim(),
      email: profileForm.email.trim(),
      phone: profileForm.phone.trim(),
      role: profileForm.role,
      status: profileForm.status,
      qualification: profileForm.qualification.trim(),
      joinDate: profileForm.joinDate,
      locations: profileForm.selectedLocations,
      teams: profileForm.selectedTeams,
      locationTeams,
      locationRates
    };

    // Log the employee creation activity
    logEmployeeActivity(
      { id: user?.id || 'unknown', name: user?.name || 'Unknown' },
      userRole || 'unknown',
      'created',
      newEmployee
    );

    setEmployees([...employees, newEmployee]);
    
    // Reset form
    setProfileForm({
      name: '',
      email: '',
      phone: '',
      role: 'GP',
      status: 'Active',
      qualification: '',
      joinDate: '',
      selectedLocations: [],
      selectedTeams: []
    });
    setShowAddEmployee(false);
    
    toast.success('Employee added successfully');
  };

  // Edit Profile Functions
  const openEditProfile = (employee: Employee) => {
    setEditingEmployee(employee);
    setProfileForm({
      name: employee.name,
      email: employee.email,
      phone: employee.phone,
      role: employee.role,
      status: employee.status,
      qualification: employee.qualification,
      joinDate: employee.joinDate,
      selectedLocations: employee.locations || [],
      selectedTeams: employee.teams || []
    });
    setShowEditProfile(true);
  };

  const handleEditProfile = () => {
    if (!editingEmployee || !profileForm.name.trim() || !profileForm.email.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    // Update location-team mapping
    const locationTeams: { [location: string]: string[] } = {};
    profileForm.selectedLocations.forEach(location => {
      const teamsForLocation = getTeamsForLocation(location);
      const selectedTeamsForLocation = profileForm.selectedTeams.filter(team => 
        teamsForLocation.includes(team)
      );
      locationTeams[location] = selectedTeamsForLocation;
    });

    const updatedEmployee: Employee = {
      ...editingEmployee,
      name: profileForm.name.trim(),
      email: profileForm.email.trim(),
      phone: profileForm.phone.trim(),
      role: profileForm.role,
      status: profileForm.status,
      qualification: profileForm.qualification.trim(),
      joinDate: profileForm.joinDate,
      locations: profileForm.selectedLocations,
      teams: profileForm.selectedTeams,
      locationTeams
    };

    const updatedEmployees = employees.map(emp => 
      emp.id === editingEmployee.id ? updatedEmployee : emp
    );

    setEmployees(updatedEmployees);
    
    // Update selectedEmployee if it's the same as the one being edited
    if (selectedEmployee && selectedEmployee.id === editingEmployee.id) {
      setSelectedEmployee(updatedEmployee);
    }
    
    setEditingEmployee(null);
    setShowEditProfile(false);
    
    toast.success('Profile updated successfully');
  };

  // Location selection handlers
  const handleLocationToggle = (locationName: string, checked: boolean) => {
    let newSelectedLocations = [...profileForm.selectedLocations];
    let newSelectedTeams = [...profileForm.selectedTeams];
    
    if (checked) {
      if (!newSelectedLocations.includes(locationName)) {
        newSelectedLocations.push(locationName);
      }
    } else {
      newSelectedLocations = newSelectedLocations.filter(loc => loc !== locationName);
      // Remove teams that belong only to this location
      const teamsToRemove = getTeamsForLocation(locationName);
      const remainingLocationTeams = getAvailableTeamsForLocations(newSelectedLocations);
      newSelectedTeams = newSelectedTeams.filter(team => 
        !teamsToRemove.includes(team) || remainingLocationTeams.includes(team)
      );
    }
    
    setProfileForm({
      ...profileForm,
      selectedLocations: newSelectedLocations,
      selectedTeams: newSelectedTeams
    });
  };

  const handleTeamToggle = (teamName: string, checked: boolean) => {
    let newSelectedTeams = [...profileForm.selectedTeams];
    
    if (checked) {
      if (!newSelectedTeams.includes(teamName)) {
        newSelectedTeams.push(teamName);
      }
    } else {
      newSelectedTeams = newSelectedTeams.filter(team => team !== teamName);
    }
    
    setProfileForm({
      ...profileForm,
      selectedTeams: newSelectedTeams
    });
  };

  // Rate editing functions
  const openEditLocationRate = (location: string, rate: LocationRate) => {
    setEditingLocationRate({ location, rate });
    setShowLocationRateModal(true);
  };

  const handleSaveLocationRate = (location: string, newRate: LocationRate) => {
    if (selectedEmployee) {
      const updatedEmployee = {
        ...selectedEmployee,
        locationRates: {
          ...selectedEmployee.locationRates,
          [location]: newRate
        }
      };

      const updatedEmployees = employees.map(emp => 
        emp.id === selectedEmployee.id ? updatedEmployee : emp
      );

      setEmployees(updatedEmployees);
      setSelectedEmployee(updatedEmployee);

      // Log the rate update activity
      logRateActivity(
        { id: user?.id || 'unknown', name: user?.name || 'Unknown' },
        userRole || 'unknown',
        'updated',
        { employeeName: selectedEmployee.name, location, ...newRate },
        [
          { field: 'location_rate', oldValue: editingLocationRate?.rate, newValue: newRate }
        ]
      );
      
      toast.success(`Rate updated for ${selectedEmployee.name} at ${location}`);
    }
    
    setShowLocationRateModal(false);
    setEditingLocationRate(null);
  };

  // Custom tab state
  const [activeTab, setActiveTab] = useState('teams');

  // If viewing an employee profile
  if (selectedEmployee) {
    const employeeShifts = getEmployeeUpcomingShifts(selectedEmployee.name);
    
    return (
      <div className="p-4 lg:p-8 space-y-6">
        <div className="flex items-center space-x-4">
          <Button 
            variant="outline" 
            onClick={() => setSelectedEmployee(null)}
            className="flex items-center space-x-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Employee List</span>
          </Button>
          {canEditProfiles && (
            <Button onClick={() => openEditProfile(selectedEmployee)}>
              <Edit className="h-4 w-4 mr-2" />
              Edit Profile
            </Button>
          )}
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center space-x-4">
              <div className="h-16 w-16 rounded-full bg-blue-100 flex items-center justify-center">
                <User className="h-8 w-8 text-blue-600" />
              </div>
              <div>
                <CardTitle className="text-2xl">{selectedEmployee.name}</CardTitle>
                <CardDescription className="flex items-center space-x-4 mt-2">
                  <Badge variant="outline">{selectedEmployee.role}</Badge>
                  <Badge variant={selectedEmployee.status === 'Active' ? 'default' : 'secondary'}>
                    {selectedEmployee.status}
                  </Badge>
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-gray-500" />
                <span>{selectedEmployee.email}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-gray-500" />
                <span>{selectedEmployee.phone}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4 text-gray-500" />
                <span>Joined: {new Date(selectedEmployee.joinDate).toLocaleDateString()}</span>
              </div>
            </div>

            {/* Custom Tab Navigation */}
            <div className="w-full mt-6">
              {/* Tab Headers */}
              <div className="flex border-b border-gray-200 mb-6">
                <button
                  onClick={() => setActiveTab('teams')}
                  className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
                    activeTab === 'teams'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <Users className="h-4 w-4 inline mr-2" />
                  Teams
                </button>
                <button
                  onClick={() => setActiveTab('rates')}
                  className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
                    activeTab === 'rates'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <DollarSign className="h-4 w-4 inline mr-2" />
                  Rates
                </button>
                <button
                  onClick={() => setActiveTab('locations')}
                  className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
                    activeTab === 'locations'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <Building2 className="h-4 w-4 inline mr-2" />
                  Locations
                </button>
                <button
                  onClick={() => setActiveTab('shifts')}
                  className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
                    activeTab === 'shifts'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <Calendar className="h-4 w-4 inline mr-2" />
                  Upcoming Shifts
                </button>
              </div>

              {/* Tab Content */}
              <div className="min-h-[400px]">
                {/* Teams Tab */}
                {activeTab === 'teams' && (
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2 mb-4">
                      <Users className="h-5 w-5 text-blue-600" />
                      <h3 className="text-lg font-medium">Assigned Session Types (Teams)</h3>
                    </div>
                    <p className="text-gray-600 mb-6">
                      Session types that {selectedEmployee.name} is qualified to work in. 
                      {selectedEmployee.role === 'GP' && ' GPs can work GP and IDTS sessions.'}
                      {selectedEmployee.role === 'ANP' && ' ANPs work New Reception (NR) sessions including Remote NR, On-Call, and Onsite NR.'}
                    </p>
                    
                    {(() => {
                      // Determine which session types this employee can work based on their role
                      const assignableSessionTypes: SessionType[] = [];
                      
                      if (selectedEmployee.role === 'GP') {
                        assignableSessionTypes.push('GP', 'IDTS');
                      } else if (selectedEmployee.role === 'ANP') {
                        assignableSessionTypes.push('Remote NR', 'On-Call', 'Onsite NR');
                      } else {
                        // Admins/Managers can potentially oversee all types
                        assignableSessionTypes.push(...SESSION_TYPES);
                      }

                      // Get actual session types from employee's shifts
                      const employeeSessionTypes = new Set<SessionType>();
                      employeeShifts.forEach(shift => {
                        employeeSessionTypes.add(shift.team);
                      });

                      // Combine both assigned and actual
                      const allSessionTypes = new Set([...assignableSessionTypes, ...Array.from(employeeSessionTypes)]);
                      const sessionTypesArray = Array.from(allSessionTypes);

                      return sessionTypesArray.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {sessionTypesArray.map((sessionType) => {
                            const hasActiveShifts = employeeSessionTypes.has(sessionType);
                            return (
                              <div key={sessionType} className="flex items-center justify-between p-4 bg-white border-2 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                                <div className="flex items-center space-x-3">
                                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${getSessionTypeBadgeColor(sessionType)}`}>
                                    <Users className="h-6 w-6" />
                                  </div>
                                  <div>
                                    <Badge className={`${getSessionTypeBadgeColor(sessionType)} mb-1`}>
                                      {sessionType}
                                    </Badge>
                                    <p className="text-sm text-gray-500">
                                      {hasActiveShifts ? `${employeeShifts.filter(s => s.team === sessionType).length} upcoming shifts` : 'Qualified'}
                                    </p>
                                  </div>
                                </div>
                                <Badge 
                                  variant="default" 
                                  className={hasActiveShifts ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}
                                >
                                  {hasActiveShifts ? 'Active' : 'Available'}
                                </Badge>
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="text-center py-16 text-gray-500 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
                          <Users className="h-16 w-16 mx-auto mb-4 opacity-50" />
                          <h3 className="text-lg font-medium mb-2">No Session Types Assigned</h3>
                          <p>This employee is not currently assigned to any session types</p>
                        </div>
                      );
                    })()}
                  </div>
                )}

                {/* Rates Tab */}
                {activeTab === 'rates' && (
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2 mb-4">
                      <DollarSign className="h-5 w-5 text-green-600" />
                      <h3 className="text-lg font-medium">Location-Specific Rates</h3>
                    </div>
                    <p className="text-gray-600 mb-6">
                      {canViewRates 
                        ? `Manage rates for ${selectedEmployee.name} at each assigned location`
                        : 'Rate information is restricted to administrators'
                      }
                    </p>

                    {canViewRates ? (
                      selectedEmployee.locationRates && Object.keys(selectedEmployee.locationRates).length > 0 ? (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                          {Object.entries(selectedEmployee.locationRates).map(([location, rate]) => (
                            <div key={location} className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
                              <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center space-x-2">
                                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                                    <MapPin className="h-4 w-4 text-green-600" />
                                  </div>
                                  <h4 className="font-medium text-gray-900">{location}</h4>
                                </div>
                                {canEditProfiles && (
                                  <Button 
                                    size="sm" 
                                    variant="outline"
                                    onClick={() => openEditLocationRate(location, rate)}
                                    className="hover:bg-blue-50"
                                  >
                                    <Edit className="h-4 w-4 mr-1" />
                                    Edit
                                  </Button>
                                )}
                              </div>
                              <div className="space-y-3">
                                <div className="grid grid-cols-2 gap-3">
                                  <div className="bg-gray-50 p-3 rounded-lg border">
                                    <div className="text-xs text-gray-500 mb-1">Day Rate</div>
                                    <div className="font-medium text-lg">£{rate.dayRate}</div>
                                    <div className="text-xs text-gray-500">per day</div>
                                  </div>
                                  <div className="bg-gray-50 p-3 rounded-lg border">
                                    <div className="text-xs text-gray-500 mb-1">Session Rate</div>
                                    <div className="font-medium text-lg">£{rate.sessionRate}</div>
                                    <div className="text-xs text-gray-500">per session</div>
                                  </div>
                                  <div className="bg-gray-50 p-3 rounded-lg border">
                                    <div className="text-xs text-gray-500 mb-1">Hourly Rate</div>
                                    <div className="font-medium text-lg">£{rate.hourlyRate}</div>
                                    <div className="text-xs text-gray-500">per hour</div>
                                  </div>
                                  <div className="bg-gray-50 p-3 rounded-lg border">
                                    <div className="text-xs text-gray-500 mb-1">New Reception</div>
                                    <div className="font-medium text-lg">£{rate.newReceptionRate}</div>
                                    <div className="text-xs text-gray-500">per hour</div>
                                  </div>
                                  <div className="bg-gray-50 p-3 rounded-lg border col-span-2">
                                    <div className="text-xs text-gray-500 mb-1">Bank Holiday Rate</div>
                                    <div className="font-medium text-lg">£{rate.bankHolidayRate}</div>
                                    <div className="text-xs text-gray-500">per hour</div>
                                  </div>
                                </div>
                                <div className="pt-3 border-t border-gray-200">
                                  <p className="text-xs text-gray-500">
                                    Last updated: {new Date(rate.lastUpdated).toLocaleDateString('en-GB', {
                                      day: 'numeric',
                                      month: 'short',
                                      year: 'numeric'
                                    })}
                                  </p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-16 text-gray-500 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
                          <DollarSign className="h-16 w-16 mx-auto mb-4 opacity-50" />
                          <h3 className="text-lg font-medium mb-2">No Rates Configured</h3>
                          <p>No location-specific rates have been set for this employee</p>
                        </div>
                      )
                    ) : (
                      <div className="text-center py-16 text-gray-500 bg-red-50 rounded-lg border-2 border-dashed border-red-200">
                        <DollarSign className="h-16 w-16 mx-auto mb-4 opacity-50 text-red-400" />
                        <h3 className="text-lg font-medium mb-2">Access Restricted</h3>
                        <p>You don't have permission to view rate information</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Locations Tab */}
                {activeTab === 'locations' && (
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2 mb-4">
                      <Building2 className="h-5 w-5 text-purple-600" />
                      <h3 className="text-lg font-medium">Assigned Locations</h3>
                    </div>
                    <p className="text-gray-600 mb-6">Locations where {selectedEmployee.name} is assigned to work</p>
                    
                    {selectedEmployee.locations && selectedEmployee.locations.length > 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {selectedEmployee.locations.map((location, index) => {
                          const locationInfo = locationData.find(loc => loc['Location Name'] === location);
                          return (
                            <div key={index} className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
                              <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center space-x-3">
                                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                                    <Building2 className="h-5 w-5 text-purple-600" />
                                  </div>
                                  <div>
                                    <h4 className="font-medium text-gray-900">{location}</h4>
                                    <p className="text-sm text-gray-500">Active Assignment</p>
                                  </div>
                                </div>
                                <Badge variant="default" className="bg-green-100 text-green-800">Active</Badge>
                              </div>
                              
                              {locationInfo && (
                                <div className="space-y-3 bg-gray-50 p-4 rounded-lg">
                                  <div className="grid grid-cols-2 gap-4 text-sm">
                                    <div>
                                      <span className="font-medium text-gray-700">Type:</span>
                                      <p className="text-gray-600">{locationInfo.Type}</p>
                                    </div>
                                    <div>
                                      <span className="font-medium text-gray-700">Code:</span>
                                      <p className="text-gray-600">{locationInfo['Location Code']}</p>
                                    </div>
                                  </div>
                                  
                                  {selectedEmployee.locationTeams && selectedEmployee.locationTeams[location] && selectedEmployee.locationTeams[location].length > 0 && (
                                    <div className="mt-4">
                                      <span className="font-medium text-gray-700 text-sm">Teams at this location:</span>
                                      <div className="flex flex-wrap gap-2 mt-2">
                                        {selectedEmployee.locationTeams[location].map((team, teamIndex) => (
                                          <Badge key={teamIndex} variant="outline" className="text-xs bg-white">
                                            {team}
                                          </Badge>
                                        ))}
                                      </div>
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="text-center py-16 text-gray-500 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
                        <Building2 className="h-16 w-16 mx-auto mb-4 opacity-50" />
                        <h3 className="text-lg font-medium mb-2">No Locations Assigned</h3>
                        <p>This employee is not currently assigned to any locations</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Shifts Tab */}
                {activeTab === 'shifts' && (
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2 mb-4">
                      <Calendar className="h-5 w-5 text-blue-600" />
                      <h3 className="text-lg font-medium">Upcoming Shifts</h3>
                    </div>
                    <p className="text-gray-600 mb-6">
                      Next 7 days of scheduled shifts for {selectedEmployee.name} from the Schedule view
                    </p>

                    {employeeShifts.length > 0 ? (
                      <div className="space-y-3">
                        {employeeShifts.map((shift) => (
                          <div 
                            key={shift.id} 
                            className="flex items-center justify-between p-5 bg-white border-2 rounded-lg shadow-sm hover:shadow-md transition-all"
                          >
                            <div className="flex items-center space-x-4 flex-1">
                              {/* Date Column */}
                              <div className="flex flex-col items-center justify-center p-3 bg-blue-50 rounded-lg border border-blue-200 min-w-[80px]">
                                <span className="text-xs text-gray-500 uppercase">
                                  {new Date(shift.date).toLocaleDateString('en-GB', { weekday: 'short' })}
                                </span>
                                <span className="text-2xl font-bold text-blue-600">
                                  {new Date(shift.date).getDate()}
                                </span>
                                <span className="text-xs text-gray-600">
                                  {new Date(shift.date).toLocaleDateString('en-GB', { month: 'short' })}
                                </span>
                              </div>

                              {/* Time Column */}
                              <div className="flex flex-col">
                                <div className="flex items-center space-x-2 mb-1">
                                  <Clock className="h-4 w-4 text-gray-400" />
                                  <span className="font-medium text-gray-900">
                                    {shift.startTime} - {shift.endTime}
                                  </span>
                                </div>
                                <div className="flex items-center space-x-2 text-sm text-gray-600">
                                  <MapPin className="h-4 w-4 text-gray-400" />
                                  <span>{shift.location}</span>
                                </div>
                              </div>

                              {/* Session Type Badge */}
                              <div className="ml-auto">
                                <Badge className={`${getSessionTypeBadgeColor(shift.team)} text-sm px-3 py-1`}>
                                  {shift.team}
                                </Badge>
                              </div>
                            </div>

                            {/* Status Badge */}
                            <Badge 
                              variant={shift.status === 'confirmed' ? 'default' : 'secondary'}
                              className={`ml-4 ${
                                shift.status === 'confirmed' 
                                  ? 'bg-green-100 text-green-800 border-green-300' 
                                  : 'bg-yellow-100 text-yellow-800 border-yellow-300'
                              }`}
                            >
                              {shift.status === 'confirmed' ? 'Confirmed' : 'Pending'}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-16 text-gray-500 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
                        <Calendar className="h-16 w-16 mx-auto mb-4 opacity-50" />
                        <h3 className="text-lg font-medium mb-2">No Upcoming Shifts</h3>
                        <p>No shifts scheduled for {selectedEmployee.name} in the next 7 days</p>
                        <p className="text-sm text-gray-400 mt-2">Shifts are generated from approved templates in the Schedule view</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Upcoming Shifts Section - Quick Preview Card */}
            <Card className="mt-6">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="flex items-center space-x-2">
                    <Calendar className="h-5 w-5" />
                    <span>Upcoming Shifts - Quick Preview</span>
                  </CardTitle>
                  <CardDescription>Next 3 shifts for {selectedEmployee.name}</CardDescription>
                </div>
                {employeeShifts.length > 0 && (
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setActiveTab('shifts')}
                    className="ml-auto"
                  >
                    View All Shifts
                  </Button>
                )}
              </CardHeader>
              <CardContent>
                {employeeShifts.length > 0 ? (
                  <div className="space-y-3">
                    {employeeShifts.slice(0, 3).map((shift) => (
                      <div key={shift.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer" onClick={() => setActiveTab('shifts')}>
                        <div className="flex items-center space-x-4">
                          <div className="flex flex-col">
                            <span className="font-medium">{new Date(shift.date).toLocaleDateString('en-GB', { 
                              weekday: 'short', 
                              month: 'short', 
                              day: 'numeric' 
                            })}</span>
                            <span className="text-sm text-gray-500">{shift.startTime} - {shift.endTime}</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="font-medium">{shift.location}</span>
                            <Badge className={getSessionTypeBadgeColor(shift.team)}>
                              {shift.team}
                            </Badge>
                          </div>
                        </div>
                        <Badge 
                          variant={shift.status === 'confirmed' ? 'default' : 'secondary'}
                          className={shift.status === 'confirmed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}
                        >
                          {shift.status}
                        </Badge>
                      </div>
                    ))}
                    {employeeShifts.length > 3 && (
                      <Button 
                        variant="ghost" 
                        className="w-full text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                        onClick={() => setActiveTab('shifts')}
                      >
                        View {employeeShifts.length - 3} more shifts →
                      </Button>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <ClockIcon className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No upcoming shifts scheduled</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </CardContent>
        </Card>

        {/* Location Rate Edit Modal */}
        {editingLocationRate && selectedEmployee && (
          <LocationRateEditModal
            isOpen={showLocationRateModal}
            onClose={() => {
              setShowLocationRateModal(false);
              setEditingLocationRate(null);
            }}
            employee={selectedEmployee}
            location={editingLocationRate.location}
            rate={editingLocationRate.rate}
            onSave={handleSaveLocationRate}
          />
        )}
      </div>
    );
  }

  // Main employee list view
  return (
    <div className="p-4 lg:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Employee Profiles</h1>
          <p className="text-gray-600 mt-1">Manage employee information, teams, locations, and rates</p>
        </div>
        {canEditProfiles && (
          <Button onClick={openAddEmployee}>
            <UserPlus className="h-4 w-4 mr-2" />
            Add Employee
          </Button>
        )}
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-center md:space-x-4 space-y-4 md:space-y-0">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search employees by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Roles</option>
              <option value="GP">GP</option>
              <option value="ANP">ANP</option>
              <option value="Admin">Admin</option>
              <option value="Manager">Manager</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Employee Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEmployees.map((employee) => (
          <Card key={employee.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                    <User className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-medium">{employee.name}</h3>
                    <p className="text-sm text-gray-500">{employee.email}</p>
                  </div>
                </div>
                <Badge variant={employee.status === 'Active' ? 'default' : 'secondary'}>
                  {employee.status}
                </Badge>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Role:</span>
                  <Badge variant="outline">{employee.role}</Badge>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Locations:</span>
                  <span className="text-sm font-medium">{employee.locations.length}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Teams:</span>
                  <span className="text-sm font-medium">{employee.teams.length}</span>
                </div>
              </div>

              <div className="mt-4 flex space-x-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => handleViewProfile(employee)}
                  className="flex-1"
                >
                  <Eye className="h-4 w-4 mr-1" />
                  View Profile
                </Button>
                {canEditProfiles && (
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => openEditProfile(employee)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredEmployees.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No employees found</h3>
            <p className="text-gray-600 mb-4">
              {searchTerm || selectedRole !== 'all' 
                ? 'Try adjusting your search filters'
                : 'No employees have been added yet'
              }
            </p>
            {canEditProfiles && (
              <Button onClick={openAddEmployee}>
                <UserPlus className="h-4 w-4 mr-2" />
                Add First Employee
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      {/* Add/Edit Employee Modal */}
      <Dialog open={showAddEmployee || showEditProfile} onOpenChange={(open) => {
        if (!open) {
          setShowAddEmployee(false);
          setShowEditProfile(false);
          setEditingEmployee(null);
        }
      }}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingEmployee ? 'Edit Employee Profile' : 'Add New Employee'}
            </DialogTitle>
            <DialogDescription>
              {editingEmployee 
                ? 'Update employee information and assignments'
                : 'Create a new employee profile with location and team assignments'
              }
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6">
            {/* Basic Information */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  value={profileForm.name}
                  onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                  placeholder="Enter full name"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={profileForm.email}
                  onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                  placeholder="email@drpa.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  value={profileForm.phone}
                  onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                  placeholder="+44 xxxxxxxxxx"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="qualification">Qualification</Label>
                <Input
                  id="qualification"
                  value={profileForm.qualification}
                  onChange={(e) => setProfileForm({ ...profileForm, qualification: e.target.value })}
                  placeholder="MBBS, MRCGP"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="role">Role</Label>
                <Select 
                  value={profileForm.role} 
                  onValueChange={(value: any) => {
                    // Auto-select session types based on role
                    let autoSelectedTeams: string[] = [];
                    if (value === 'GP') {
                      autoSelectedTeams = ['GP', 'IDTS'];
                    } else if (value === 'ANP') {
                      autoSelectedTeams = ['Remote NR', 'On-Call', 'Onsite NR'];
                    }
                    setProfileForm({ 
                      ...profileForm, 
                      role: value,
                      selectedTeams: autoSelectedTeams
                    });
                  }}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="GP">GP</SelectItem>
                    <SelectItem value="ANP">ANP</SelectItem>
                    <SelectItem value="Admin">Admin</SelectItem>
                    <SelectItem value="Manager">Manager</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select value={profileForm.status} onValueChange={(value: any) => setProfileForm({ ...profileForm, status: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Inactive">Inactive</SelectItem>
                    <SelectItem value="On Leave">On Leave</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="joinDate">Join Date</Label>
                <Input
                  id="joinDate"
                  type="date"
                  value={profileForm.joinDate}
                  onChange={(e) => setProfileForm({ ...profileForm, joinDate: e.target.value })}
                />
              </div>
            </div>

            {/* Location Assignment */}
            {(userRole === 'super_admin' || userRole === 'admin') && (
              <div className="space-y-4">
                <Label>Location Assignment</Label>
                <div className="max-h-48 overflow-y-auto border rounded-lg p-4 space-y-2">
                  {getUniqueLocations().map((location) => (
                    <div key={location} className="flex items-center space-x-3">
                      <Checkbox
                        id={`location-${location}`}
                        checked={profileForm.selectedLocations.includes(location)}
                        onCheckedChange={(checked) => handleLocationToggle(location, checked as boolean)}
                      />
                      <label htmlFor={`location-${location}`} className="text-sm font-medium">
                        {location}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Session Type Assignment */}
            {(userRole === 'super_admin' || userRole === 'admin') && (
              <div className="space-y-4">
                <Label>Session Type Assignment (Teams)</Label>
                <p className="text-sm text-gray-600">
                  {profileForm.role === 'GP' && 'GPs typically work GP and IDTS sessions'}
                  {profileForm.role === 'ANP' && 'ANPs typically work New Reception (NR) sessions'}
                  {!profileForm.role || (profileForm.role !== 'GP' && profileForm.role !== 'ANP') && 'Select session types this employee can work'}
                </p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 border rounded-lg p-4">
                  {SESSION_TYPES.map((sessionType) => {
                    // Auto-select based on role
                    const isRecommended = 
                      (profileForm.role === 'GP' && (sessionType === 'GP' || sessionType === 'IDTS')) ||
                      (profileForm.role === 'ANP' && (sessionType === 'Remote NR' || sessionType === 'On-Call' || sessionType === 'Onsite NR'));
                    
                    return (
                      <div 
                        key={sessionType} 
                        className={`flex items-center space-x-3 p-3 rounded-lg border-2 transition-all ${
                          profileForm.selectedTeams.includes(sessionType) 
                            ? 'border-blue-500 bg-blue-50' 
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <Checkbox
                          id={`session-${sessionType}`}
                          checked={profileForm.selectedTeams.includes(sessionType)}
                          onCheckedChange={(checked) => handleTeamToggle(sessionType, checked as boolean)}
                        />
                        <label htmlFor={`session-${sessionType}`} className="flex-1 cursor-pointer">
                          <Badge className={`${getSessionTypeBadgeColor(sessionType)} text-xs`}>
                            {sessionType}
                          </Badge>
                          {isRecommended && (
                            <span className="text-xs text-blue-600 block mt-1">Recommended</span>
                          )}
                        </label>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setShowAddEmployee(false);
              setShowEditProfile(false);
              setEditingEmployee(null);
            }}>
              Cancel
            </Button>
            <Button onClick={editingEmployee ? handleEditProfile : handleAddEmployee}>
              <Save className="h-4 w-4 mr-2" />
              {editingEmployee ? 'Update Employee' : 'Add Employee'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}