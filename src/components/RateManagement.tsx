import React, { useState, useEffect } from 'react';
import { useAuth } from './AuthProvider';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { toast } from './ui/sonner';
import { locationData, allEmployees } from '../data/locationData';
import { logRateActivity } from '../utils/activityTracker';

// Icons as inline SVG components to avoid external import issues
const DollarSign = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <line x1="12" y1="1" x2="12" y2="23"></line>
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
  </svg>
);

const Search = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="11" cy="11" r="8"></circle>
    <path d="m21 21-4.35-4.35"></path>
  </svg>
);

const Plus = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

const Edit = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
  </svg>
);

const Save = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
    <polyline points="17,21 17,13 7,13 7,21"></polyline>
    <polyline points="7,3 7,8 15,8"></polyline>
  </svg>
);

const X = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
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

const Clock = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="12,6 12,12 16,14"></polyline>
  </svg>
);

const MapPin = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3"></circle>
  </svg>
);

const AlertTriangle = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
    <line x1="12" y1="9" x2="12" y2="13"></line>
    <line x1="12" y1="17" x2="12.01" y2="17"></line>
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

const MoreHorizontal = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="1"></circle>
    <circle cx="19" cy="12" r="1"></circle>
    <circle cx="5" cy="12" r="1"></circle>
  </svg>
);

interface RateStructure {
  id: string;
  employeeName?: string;
  role: 'GP' | 'ANP' | 'Admin' | 'Manager';
  location?: string;
  team?: string;
  rateType: 'hourly' | 'session' | 'daily';
  dayRate: number;
  sessionRate?: number;
  hourlyRate?: number;
  newReceptionRate?: number;
  bankHolidayRate?: number;
  isDefault: boolean;
  isActive: boolean;
  effectiveFrom: string;
  notes?: string;
}

// Global rate storage to share between components
let globalRates: RateStructure[] = [];

// Generate and initialize rate data
const initializeRateData = (): RateStructure[] => {
  if (globalRates.length > 0) return globalRates;
  
  const rates: RateStructure[] = [];
  let idCounter = 1;

  // Default rates (not visible to GPs)
  rates.push({
    id: `rate_${idCounter++}`,
    role: 'GP',
    rateType: 'hourly',
    dayRate: 45,
    sessionRate: 67.5,
    hourlyRate: 54,
    newReceptionRate: 54,
    bankHolidayRate: 67.5,
    isDefault: true,
    isActive: true,
    effectiveFrom: '2025-01-01',
    notes: 'Standard GP rates across all locations'
  });

  rates.push({
    id: `rate_${idCounter++}`,
    role: 'ANP',
    rateType: 'hourly',
    dayRate: 35,
    sessionRate: 52.5,
    hourlyRate: 42,
    newReceptionRate: 42,
    bankHolidayRate: 52.5,
    isDefault: true,
    isActive: true,
    effectiveFrom: '2025-01-01',
    notes: 'Standard ANP rates across all locations'
  });

  // Individual employee rates (visible to respective GPs) with validation
  if (Array.isArray(allEmployees) && allEmployees.length > 0) {
    allEmployees.forEach(employee => {
      if (employee && typeof employee === 'string' && employee.trim() !== '') {
        const baseRate = 45 + Math.floor(Math.random() * 15); // £45-60
        const employeeName = employee.trim();
        
        rates.push({
          id: `rate_${idCounter++}`,
          employeeName: employeeName,
          role: 'GP',
          rateType: 'hourly',
          dayRate: baseRate,
          sessionRate: baseRate * 1.5,
          hourlyRate: baseRate * 1.2,
          newReceptionRate: baseRate * 1.2,
          bankHolidayRate: baseRate * 1.5,
          isDefault: false,
          isActive: Math.random() > 0.1, // 90% active
          effectiveFrom: '2025-01-01',
          notes: `Individual rate for ${employeeName}`
        });
      }
    });
  }

  // Location-specific override rates with comprehensive data validation
  if (Array.isArray(locationData) && locationData.length > 0) {
    locationData.forEach(location => {
      // Comprehensive data validation
      if (location && 
          typeof location === 'object' && 
          location['Location Name'] && 
          typeof location['Location Name'] === 'string' && 
          location['Location Name'].trim() !== '' &&
          Math.random() > 0.7) { // Only some locations have override rates
        
        const baseRate = 50 + Math.floor(Math.random() * 10); // £50-60
        const locationName = location['Location Name'].trim();
        const teamName = (location['Team Name'] && typeof location['Team Name'] === 'string') 
          ? location['Team Name'].trim() 
          : 'General';
        
        rates.push({
          id: `rate_${idCounter++}`,
          role: 'GP',
          location: locationName,
          team: teamName,
          rateType: 'hourly',
          dayRate: baseRate,
          sessionRate: baseRate * 1.5,
          hourlyRate: baseRate * 1.2,
          newReceptionRate: baseRate * 1.2,
          bankHolidayRate: baseRate * 1.5,
          isDefault: false,
          isActive: true,
          effectiveFrom: '2025-01-01',
          notes: `Location-specific rate for ${locationName}`
        });
      }
    });
  }

  globalRates = rates;
  return rates;
};

