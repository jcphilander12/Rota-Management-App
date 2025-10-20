import React, { useState } from 'react';
import { useAuth } from './AuthProvider';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from './ui/alert-dialog';
import { toast } from './ui/sonner';
// Icons as inline SVG components to avoid external import issues
const Search = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="11" cy="11" r="8"></circle>
    <path d="m21 21-4.35-4.35"></path>
  </svg>
);

const MapPin = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3"></circle>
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

const Eye = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
    <circle cx="12" cy="12" r="3"></circle>
  </svg>
);

const Settings = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="3"></circle>
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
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

const UserPlus = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
    <circle cx="9" cy="7" r="4"></circle>
    <line x1="19" y1="8" x2="19" y2="14"></line>
    <line x1="22" y1="11" x2="16" y2="11"></line>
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
import { locationData, allEmployees } from '../data/locationData';
import { logLocationActivity } from '../utils/activityTracker';

interface TeamMember {
  id: string;
  name: string;
  role: 'GP' | 'ANP' | 'Admin' | 'Manager';
  status: 'Active' | 'Inactive' | 'On Leave';
  email?: string;
}

interface Team {
  id: string;
  name: string;
  description?: string;
  members: TeamMember[];
  lead?: string;
  created: string;
  lastModified: string;
}

interface LocationDetails {
  id: string;
  name: string;
  code: string;
  address: string;
  timezone: string;
  mobileRadius: number;
  teams: Team[];
  totalStaff: number;
  managers: string[];
  tags: string[];
  costCentre: string;
  publicHolidayRegion: string;
  requiredQualifications: string;
}

// Transform locationData into grouped location details with comprehensive validation
const generateLocationDetails = (): LocationDetails[] => {
  if (!Array.isArray(locationData) || locationData.length === 0) {
    console.warn('LocationData is not available or empty');
    return [];
  }

  const locationMap = new Map<string, LocationDetails>();

  locationData.forEach((item, index) => {
    // Comprehensive data validation
    if (!item || typeof item !== 'object') {
      console.warn(`Invalid location data at index ${index}:`, item);
      return;
    }

    const locationName = item['Location Name'];
    if (!locationName || typeof locationName !== 'string' || locationName.trim() === '') {
      console.warn(`Invalid location name at index ${index}:`, locationName);
      return;
    }
    
    if (!locationMap.has(locationName)) {
      // Safe parsing of mobile radius
      let mobileRadius = 100; // default value
      if (item['Mobile login radius']) {
        const radius = typeof item['Mobile login radius'] === 'number' 
          ? item['Mobile login radius']
          : parseInt(item['Mobile login radius'], 10);
        
        if (!isNaN(radius) && radius > 0) {
          mobileRadius = radius;
        }
      }

      // Safe parsing of managers
      let managers: string[] = [];
      if (item.Managers) {
        if (typeof item.Managers === 'string') {
          managers = item.Managers.split(';').map(m => m.trim()).filter(m => m.length > 0);
        } else if (Array.isArray(item.Managers)) {
          managers = item.Managers.filter(m => typeof m === 'string' && m.trim().length > 0).map(m => m.trim());
        }
      }

      // Safe parsing of tags
      let tags: string[] = [];
      if (item['Associated Tags']) {
        if (typeof item['Associated Tags'] === 'string') {
          tags = item['Associated Tags'].split(';').map(t => t.trim()).filter(t => t.length > 0);
        } else if (Array.isArray(item['Associated Tags'])) {
          tags = item['Associated Tags'].filter(t => typeof t === 'string' && t.trim().length > 0).map(t => t.trim());
        }
      }

      locationMap.set(locationName, {
        id: `loc_${index + 1}`,
        name: locationName.trim(),
        code: (item['Location Code'] && typeof item['Location Code'] === 'string') 
          ? item['Location Code'].trim() 
          : `LOC${index + 1}`,
        address: (item['Location Address'] && typeof item['Location Address'] === 'string') 
          ? item['Location Address'].trim() 
          : 'No address provided',
        timezone: (item.Timezone && typeof item.Timezone === 'string') 
          ? item.Timezone.trim() 
          : 'Europe/London',
        mobileRadius,
        teams: [],
        totalStaff: 0,
        managers,
        tags,
        costCentre: (item['Cost Centre'] && typeof item['Cost Centre'] === 'string') 
          ? item['Cost Centre'].trim() 
          : '',
        publicHolidayRegion: (item['Public Holiday region'] && typeof item['Public Holiday region'] === 'string') 
          ? item['Public Holiday region'].trim() 
          : '',
        requiredQualifications: (item['Required Qualifications'] && typeof item['Required Qualifications'] === 'string') 
          ? item['Required Qualifications'].trim() 
          : ''
      });
    }

    const location = locationMap.get(locationName)!;
    
    // Safe parsing of employees
    let employees: string[] = [];
    if (item.Employees) {
      if (typeof item.Employees === 'string') {
        employees = item.Employees.split(';').map(emp => emp.trim()).filter(emp => emp.length > 0);
      } else if (Array.isArray(item.Employees)) {
        employees = item.Employees.filter(emp => typeof emp === 'string' && emp.trim().length > 0).map(emp => emp.trim());
      }
    }
    
    // Create team members with validation
    const members: TeamMember[] = employees.map((emp, empIndex) => ({
      id: `member_${index}_${empIndex}`,
      name: emp,
      role: Math.random() > 0.7 ? 'GP' : Math.random() > 0.5 ? 'ANP' : 'Admin',
      status: Math.random() > 0.1 ? 'Active' : Math.random() > 0.5 ? 'On Leave' : 'Inactive'
    }));

    // Safe team name validation
    const teamName = (item['Team Name'] && typeof item['Team Name'] === 'string') 
      ? item['Team Name'].trim() 
      : `Team ${index + 1}`;

    location.teams.push({
      id: `team_${index + 1}`,
      name: teamName,
      description: `Medical team for ${teamName}`,
      members,
      lead: members.find(m => m.role === 'Manager')?.name || members[0]?.name,
      created: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
      lastModified: new Date().toISOString()
    });
    
    // Add unique staff to total count with validation
    const existingStaff = new Set(
      locationData
        .filter(l => l && l['Location Name'] === locationName)
        .flatMap(l => {
          if (!l.Employees) return [];
          if (typeof l.Employees === 'string') {
            return l.Employees.split(';').map(emp => emp.trim()).filter(emp => emp.length > 0);
          } else if (Array.isArray(l.Employees)) {
            return l.Employees.filter(emp => typeof emp === 'string' && emp.trim().length > 0).map(emp => emp.trim());
          }
          return [];
        })
    );
    location.totalStaff = existingStaff.size;
  });

  return Array.from(locationMap.values());
};