// Export function to get rates for use in other components
export const getRateForEmployee = (employeeName: string, location?: string): number => {
  const rates = initializeRateData();
  
  // First check for location-specific rate for this employee
  if (location) {
    const locationRate = rates.find(r => 
      r.employeeName === employeeName && 
      r.location === location && 
      r.isActive
    );
    if (locationRate) return locationRate.dayRate;
    
    // Then check for general location rate
    const generalLocationRate = rates.find(r => 
      r.location === location && 
      !r.employeeName && 
      r.isActive
    );
    if (generalLocationRate) return generalLocationRate.dayRate;
  }
  
  // Then check for individual employee rate
  const individualRate = rates.find(r => 
    r.employeeName === employeeName && 
    !r.location && 
    r.isActive
  );
  if (individualRate) return individualRate.dayRate;
  
  // Finally fall back to default rate
  const defaultRate = rates.find(r => r.isDefault && r.role === 'GP' && r.isActive);
  return defaultRate?.dayRate || 45;
};

// Export function to get rate by session type for a location
export const getRateForSessionType = (
  sessionType: 'GP' | 'IDTS' | 'Remote NR' | 'On-Call' | 'Onsite NR',
  location?: string,
  employeeName?: string
): number => {
  const rates = initializeRateData();
  
  // Map session type to role
  const roleMap: Record<string, 'GP' | 'ANP' | 'Admin' | 'Manager'> = {
    'GP': 'GP',
    'IDTS': 'GP',
    'Remote NR': 'ANP',
    'On-Call': 'ANP',
    'Onsite NR': 'ANP'
  };
  
  const role = roleMap[sessionType] || 'GP';
  
  // If employee name is provided, get their specific rate
  if (employeeName) {
    return getRateForEmployee(employeeName, location);
  }
  
  // Check for location-specific rate first
  if (location) {
    const locationRate = rates.find(r => 
      r.location === location && 
      r.role === role &&
      !r.employeeName && 
      r.isActive
    );
    if (locationRate) return locationRate.dayRate;
  }
  
  // Fall back to default rate for the role
  const defaultRate = rates.find(r => r.isDefault && r.role === role && r.isActive);
  return defaultRate?.dayRate || (role === 'GP' ? 45 : 35);
};

// Add/Edit Rate Modal Component
function RateModal({ 
  isOpen, 
  onClose, 
  rate, 
  onSave 
}: { 
  isOpen: boolean;
  onClose: () => void;
  rate: RateStructure | null;
  onSave: (rate: RateStructure) => void;
}) {
  const [formData, setFormData] = useState<RateStructure>({
    id: '',
    role: 'GP',
    rateType: 'hourly',
    dayRate: 45,
    sessionRate: 67.5,
    hourlyRate: 54,
    newReceptionRate: 54,
    bankHolidayRate: 67.5,
    isDefault: false,
    isActive: true,
    effectiveFrom: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    if (rate) {
      setFormData(rate);
    } else {
      setFormData({
        id: '',
        role: 'GP',
        rateType: 'hourly',
        dayRate: 45,
        sessionRate: 67.5,
        hourlyRate: 54,
        newReceptionRate: 54,
        bankHolidayRate: 67.5,
        isDefault: false,
        isActive: true,
        effectiveFrom: new Date().toISOString().split('T')[0]
      });
    }
  }, [rate, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const uniqueLocations = [...new Set(
    (Array.isArray(locationData) ? locationData : [])
      .map(item => {
        if (item && typeof item === 'object' && item['Location Name'] && typeof item['Location Name'] === 'string') {
          return item['Location Name'].trim();
        }
        return null;
      })
      .filter(Boolean)
  )];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{rate?.id ? 'Edit Rate' : 'Add New Rate'}</DialogTitle>
          <DialogDescription>
            {rate?.id ? 'Update rate details and structure' : 'Create a new rate structure'}
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="role">Role</Label>
              <Select value={formData.role} onValueChange={(value: any) => setFormData({ ...formData, role: value })}>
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
              <Label htmlFor="rateType">Rate Type</Label>
              <Select value={formData.rateType} onValueChange={(value: any) => setFormData({ ...formData, rateType: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="hourly">Hourly</SelectItem>
                  <SelectItem value="session">Session</SelectItem>
                  <SelectItem value="daily">Daily</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="employeeName">Employee (Optional)</Label>
            <Select value={formData.employeeName || "none"} onValueChange={(value) => setFormData({ ...formData, employeeName: value === "none" ? undefined : value })}>
              <SelectTrigger>
                <SelectValue placeholder="Select employee or leave blank for general rate" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">General Rate (No specific employee)</SelectItem>
                {(Array.isArray(allEmployees) ? allEmployees : [])
                  .filter(employee => employee && typeof employee === 'string' && employee.trim() !== '')
                  .map(employee => (
                    <SelectItem key={employee} value={employee}>{employee}</SelectItem>
                  ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="location">Location (Optional)</Label>
            <Select value={formData.location || "none"} onValueChange={(value) => setFormData({ ...formData, location: value === "none" ? undefined : value })}>
              <SelectTrigger>
                <SelectValue placeholder="Select location or leave blank for general rate" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">All Locations</SelectItem>
                {uniqueLocations.map(location => (
                  <SelectItem key={location} value={location}>{location}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="dayRate">Day Rate (£)</Label>
              <Input
                id="dayRate"
                type="number"
                step="0.01"
                value={formData.dayRate}
                onChange={(e) => setFormData({ ...formData, dayRate: parseFloat(e.target.value) || 0 })}
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="sessionRate">Session Rate (£)</Label>
              <Input
                id="sessionRate"
                type="number"
                step="0.01"
                value={formData.sessionRate || ''}
                onChange={(e) => setFormData({ ...formData, sessionRate: parseFloat(e.target.value) || undefined })}
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="hourlyRate">Hourly Rate (£)</Label>
              <Input
                id="hourlyRate"
                type="number"
                step="0.01"
                value={formData.hourlyRate || ''}
                onChange={(e) => setFormData({ ...formData, hourlyRate: parseFloat(e.target.value) || undefined })}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="newReceptionRate">New Reception Rate (£)</Label>
              <Input
                id="newReceptionRate"
                type="number"
                step="0.01"
                value={formData.newReceptionRate || ''}
                onChange={(e) => setFormData({ ...formData, newReceptionRate: parseFloat(e.target.value) || undefined })}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="bankHolidayRate">Bank Holiday Rate (£)</Label>
              <Input
                id="bankHolidayRate"
                type="number"
                step="0.01"
                value={formData.bankHolidayRate || ''}
                onChange={(e) => setFormData({ ...formData, bankHolidayRate: parseFloat(e.target.value) || undefined })}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="effectiveFrom">Effective From</Label>
              <Input
                id="effectiveFrom"
                type="date"
                value={formData.effectiveFrom}
                onChange={(e) => setFormData({ ...formData, effectiveFrom: e.target.value })}
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={formData.isActive}
                  onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                  className="rounded border-gray-300 focus:ring-blue-500 focus:border-blue-500"
                />
                <span>Active</span>
              </Label>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              value={formData.notes || ''}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Additional notes or comments about this rate..."
              rows={3}
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">
              <Save className="h-4 w-4 mr-2" />
              {rate?.id ? 'Update Rate' : 'Create Rate'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default function RateManagement() {
  const { userRole, user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState<string>('all');
  const [editingRate, setEditingRate] = useState<RateStructure | null>(null);
  const [showAddRate, setShowAddRate] = useState(false);
  const [rates, setRates] = useState<RateStructure[]>([]);

  // Initialize rates
  useEffect(() => {
    setRates(initializeRateData());
  }, []);

  // Filter rates based on user role and permissions
  const filteredRates = rates.filter(rate => {
    const matchesSearch = 
      (rate.employeeName?.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (rate.location?.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (rate.team?.toLowerCase().includes(searchTerm.toLowerCase())) ||
      rate.role.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesRole = selectedRole === 'all' || rate.role === selectedRole;

    // Role-based filtering
    if (userRole === 'gp') {
      // GPs can only see their own rates, not default rates
      return matchesSearch && matchesRole && !rate.isDefault && rate.employeeName === user?.name;
    }

    // Admins and Super Admins can see all rates
    return matchesSearch && matchesRole;
  });

  const canEditRates = userRole === 'super_admin' || userRole === 'admin';
  const canViewDefaultRates = userRole === 'super_admin' || userRole === 'admin';

  // Handler functions for rate management
  const handleAddRate = () => {
    setEditingRate(null);
    setShowAddRate(true);
  };

  const handleEditRate = (rate: RateStructure) => {
    setEditingRate(rate);
    setShowAddRate(true);
  };

  const handleSaveRate = (rateData: RateStructure) => {
    const newRateData = [...rates];
    
    if (rateData.id) {
      // Edit existing rate
      const index = newRateData.findIndex(r => r.id === rateData.id);
      if (index !== -1) {
        const oldRate = newRateData[index];
        newRateData[index] = rateData;
        
        // Log the rate update activity
        const changes = [];
        if (oldRate.dayRate !== rateData.dayRate) {
          changes.push({
            field: 'dayRate',
            oldValue: oldRate.dayRate,
            newValue: rateData.dayRate
          });
        }
        if (oldRate.sessionRate !== rateData.sessionRate) {
          changes.push({
            field: 'sessionRate',
            oldValue: oldRate.sessionRate,
            newValue: rateData.sessionRate
          });
        }
        if (oldRate.isActive !== rateData.isActive) {
          changes.push({
            field: 'isActive',
            oldValue: oldRate.isActive,
            newValue: rateData.isActive
          });
        }
        
        logRateActivity(
          { id: user?.id || 'unknown', name: user?.name || 'Unknown' },
          userRole || 'unknown',
          'updated',
          rateData,
          changes
        );
        
        toast.success('Rate updated successfully');
      }
    } else {
      // Add new rate
      const newRate = {
        ...rateData,
        id: `rate_${Date.now()}`
      };
      newRateData.push(newRate);
      
      // Log the rate creation activity
      logRateActivity(
        { id: user?.id || 'unknown', name: user?.name || 'Unknown' },
        userRole || 'unknown',
        'created',
        newRate
      );
      
      toast.success('Rate created successfully');
    }
    
    setRates(newRateData);
    globalRates = newRateData; // Update global rates
    setShowAddRate(false);
    setEditingRate(null);
  };

  const handleDeleteRate = (rateId: string) => {
    if (window.confirm('Are you sure you want to delete this rate?')) {
      const rateToDelete = rates.find(r => r.id === rateId);
      const newRateData = rates.filter(r => r.id !== rateId);
      
      if (rateToDelete) {
        // Log the rate deletion activity
        logRateActivity(
          { id: user?.id || 'unknown', name: user?.name || 'Unknown' },
          userRole || 'unknown',
          'deleted',
          rateToDelete
        );
      }
      
      setRates(newRateData);
      globalRates = newRateData; // Update global rates
      toast.success('Rate deleted successfully');
    }
  };

  const handleToggleRate = (rateId: string) => {
    const newRateData = rates.map(rate => {
      if (rate.id === rateId) {
        const updatedRate = { ...rate, isActive: !rate.isActive };
        
        // Log the rate status change activity
        logRateActivity(
          { id: user?.id || 'unknown', name: user?.name || 'Unknown' },
          userRole || 'unknown',
          'updated',
          updatedRate,
          [{
            field: 'isActive',
            oldValue: rate.isActive,
            newValue: !rate.isActive
          }]
        );
        
        return updatedRate;
      }
      return rate;
    });
    setRates(newRateData);
    globalRates = newRateData; // Update global rates
    toast.success('Rate status updated successfully');
  };

  if (userRole !== 'super_admin' && userRole !== 'admin' && userRole !== 'gp') {
    return (
      <div className="p-4 lg:p-8">
        <Card>
          <CardContent className="text-center py-12">
            <DollarSign className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Access Restricted</h3>
            <p className="text-gray-600">You don't have permission to access rate information.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const getRateTypeColor = (type: string) => {
    switch (type) {
      case 'hourly': return 'bg-blue-100 text-blue-800';
      case 'session': return 'bg-green-100 text-green-800';
      case 'daily': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-4 lg:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Rate Management</h1>
          <p className="text-gray-600 mt-1">
            {userRole === 'gp' ? 'View your personal rate information' : 'Manage staff rates and compensation'}
          </p>
        </div>
        {canEditRates && (
          <Button onClick={handleAddRate}>
            <Plus className="h-4 w-4 mr-2" />
            Add Rate
          </Button>
        )}
      </div>

      {/* Notice for GPs */}
      {userRole === 'gp' && (
        <Card className="border-blue-200 bg-blue-50">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-blue-600" />
              <p className="text-blue-800">
                You can view your personal rate information here. Default system rates are not visible to maintain confidentiality.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-center md:space-x-4 space-y-4 md:space-y-0">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search rates by employee, location, or team..."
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

      {/* Rate Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredRates.map((rate) => (
          <Card key={rate.id} className={`${!rate.isActive ? 'opacity-60' : ''} ${rate.isDefault ? 'border-orange-200 bg-orange-50' : ''}`}>
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg flex items-center space-x-2">
                    <DollarSign className="h-5 w-5 text-blue-600" />
                    <span>
                      {rate.employeeName ? `${rate.employeeName}` : 
                       rate.location ? `${rate.location}` : 
                       `Default ${rate.role}`}
                    </span>
                  </CardTitle>
                  <CardDescription className="flex items-center space-x-2 mt-1">
                    <Badge variant="outline" className={getRateTypeColor(rate.rateType)}>
                      {rate.rateType}
                    </Badge>
                    <Badge variant="outline">
                      {rate.role}
                    </Badge>
                    {rate.isDefault && (
                      <Badge variant="secondary">Default</Badge>
                    )}
                    {!rate.isActive && (
                      <Badge variant="destructive">Inactive</Badge>
                    )}
                  </CardDescription>
                </div>
                
                {canEditRates && (
                  <div className="flex items-center space-x-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEditRate(rate)}
                      className="h-8 w-8 p-0"
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteRate(rate.id)}
                      className="h-8 w-8 p-0 text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Rate Details */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Day Rate:</span>
                    <span className="font-medium">£{rate.dayRate}/day</span>
                  </div>
                  {rate.sessionRate && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Session Rate:</span>
                      <span className="font-medium">£{rate.sessionRate}/session</span>
                    </div>
                  )}
                  {rate.hourlyRate && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Hourly Rate:</span>
                      <span className="font-medium">£{rate.hourlyRate}/hr</span>
                    </div>
                  )}
                </div>
                <div className="space-y-2">
                  {rate.newReceptionRate && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">New Reception:</span>
                      <span className="font-medium">£{rate.newReceptionRate}/hr</span>
                    </div>
                  )}
                  {rate.bankHolidayRate && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Bank Holiday:</span>
                      <span className="font-medium">£{rate.bankHolidayRate}/hr</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Location and Team Info */}
              {(rate.location || rate.team) && (
                <div className="pt-3 border-t border-gray-200">
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    {rate.location && (
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4" />
                        <span>{rate.location}</span>
                      </div>
                    )}
                    {rate.team && (
                      <div className="flex items-center space-x-1">
                        <Users className="h-4 w-4" />
                        <span>{rate.team}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Effective From */}
              <div className="flex items-center text-sm text-gray-600">
                <Clock className="h-4 w-4 mr-2" />
                <span>Effective from: {new Date(rate.effectiveFrom).toLocaleDateString()}</span>
              </div>

              {/* Notes */}
              {rate.notes && (
                <div className="pt-2 border-t border-gray-200">
                  <p className="text-sm text-gray-600">{rate.notes}</p>
                </div>
              )}

              {/* Quick Actions */}
              {canEditRates && (
                <div className="pt-3 border-t border-gray-200 flex items-center justify-between">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleToggleRate(rate.id)}
                    className={rate.isActive ? 'text-red-600 hover:text-red-700' : 'text-green-600 hover:text-green-700'}
                  >
                    {rate.isActive ? 'Deactivate' : 'Activate'}
                  </Button>
                  <div className="text-xs text-gray-500">
                    Updated: {new Date().toLocaleDateString()}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredRates.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <DollarSign className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No rates found</h3>
            <p className="text-gray-600 mb-4">
              {searchTerm || selectedRole !== 'all' 
                ? 'Try adjusting your search filters'
                : userRole === 'gp' 
                ? 'You don\'t have any personal rates assigned yet'
                : 'No rates have been created yet'
              }
            </p>
            {canEditRates && (
              <Button onClick={handleAddRate}>
                <Plus className="h-4 w-4 mr-2" />
                Add Rate
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      {/* Rate Modal */}
      <RateModal
        isOpen={showAddRate}
        onClose={() => {
          setShowAddRate(false);
          setEditingRate(null);
        }}
        rate={editingRate}
        onSave={handleSaveRate}
      />
    </div>
  );
}