export default function LocationManagement() {
  const { userRole, user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocation, setSelectedLocation] = useState<LocationDetails | null>(null);
  const [showAddLocation, setShowAddLocation] = useState(false);
  const [showEditLocation, setShowEditLocation] = useState(false);
  const [editingLocation, setEditingLocation] = useState<LocationDetails | null>(null);
  const [showAddTeam, setShowAddTeam] = useState(false);
  const [showEditTeam, setShowEditTeam] = useState(false);
  const [showDeleteTeam, setShowDeleteTeam] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);
  const [showAddMember, setShowAddMember] = useState(false);
  
  // Location form state
  const [locationForm, setLocationForm] = useState({
    name: '',
    code: '',
    address: '',
    timezone: 'Europe/London',
    mobileRadius: 50,
    costCentre: '',
    publicHolidayRegion: '',
    requiredQualifications: '',
    managers: '',
    tags: ''
  });

  // Teams for new location
  const [locationTeams, setLocationTeams] = useState<Array<{
    id: string;
    name: string;
    description: string;
    lead: string;
  }>>([]);
  const [currentTeam, setCurrentTeam] = useState({
    name: '',
    description: '',
    lead: ''
  });
  
  const [teamForm, setTeamForm] = useState({
    name: '',
    description: '',
    lead: ''
  });
  const [memberForm, setMemberForm] = useState({
    name: '',
    role: 'GP' as TeamMember['role'],
    status: 'Active' as TeamMember['status'],
    email: ''
  });

  const [locations, setLocations] = useState(generateLocationDetails());

  // Filter locations
  const filteredLocations = locations.filter(location =>
    location.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    location.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    location.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const canEditLocations = userRole === 'super_admin' || userRole === 'admin';
  const isSuperAdmin = userRole === 'super_admin';

  // Utility functions
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Inactive': return 'bg-red-100 text-red-800';
      case 'On Leave': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'GP': return 'bg-blue-100 text-blue-800';
      case 'ANP': return 'bg-purple-100 text-purple-800';
      case 'Admin': return 'bg-gray-100 text-gray-800';
      case 'Manager': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // Team management for new location
  const addTeamToLocation = () => {
    if (!currentTeam.name.trim()) {
      toast.error('Please enter a team name');
      return;
    }

    const newTeam = {
      id: `temp_team_${Date.now()}`,
      name: currentTeam.name.trim(),
      description: currentTeam.description.trim(),
      lead: currentTeam.lead.trim()
    };

    setLocationTeams([...locationTeams, newTeam]);
    setCurrentTeam({ name: '', description: '', lead: '' });
    toast.success('Team added to location');
  };

  const removeTeamFromLocation = (teamId: string) => {
    setLocationTeams(locationTeams.filter(team => team.id !== teamId));
    toast.success('Team removed');
  };

  const updateLocationTeam = (teamId: string, field: string, value: string) => {
    setLocationTeams(locationTeams.map(team => 
      team.id === teamId ? { ...team, [field]: value } : team
    ));
  };

  // Location Management Functions
  const handleAddLocation = () => {
    if (!locationForm.name.trim() || !locationForm.address.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    // Create teams for the new location
    const createdTeams: Team[] = locationTeams.map((team, index) => ({
      id: `team_${Date.now()}_${index}`,
      name: team.name,
      description: team.description || `Team for ${locationForm.name.trim()}`,
      members: [],
      lead: team.lead || undefined,
      created: new Date().toISOString(),
      lastModified: new Date().toISOString()
    }));

    const newLocation: LocationDetails = {
      id: `loc_${Date.now()}`,
      name: locationForm.name.trim(),
      code: locationForm.code.trim() || `${locationForm.name.substring(0, 3).toUpperCase()}${Math.floor(Math.random() * 100)}`,
      address: locationForm.address.trim(),
      timezone: locationForm.timezone,
      mobileRadius: locationForm.mobileRadius,
      teams: createdTeams,
      totalStaff: 0,
      managers: locationForm.managers ? locationForm.managers.split(';').filter(m => m.trim()) : [],
      tags: locationForm.tags ? locationForm.tags.split(';').filter(t => t.trim()) : [],
      costCentre: locationForm.costCentre.trim(),
      publicHolidayRegion: locationForm.publicHolidayRegion.trim(),
      requiredQualifications: locationForm.requiredQualifications.trim()
    };

    setLocations([...locations, newLocation]);
    
    // Log the location creation activity
    logLocationActivity(
      { id: user?.id || 'unknown', name: user?.name || 'Unknown' },
      userRole || 'unknown',
      'created',
      newLocation
    );
    
    // Reset forms
    setLocationForm({
      name: '',
      code: '',
      address: '',
      timezone: 'Europe/London',
      mobileRadius: 50,
      costCentre: '',
      publicHolidayRegion: '',
      requiredQualifications: '',
      managers: '',
      tags: ''
    });
    setLocationTeams([]);
    setCurrentTeam({ name: '', description: '', lead: '' });
    setShowAddLocation(false);
    
    const teamCount = createdTeams.length;
    toast.success(`Location added successfully${teamCount > 0 ? ` with ${teamCount} team${teamCount > 1 ? 's' : ''}` : ''}`);
  };

  // Edit Location Functions
  const openEditLocation = (location: LocationDetails) => {
    setEditingLocation(location);
    setLocationForm({
      name: location.name,
      code: location.code,
      address: location.address,
      timezone: location.timezone,
      mobileRadius: location.mobileRadius,
      costCentre: location.costCentre,
      publicHolidayRegion: location.publicHolidayRegion,
      requiredQualifications: location.requiredQualifications,
      managers: location.managers.join('; '),
      tags: location.tags.join('; ')
    });
    setShowEditLocation(true);
  };

  const handleEditLocation = () => {
    if (!editingLocation || !locationForm.name.trim() || !locationForm.address.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    const updatedLocation: LocationDetails = {
      ...editingLocation,
      name: locationForm.name.trim(),
      code: locationForm.code.trim() || editingLocation.code,
      address: locationForm.address.trim(),
      timezone: locationForm.timezone,
      mobileRadius: locationForm.mobileRadius,
      managers: locationForm.managers ? locationForm.managers.split(';').filter(m => m.trim()) : [],
      tags: locationForm.tags ? locationForm.tags.split(';').filter(t => t.trim()) : [],
      costCentre: locationForm.costCentre.trim(),
      publicHolidayRegion: locationForm.publicHolidayRegion.trim(),
      requiredQualifications: locationForm.requiredQualifications.trim()
    };

    const updatedLocations = locations.map(loc => 
      loc.id === editingLocation.id ? updatedLocation : loc
    );

    setLocations(updatedLocations);
    
    // Update selectedLocation if it's the same as the one being edited
    if (selectedLocation && selectedLocation.id === editingLocation.id) {
      setSelectedLocation(updatedLocation);
    }
    
    // Reset forms
    setLocationForm({
      name: '',
      code: '',
      address: '',
      timezone: 'Europe/London',
      mobileRadius: 50,
      costCentre: '',
      publicHolidayRegion: '',
      requiredQualifications: '',
      managers: '',
      tags: ''
    });
    setEditingLocation(null);
    setShowEditLocation(false);
    
    toast.success('Location updated successfully');
  };

  // Team Management Functions
  const handleAddTeam = () => {
    if (!selectedLocation || !teamForm.name.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    const newTeam: Team = {
      id: `team_${Date.now()}`,
      name: teamForm.name.trim(),
      description: teamForm.description.trim(),
      members: [],
      lead: teamForm.lead.trim() || undefined,
      created: new Date().toISOString(),
      lastModified: new Date().toISOString()
    };

    const updatedLocations = locations.map(loc => {
      if (loc.id === selectedLocation.id) {
        return {
          ...loc,
          teams: [...loc.teams, newTeam]
        };
      }
      return loc;
    });

    setLocations(updatedLocations);
    setSelectedLocation({
      ...selectedLocation,
      teams: [...selectedLocation.teams, newTeam]
    });
    
    setTeamForm({ name: '', description: '', lead: '' });
    setShowAddTeam(false);
    toast.success('Team added successfully');
  };

  const handleEditTeam = () => {
    if (!selectedLocation || !selectedTeam || !teamForm.name.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    const updatedTeam: Team = {
      ...selectedTeam,
      name: teamForm.name.trim(),
      description: teamForm.description.trim(),
      lead: teamForm.lead.trim() || undefined,
      lastModified: new Date().toISOString()
    };

    const updatedLocations = locations.map(loc => {
      if (loc.id === selectedLocation.id) {
        return {
          ...loc,
          teams: loc.teams.map(team => 
            team.id === selectedTeam.id ? updatedTeam : team
          )
        };
      }
      return loc;
    });

    setLocations(updatedLocations);
    setSelectedLocation({
      ...selectedLocation,
      teams: selectedLocation.teams.map(team => 
        team.id === selectedTeam.id ? updatedTeam : team
      )
    });
    
    setTeamForm({ name: '', description: '', lead: '' });
    setSelectedTeam(null);
    setShowEditTeam(false);
    toast.success('Team updated successfully');
  };

  const handleDeleteTeam = () => {
    if (!selectedLocation || !selectedTeam) return;

    const updatedLocations = locations.map(loc => {
      if (loc.id === selectedLocation.id) {
        return {
          ...loc,
          teams: loc.teams.filter(team => team.id !== selectedTeam.id),
          totalStaff: loc.totalStaff - selectedTeam.members.length
        };
      }
      return loc;
    });

    setLocations(updatedLocations);
    setSelectedLocation({
      ...selectedLocation,
      teams: selectedLocation.teams.filter(team => team.id !== selectedTeam.id),
      totalStaff: selectedLocation.totalStaff - selectedTeam.members.length
    });
    
    setSelectedTeam(null);
    setShowDeleteTeam(false);
    toast.success('Team deleted successfully');
  };

  const handleAddMember = () => {
    if (!selectedTeam || !memberForm.name.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    const newMember: TeamMember = {
      id: `member_${Date.now()}`,
      name: memberForm.name.trim(),
      role: memberForm.role,
      status: memberForm.status,
      email: memberForm.email.trim() || undefined
    };

    const updatedTeam = {
      ...selectedTeam,
      members: [...selectedTeam.members, newMember],
      lastModified: new Date().toISOString()
    };

    const updatedLocations = locations.map(loc => {
      if (loc.id === selectedLocation?.id) {
        return {
          ...loc,
          teams: loc.teams.map(team => 
            team.id === selectedTeam.id ? updatedTeam : team
          ),
          totalStaff: loc.totalStaff + 1
        };
      }
      return loc;
    });

    setLocations(updatedLocations);
    if (selectedLocation) {
      setSelectedLocation({
        ...selectedLocation,
        teams: selectedLocation.teams.map(team => 
          team.id === selectedTeam.id ? updatedTeam : team
        ),
        totalStaff: selectedLocation.totalStaff + 1
      });
    }
    
    setMemberForm({ name: '', role: 'GP', status: 'Active', email: '' });
    setShowAddMember(false);
    toast.success('Team member added successfully');
  };

  const handleRemoveMember = (memberId: string) => {
    if (!selectedTeam) return;

    const updatedTeam = {
      ...selectedTeam,
      members: selectedTeam.members.filter(member => member.id !== memberId),
      lastModified: new Date().toISOString()
    };

    const updatedLocations = locations.map(loc => {
      if (loc.id === selectedLocation?.id) {
        return {
          ...loc,
          teams: loc.teams.map(team => 
            team.id === selectedTeam.id ? updatedTeam : team
          ),
          totalStaff: loc.totalStaff - 1
        };
      }
      return loc;
    });

    setLocations(updatedLocations);
    if (selectedLocation) {
      setSelectedLocation({
        ...selectedLocation,
        teams: selectedLocation.teams.map(team => 
          team.id === selectedTeam.id ? updatedTeam : team
        ),
        totalStaff: selectedLocation.totalStaff - 1
      });
    }
    
    toast.success('Team member removed successfully');
  };

  const openEditTeam = (team: Team) => {
    setSelectedTeam(team);
    setTeamForm({
      name: team.name,
      description: team.description || '',
      lead: team.lead || ''
    });
    setShowEditTeam(true);
  };

  const openDeleteTeam = (team: Team) => {
    setSelectedTeam(team);
    setShowDeleteTeam(true);
  };

  // Get available employees for member selection with validation
  const getAvailableEmployees = () => {
    // Validate allEmployees array
    const validEmployees = Array.isArray(allEmployees) 
      ? allEmployees.filter(employee => employee && typeof employee === 'string' && employee.trim() !== '')
      : [];
    
    if (!selectedTeam) return validEmployees;
    
    // Get employees already assigned to the current team
    const assignedEmployees = selectedTeam.members.map(member => member.name);
    
    // Filter out already assigned employees and return available ones
    return validEmployees.filter(employee => !assignedEmployees.includes(employee));
  };

  if (userRole !== 'super_admin' && userRole !== 'admin') {
    return (
      <div className="p-4 lg:p-8">
        <Card>
          <CardContent className="text-center py-12">
            <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Access Restricted</h3>
            <p className="text-gray-600">You don't have permission to access location management.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (selectedLocation) {
    return (
      <div className="p-4 lg:p-8">
        <div className="flex items-center justify-between mb-6">
          <Button 
            variant="outline" 
            onClick={() => setSelectedLocation(null)}
          >
            ← Back to Locations
          </Button>
          {canEditLocations && (
            <div className="flex space-x-2">
              <Button 
                variant="outline"
                onClick={() => openEditLocation(selectedLocation)}
              >
                <Edit className="h-4 w-4 mr-2" />
                Edit Location
              </Button>
              <Button variant="outline">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Location Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Building2 className="h-5 w-5" />
                <span>{selectedLocation.name}</span>
              </CardTitle>
              <CardDescription>
                <Badge variant="outline">{selectedLocation.code}</Badge>
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-gray-500 mt-1" />
                <div>
                  <p className="text-sm font-medium">Address</p>
                  <p className="text-sm text-gray-600">{selectedLocation.address}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Clock className="h-4 w-4 text-gray-500" />
                <div>
                  <p className="text-sm font-medium">Timezone</p>
                  <p className="text-sm text-gray-600">{selectedLocation.timezone}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-gray-500" />
                <div>
                  <p className="text-sm font-medium">Mobile Login Radius</p>
                  <p className="text-sm text-gray-600">{selectedLocation.mobileRadius}m</p>
                </div>
              </div>

              {selectedLocation.costCentre && (
                <div className="flex items-center space-x-3">
                  <Building2 className="h-4 w-4 text-gray-500" />
                  <div>
                    <p className="text-sm font-medium">Cost Centre</p>
                    <p className="text-sm text-gray-600">{selectedLocation.costCentre}</p>
                  </div>
                </div>
              )}

              {selectedLocation.publicHolidayRegion && (
                <div className="flex items-center space-x-3">
                  <MapPin className="h-4 w-4 text-gray-500" />
                  <div>
                    <p className="text-sm font-medium">Holiday Region</p>
                    <p className="text-sm text-gray-600">{selectedLocation.publicHolidayRegion}</p>
                  </div>
                </div>
              )}

              {selectedLocation.managers.length > 0 && (
                <div className="flex items-start space-x-3">
                  <Users className="h-4 w-4 text-gray-500 mt-1" />
                  <div>
                    <p className="text-sm font-medium">Managers</p>
                    <div className="space-y-1">
                      {selectedLocation.managers.map((manager, index) => (
                        <p key={index} className="text-sm text-gray-600">{manager}</p>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {selectedLocation.tags.length > 0 && (
                <div>
                  <p className="text-sm font-medium mb-2">Tags</p>
                  <div className="flex flex-wrap gap-1">
                    {selectedLocation.tags.map((tag, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {selectedLocation.requiredQualifications && (
                <div>
                  <p className="text-sm font-medium">Required Qualifications</p>
                  <p className="text-sm text-gray-600">{selectedLocation.requiredQualifications}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Teams */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Teams at this Location</CardTitle>
                  <CardDescription>
                    {selectedLocation.teams.length} team{selectedLocation.teams.length !== 1 ? 's' : ''} • 
                    {selectedLocation.totalStaff} total staff members
                  </CardDescription>
                </div>
                {canEditLocations && (
                  <Button onClick={() => setShowAddTeam(true)}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Team
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {selectedLocation.teams.map((team) => (
                  <div key={team.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <Users className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium">{team.name}</p>
                          <p className="text-sm text-gray-600">
                            {team.members.length} member{team.members.length !== 1 ? 's' : ''}
                            {team.lead && ` • Led by ${team.lead}`}
                          </p>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => setSelectedTeam(team)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        {canEditLocations && (
                          <>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => openEditTeam(team)}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => openDeleteTeam(team)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </>
                        )}
                      </div>
                    </div>
                    
                    {team.description && (
                      <p className="text-sm text-gray-600 mb-3">{team.description}</p>
                    )}

                    {/* Team Members Summary */}
                    {team.members.length > 0 && (
                      <div className="grid grid-cols-3 gap-4 text-center text-sm">
                        <div>
                          <p className="font-medium text-green-600">
                            {team.members.filter(m => m.status === 'Active').length}
                          </p>
                          <p className="text-gray-600">Active</p>
                        </div>
                        <div>
                          <p className="font-medium text-blue-600">
                            {team.members.filter(m => m.role === 'GP').length}
                          </p>
                          <p className="text-gray-600">GPs</p>
                        </div>
                        <div>
                          <p className="font-medium text-purple-600">
                            {team.members.filter(m => m.role === 'ANP').length}
                          </p>
                          <p className="text-gray-600">ANPs</p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {selectedLocation.teams.length === 0 && (
                <div className="text-center py-8">
                  <Users className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600">No teams assigned to this location</p>
                  {canEditLocations && (
                    <Button 
                      className="mt-4" 
                      onClick={() => setShowAddTeam(true)}
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Add First Team
                    </Button>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Teams</p>
                  <p className="text-2xl font-bold">{selectedLocation.teams.length}</p>
                </div>
                <Users className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Staff</p>
                  <p className="text-2xl font-bold">
                    {selectedLocation.teams.reduce((sum, team) => sum + team.members.length, 0)}
                  </p>
                </div>
                <Users className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Staff</p>
                  <p className="text-2xl font-bold text-green-600">
                    {selectedLocation.teams.reduce((sum, team) => 
                      sum + team.members.filter(m => m.status === 'Active').length, 0
                    )}
                  </p>
                </div>
                <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center">
                  <div className="h-4 w-4 rounded-full bg-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total GPs</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {selectedLocation.teams.reduce((sum, team) => 
                      sum + team.members.filter(m => m.role === 'GP').length, 0
                    )}
                  </p>
                </div>
                <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                  <div className="h-4 w-4 rounded-full bg-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Team Detail Modal */}
        {selectedTeam && (
          <Dialog open={!!selectedTeam} onOpenChange={() => setSelectedTeam(null)}>
            <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="flex items-center space-x-2">
                  <Users className="h-5 w-5" />
                  <span>{selectedTeam.name}</span>
                </DialogTitle>
                <DialogDescription>
                  Team details and member management for {selectedLocation.name}
                </DialogDescription>
              </DialogHeader>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Team Info */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Team Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="text-sm font-medium">Team Name</Label>
                      <p className="text-sm text-gray-600">{selectedTeam.name}</p>
                    </div>
                    {selectedTeam.description && (
                      <div>
                        <Label className="text-sm font-medium">Description</Label>
                        <p className="text-sm text-gray-600">{selectedTeam.description}</p>
                      </div>
                    )}
                    {selectedTeam.lead && (
                      <div>
                        <Label className="text-sm font-medium">Team Lead</Label>
                        <p className="text-sm text-gray-600">{selectedTeam.lead}</p>
                      </div>
                    )}
                    <div>
                      <Label className="text-sm font-medium">Created</Label>
                      <p className="text-sm text-gray-600">
                        {new Date(selectedTeam.created).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Last Modified</Label>
                      <p className="text-sm text-gray-600">
                        {new Date(selectedTeam.lastModified).toLocaleDateString()}
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Team Members */}
                <Card className="lg:col-span-2">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg">Team Members</CardTitle>
                        <CardDescription>
                          {selectedTeam.members.length} member{selectedTeam.members.length !== 1 ? 's' : ''}
                        </CardDescription>
                      </div>
                      <Button size="sm" onClick={() => setShowAddMember(true)}>
                        <UserPlus className="h-4 w-4 mr-2" />
                        Add Member
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {selectedTeam.members.map((member, index) => (
                        <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center space-x-3">
                            <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                              <Users className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                              <p className="font-medium">{member.name}</p>
                              <div className="flex items-center space-x-2 mt-1">
                                <Badge className={getRoleColor(member.role)}>{member.role}</Badge>
                                <Badge className={getStatusColor(member.status)}>{member.status}</Badge>
                              </div>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleRemoveMember(member.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {selectedTeam.members.length === 0 && (
                      <div className="text-center py-8">
                        <Users className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-gray-600">No team members assigned</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </DialogContent>
          </Dialog>
        )}

        {/* Add Team Modal */}
        <Dialog open={showAddTeam} onOpenChange={setShowAddTeam}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Team</DialogTitle>
              <DialogDescription>
                Create a new team for {selectedLocation.name}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="teamName">Team Name *</Label>
                <Input
                  id="teamName"
                  value={teamForm.name}
                  onChange={(e) => setTeamForm({...teamForm, name: e.target.value})}
                  placeholder="Enter team name"
                />
              </div>
              <div>
                <Label htmlFor="teamDescription">Description</Label>
                <Textarea
                  id="teamDescription"
                  value={teamForm.description}
                  onChange={(e) => setTeamForm({...teamForm, description: e.target.value})}
                  placeholder="Enter team description"
                  rows={3}
                />
              </div>
              <div>
                <Label htmlFor="teamLead">Team Lead</Label>
                <Input
                  id="teamLead"
                  value={teamForm.lead}
                  onChange={(e) => setTeamForm({...teamForm, lead: e.target.value})}
                  placeholder="Enter team lead name"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowAddTeam(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddTeam}>
                <Save className="h-4 w-4 mr-2" />
                Add Team
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Edit Team Modal */}
        <Dialog open={showEditTeam} onOpenChange={setShowEditTeam}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit Team</DialogTitle>
              <DialogDescription>
                Update team information for {selectedTeam?.name}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="editTeamName">Team Name *</Label>
                <Input
                  id="editTeamName"
                  value={teamForm.name}
                  onChange={(e) => setTeamForm({...teamForm, name: e.target.value})}
                  placeholder="Enter team name"
                />
              </div>
              <div>
                <Label htmlFor="editTeamDescription">Description</Label>
                <Textarea
                  id="editTeamDescription"
                  value={teamForm.description}
                  onChange={(e) => setTeamForm({...teamForm, description: e.target.value})}
                  placeholder="Enter team description"
                  rows={3}
                />
              </div>
              <div>
                <Label htmlFor="editTeamLead">Team Lead</Label>
                <Input
                  id="editTeamLead"
                  value={teamForm.lead}
                  onChange={(e) => setTeamForm({...teamForm, lead: e.target.value})}
                  placeholder="Enter team lead name"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowEditTeam(false)}>
                Cancel
              </Button>
              <Button onClick={handleEditTeam}>
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Add Member Modal */}
        <Dialog open={showAddMember} onOpenChange={setShowAddMember}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Team Member</DialogTitle>
              <DialogDescription>
                Add a new member to {selectedTeam?.name}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="memberName">Select Employee *</Label>
                <Select
                  value={memberForm.name}
                  onValueChange={(value) => setMemberForm({...memberForm, name: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select an employee" />
                  </SelectTrigger>
                  <SelectContent>
                    {getAvailableEmployees().map((employee) => (
                      <SelectItem key={employee} value={employee}>
                        {employee}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="memberRole">Role</Label>
                <Select
                  value={memberForm.role}
                  onValueChange={(value: TeamMember['role']) => setMemberForm({...memberForm, role: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="GP">GP</SelectItem>
                    <SelectItem value="ANP">ANP</SelectItem>
                    <SelectItem value="Admin">Admin</SelectItem>
                    <SelectItem value="Manager">Manager</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="memberStatus">Status</Label>
                <Select
                  value={memberForm.status}
                  onValueChange={(value: TeamMember['status']) => setMemberForm({...memberForm, status: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Inactive">Inactive</SelectItem>
                    <SelectItem value="On Leave">On Leave</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowAddMember(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddMember}>
                <UserPlus className="h-4 w-4 mr-2" />
                Add Member
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Delete Team Confirmation */}
        <AlertDialog open={showDeleteTeam} onOpenChange={setShowDeleteTeam}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Team</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete "{selectedTeam?.name}"? This action cannot be undone and will remove all team members.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleDeleteTeam} className="bg-red-600 hover:bg-red-700">
                Delete Team
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    );
  }

  // Main locations list view
  return (
    <div className="p-4 lg:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Location Management</h1>
          <p className="text-gray-600 mt-1">Manage locations, teams, and staff across all facilities</p>
        </div>
        {canEditLocations && (
          <Button onClick={() => setShowAddLocation(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Location
          </Button>
        )}
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search locations by name, code, or address..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Locations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredLocations.map((location) => (
          <Card key={location.id} className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">{location.name}</CardTitle>
                  <CardDescription className="flex items-center space-x-2 mt-1">
                    <Badge variant="outline">{location.code}</Badge>
                  </CardDescription>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge className="bg-blue-100 text-blue-800">
                    {location.teams.length} teams
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start space-x-2">
                  <MapPin className="h-4 w-4 text-gray-500 mt-0.5" />
                  <p className="text-sm text-gray-600 line-clamp-2">{location.address}</p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 text-center text-sm">
                  <div>
                    <p className="font-medium text-green-600">{location.totalStaff}</p>
                    <p className="text-gray-600">Total Staff</p>
                  </div>
                  <div>
                    <p className="font-medium text-blue-600">
                      {location.teams.reduce((sum, team) => 
                        sum + team.members.filter(m => m.status === 'Active').length, 0
                      )}
                    </p>
                    <p className="text-gray-600">Active</p>
                  </div>
                  <div>
                    <p className="font-medium text-purple-600">
                      {location.teams.reduce((sum, team) => 
                        sum + team.members.filter(m => m.role === 'GP').length, 0
                      )}
                    </p>
                    <p className="text-gray-600">GPs</p>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setSelectedLocation(location)}
                  >
                    <Eye className="h-4 w-4 mr-1" />
                    View Details
                  </Button>
                  {canEditLocations && (
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => openEditLocation(location)}
                    >
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredLocations.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No locations found</h3>
            <p className="text-gray-600 mb-4">
              {searchTerm ? 'Try adjusting your search terms.' : 'Get started by adding your first location.'}
            </p>
            {canEditLocations && !searchTerm && (
              <Button onClick={() => setShowAddLocation(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Add First Location
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      {/* Add Location Modal */}
      <Dialog open={showAddLocation} onOpenChange={setShowAddLocation}>
        <DialogContent className="max-w-7xl w-[95vw] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add New Location</DialogTitle>
            <DialogDescription>
              Create a new location, configure its settings, and add teams
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Location Details */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Location Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="locationName">Location Name *</Label>
                    <Input
                      id="locationName"
                      value={locationForm.name}
                      onChange={(e) => setLocationForm({...locationForm, name: e.target.value})}
                      placeholder="Enter location name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="locationCode">Location Code</Label>
                    <Input
                      id="locationCode"
                      value={locationForm.code}
                      onChange={(e) => setLocationForm({...locationForm, code: e.target.value})}
                      placeholder="Auto-generated if left empty"
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="locationAddress">Address *</Label>
                  <Textarea
                    id="locationAddress"
                    value={locationForm.address}
                    onChange={(e) => setLocationForm({...locationForm, address: e.target.value})}
                    placeholder="Enter full address"
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="locationTimezone">Timezone</Label>
                    <Select 
                      value={locationForm.timezone}
                      onValueChange={(value) => setLocationForm({...locationForm, timezone: value})}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select timezone" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Europe/London">Europe/London</SelectItem>
                        <SelectItem value="America/New_York">America/New_York</SelectItem>
                        <SelectItem value="America/Los_Angeles">America/Los_Angeles</SelectItem>
                        <SelectItem value="Asia/Tokyo">Asia/Tokyo</SelectItem>
                        <SelectItem value="Australia/Sydney">Australia/Sydney</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="mobileRadius">Mobile Login Radius (m)</Label>
                    <Input
                      id="mobileRadius"
                      type="number"
                      value={locationForm.mobileRadius}
                      onChange={(e) => setLocationForm({...locationForm, mobileRadius: parseInt(e.target.value) || 50})}
                      placeholder="50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="costCentre">Cost Centre</Label>
                    <Input
                      id="costCentre"
                      value={locationForm.costCentre}
                      onChange={(e) => setLocationForm({...locationForm, costCentre: e.target.value})}
                      placeholder="Enter cost centre"
                    />
                  </div>
                  <div>
                    <Label htmlFor="holidayRegion">Holiday Region</Label>
                    <Input
                      id="holidayRegion"
                      value={locationForm.publicHolidayRegion}
                      onChange={(e) => setLocationForm({...locationForm, publicHolidayRegion: e.target.value})}
                      placeholder="Enter holiday region"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="managers">Managers (separate with semicolons)</Label>
                  <Input
                    id="managers"
                    value={locationForm.managers}
                    onChange={(e) => setLocationForm({...locationForm, managers: e.target.value})}
                    placeholder="Manager 1; Manager 2; Manager 3"
                  />
                </div>

                <div>
                  <Label htmlFor="tags">Tags (separate with semicolons)</Label>
                  <Input
                    id="tags"
                    value={locationForm.tags}
                    onChange={(e) => setLocationForm({...locationForm, tags: e.target.value})}
                    placeholder="Prison; High Security; Mental Health"
                  />
                </div>

                <div>
                  <Label htmlFor="qualifications">Required Qualifications</Label>
                  <Textarea
                    id="qualifications"
                    value={locationForm.requiredQualifications}
                    onChange={(e) => setLocationForm({...locationForm, requiredQualifications: e.target.value})}
                    placeholder="Enter required qualifications"
                    rows={2}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Teams Section */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">Teams</CardTitle>
                    <CardDescription>
                      Add teams that will be assigned to this location
                    </CardDescription>
                  </div>
                  <Badge variant="secondary">
                    {locationTeams.length} team{locationTeams.length !== 1 ? 's' : ''}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Add Team Form */}
                <div className="p-4 border rounded-lg bg-gray-50">
                  <Label className="text-sm font-medium mb-3 block">Add New Team</Label>
                  <div className="space-y-3">
                    <Input
                      value={currentTeam.name}
                      onChange={(e) => setCurrentTeam({...currentTeam, name: e.target.value})}
                      placeholder="Team name *"
                    />
                    <Input
                      value={currentTeam.description}
                      onChange={(e) => setCurrentTeam({...currentTeam, description: e.target.value})}
                      placeholder="Team description"
                    />
                    <Input
                      value={currentTeam.lead}
                      onChange={(e) => setCurrentTeam({...currentTeam, lead: e.target.value})}
                      placeholder="Team lead"
                    />
                    <Button 
                      size="sm" 
                      onClick={addTeamToLocation}
                      disabled={!currentTeam.name.trim()}
                      className="w-full"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Add Team
                    </Button>
                  </div>
                </div>

                {/* Teams List */}
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {locationTeams.map((team, index) => (
                    <div key={team.id} className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center">
                            <Users className="h-4 w-4 text-blue-600" />
                          </div>
                          <span className="font-medium">{team.name}</span>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => removeTeamFromLocation(team.id)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                      
                      <div className="space-y-2">
                        <Input
                          value={team.name}
                          onChange={(e) => updateLocationTeam(team.id, 'name', e.target.value)}
                          placeholder="Team name"
                          className="text-sm"
                        />
                        <Input
                          value={team.description}
                          onChange={(e) => updateLocationTeam(team.id, 'description', e.target.value)}
                          placeholder="Team description"
                          className="text-sm"
                        />
                        <Input
                          value={team.lead}
                          onChange={(e) => updateLocationTeam(team.id, 'lead', e.target.value)}
                          placeholder="Team lead"
                          className="text-sm"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {locationTeams.length === 0 && (
                  <div className="text-center py-8">
                    <Users className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">No teams added yet</p>
                    <p className="text-xs text-gray-500">Teams can be added later if needed</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <DialogFooter className="mt-6">
            <Button variant="outline" onClick={() => {
              setShowAddLocation(false);
              setLocationTeams([]);
              setCurrentTeam({ name: '', description: '', lead: '' });
            }}>
              Cancel
            </Button>
            <Button onClick={handleAddLocation}>
              <Save className="h-4 w-4 mr-2" />
              Create Location {locationTeams.length > 0 && `& ${locationTeams.length} Team${locationTeams.length > 1 ? 's' : ''}`}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Location Modal */}
      <Dialog open={showEditLocation} onOpenChange={setShowEditLocation}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Location</DialogTitle>
            <DialogDescription>
              Update location details and settings
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="editLocationName">Location Name *</Label>
                <Input
                  id="editLocationName"
                  value={locationForm.name}
                  onChange={(e) => setLocationForm({...locationForm, name: e.target.value})}
                  placeholder="Enter location name"
                />
              </div>
              <div>
                <Label htmlFor="editLocationCode">Location Code</Label>
                <Input
                  id="editLocationCode"
                  value={locationForm.code}
                  onChange={(e) => setLocationForm({...locationForm, code: e.target.value})}
                  placeholder="Location code"
                />
              </div>
            </div>
            
            <div>
              <Label htmlFor="editLocationAddress">Address *</Label>
              <Textarea
                id="editLocationAddress"
                value={locationForm.address}
                onChange={(e) => setLocationForm({...locationForm, address: e.target.value})}
                placeholder="Enter full address"
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="editLocationTimezone">Timezone</Label>
                <Select 
                  value={locationForm.timezone}
                  onValueChange={(value) => setLocationForm({...locationForm, timezone: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select timezone" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Europe/London">Europe/London</SelectItem>
                    <SelectItem value="America/New_York">America/New_York</SelectItem>
                    <SelectItem value="America/Los_Angeles">America/Los_Angeles</SelectItem>
                    <SelectItem value="Asia/Tokyo">Asia/Tokyo</SelectItem>
                    <SelectItem value="Australia/Sydney">Australia/Sydney</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="editMobileRadius">Mobile Login Radius (m)</Label>
                <Input
                  id="editMobileRadius"
                  type="number"
                  value={locationForm.mobileRadius}
                  onChange={(e) => setLocationForm({...locationForm, mobileRadius: parseInt(e.target.value) || 50})}
                  placeholder="50"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="editCostCentre">Cost Centre</Label>
                <Input
                  id="editCostCentre"
                  value={locationForm.costCentre}
                  onChange={(e) => setLocationForm({...locationForm, costCentre: e.target.value})}
                  placeholder="Enter cost centre"
                />
              </div>
              <div>
                <Label htmlFor="editHolidayRegion">Holiday Region</Label>
                <Input
                  id="editHolidayRegion"
                  value={locationForm.publicHolidayRegion}
                  onChange={(e) => setLocationForm({...locationForm, publicHolidayRegion: e.target.value})}
                  placeholder="Enter holiday region"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="editManagers">Managers (separate with semicolons)</Label>
              <Input
                id="editManagers"
                value={locationForm.managers}
                onChange={(e) => setLocationForm({...locationForm, managers: e.target.value})}
                placeholder="Manager 1; Manager 2; Manager 3"
              />
            </div>

            <div>
              <Label htmlFor="editTags">Tags (separate with semicolons)</Label>
              <Input
                id="editTags"
                value={locationForm.tags}
                onChange={(e) => setLocationForm({...locationForm, tags: e.target.value})}
                placeholder="Prison; High Security; Mental Health"
              />
            </div>

            <div>
              <Label htmlFor="editQualifications">Required Qualifications</Label>
              <Textarea
                id="editQualifications"
                value={locationForm.requiredQualifications}
                onChange={(e) => setLocationForm({...locationForm, requiredQualifications: e.target.value})}
                placeholder="Enter required qualifications"
                rows={2}
              />
            </div>
          </div>

          <DialogFooter className="mt-6">
            <Button variant="outline" onClick={() => {
              setShowEditLocation(false);
              setEditingLocation(null);
              setLocationForm({
                name: '',
                code: '',
                address: '',
                timezone: 'Europe/London',
                mobileRadius: 50,
                costCentre: '',
                publicHolidayRegion: '',
                requiredQualifications: '',
                managers: '',
                tags: ''
              });
            }}>
              Cancel
            </Button>
            <Button onClick={handleEditLocation}>
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}