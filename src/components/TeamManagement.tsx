import React, { useState } from 'react';
import { useAuth } from './AuthProvider';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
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

const Users = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
    <circle cx="9" cy="7" r="4"></circle>
    <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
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

const Calendar = ({ className }: { className?: string }) => (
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
import { logTeamActivity } from '../utils/activityTracker';
import { SESSION_TYPES, getSessionTypeBadgeColor, type SessionType } from '../utils/constants';

interface TeamMember {
  name: string;
  role: 'GP' | 'ANP' | 'Admin' | 'Manager';
  status: 'Active' | 'Inactive' | 'On Leave';
}

interface Team {
  id: string;
  name: string;
  location: string;
  locationCode: string;
  address: string;
  members: TeamMember[];
  timezone: string;
  mobileRadius: number;
  managers: string[];
}

// Generate team data from locationData with comprehensive validation
const generateTeamData = (): Team[] => {
  if (!Array.isArray(locationData) || locationData.length === 0) {
    console.warn('LocationData is not available or empty');
    return [];
  }

  return locationData
    .filter(location => {
      // Comprehensive data validation
      return location && 
             typeof location === 'object' && 
             location['Team Name'] && 
             typeof location['Team Name'] === 'string' && 
             location['Team Name'].trim() !== '' &&
             location['Location Name'] && 
             typeof location['Location Name'] === 'string' && 
             location['Location Name'].trim() !== '';
    })
    .map((location, index) => {
      // Safe parsing of employees data with validation
      let employees: string[] = [];
      
      if (location.Employees) {
        if (typeof location.Employees === 'string') {
          employees = location.Employees
            .split(';')
            .map(emp => emp.trim())
            .filter(emp => emp.length > 0);
        } else if (Array.isArray(location.Employees)) {
          employees = location.Employees
            .filter(emp => typeof emp === 'string' && emp.trim().length > 0)
            .map(emp => emp.trim());
        }
      }
      
      const members: TeamMember[] = employees.map(emp => ({
        name: emp,
        role: Math.random() > 0.7 ? 'GP' : Math.random() > 0.5 ? 'ANP' : 'Admin',
        status: Math.random() > 0.1 ? 'Active' : Math.random() > 0.5 ? 'On Leave' : 'Inactive'
      }));

      // Safe parsing of managers data
      let managers: string[] = [];
      if (location.Managers) {
        if (typeof location.Managers === 'string') {
          managers = location.Managers
            .split(';')
            .map(m => m.trim())
            .filter(m => m.length > 0);
        } else if (Array.isArray(location.Managers)) {
          managers = location.Managers
            .filter(m => typeof m === 'string' && m.trim().length > 0)
            .map(m => m.trim());
        }
      }

      // Safe parsing of mobile radius with validation
      let mobileRadius = 100; // default value
      if (location['Mobile login radius']) {
        const radius = typeof location['Mobile login radius'] === 'number' 
          ? location['Mobile login radius']
          : parseInt(location['Mobile login radius'], 10);
        
        if (!isNaN(radius) && radius > 0) {
          mobileRadius = radius;
        }
      }

      return {
        id: `team_${index + 1}`,
        name: location['Team Name'].trim(),
        location: location['Location Name'].trim(),
        locationCode: (location['Location Code'] && typeof location['Location Code'] === 'string') 
          ? location['Location Code'].trim() 
          : `${location['Team Name'].substring(0, 3).toUpperCase()}${index + 1}`,
        address: (location['Location Address'] && typeof location['Location Address'] === 'string') 
          ? location['Location Address'].trim() 
          : 'No address provided',
        members,
        timezone: (location.Timezone && typeof location.Timezone === 'string') 
          ? location.Timezone.trim() 
          : 'Europe/London',
        mobileRadius,
        managers
      };
    });
};

export default function TeamManagement() {
  const { userRole, user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);
  const [showAddMember, setShowAddMember] = useState(false);
  const [showEditTeam, setShowEditTeam] = useState(false);
  const [showDeleteMember, setShowDeleteMember] = useState(false);
  const [showCreateTeam, setShowCreateTeam] = useState(false);
  const [memberToDelete, setMemberToDelete] = useState<TeamMember | null>(null);
  const [teamForm, setTeamForm] = useState({
    name: '',
    location: '',
    locationCode: '',
    address: '',
    timezone: 'Europe/London',
    mobileRadius: 50
  });
  const [memberForm, setMemberForm] = useState({
    name: '',
    role: 'GP' as TeamMember['role'],
    status: 'Active' as TeamMember['status']
  });

  const [teams, setTeams] = useState(generateTeamData());

  // Get unique locations for filter
  const uniqueLocations = [...new Set(teams.map(team => team.location))];

  // Filter teams
  const filteredTeams = teams.filter(team => {
    const matchesSearch = team.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         team.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = selectedLocation === 'all' || team.location === selectedLocation;
    return matchesSearch && matchesLocation;
  });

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

  // Team Management Functions
  const handleCreateTeam = () => {
    if (!teamForm.name.trim() || !teamForm.location.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    const newTeam: Team = {
      id: `team_${Date.now()}`,
      name: teamForm.name.trim(),
      location: teamForm.location.trim(),
      locationCode: teamForm.locationCode.trim() || `${teamForm.name.substring(0, 3).toUpperCase()}${Math.floor(Math.random() * 100)}`,
      address: teamForm.address.trim(),
      members: [],
      timezone: teamForm.timezone,
      mobileRadius: teamForm.mobileRadius,
      managers: []
    };

    setTeams([...teams, newTeam]);
    setTeamForm({ 
      name: '', 
      location: '', 
      locationCode: '', 
      address: '', 
      timezone: 'Europe/London', 
      mobileRadius: 50 
    });
    setShowCreateTeam(false);
    toast.success('Team created successfully');
  };

  const handleEditTeam = () => {
    if (!selectedTeam || !teamForm.name.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    const updatedTeam = {
      ...selectedTeam,
      name: teamForm.name.trim(),
      location: teamForm.location.trim(),
      locationCode: teamForm.locationCode.trim(),
      address: teamForm.address.trim(),
      timezone: teamForm.timezone,
      mobileRadius: teamForm.mobileRadius
    };

    const updatedTeams = teams.map(team => 
      team.id === selectedTeam.id ? updatedTeam : team
    );

    setTeams(updatedTeams);
    setSelectedTeam(updatedTeam);
    setTeamForm({ 
      name: '', 
      location: '', 
      locationCode: '', 
      address: '', 
      timezone: 'Europe/London', 
      mobileRadius: 50 
    });
    setShowEditTeam(false);
    toast.success('Team updated successfully');
  };

  const handleAddMember = () => {
    if (!selectedTeam || !memberForm.name.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    const newMember: TeamMember = {
      name: memberForm.name.trim(),
      role: memberForm.role,
      status: memberForm.status
    };

    const updatedTeam = {
      ...selectedTeam,
      members: [...selectedTeam.members, newMember]
    };

    // Log the team member assignment activity
    logTeamActivity(
      { id: user?.id || 'unknown', name: user?.name || 'Unknown' },
      userRole || 'unknown',
      'assigned',
      updatedTeam,
      [{
        field: 'members',
        oldValue: selectedTeam.members.length,
        newValue: updatedTeam.members.length
      }]
    );

    const updatedTeams = teams.map(team => 
      team.id === selectedTeam.id ? updatedTeam : team
    );

    setTeams(updatedTeams);
    setSelectedTeam(updatedTeam);
    setMemberForm({ name: '', role: 'GP', status: 'Active' });
    setShowAddMember(false);
    toast.success('Team member added successfully');
  };

  const handleDeleteMember = () => {
    if (!selectedTeam || !memberToDelete) return;

    const updatedTeam = {
      ...selectedTeam,
      members: selectedTeam.members.filter(member => member.name !== memberToDelete.name)
    };

    // Log the team member removal activity
    logTeamActivity(
      { id: user?.id || 'unknown', name: user?.name || 'Unknown' },
      userRole || 'unknown',
      'unassigned',
      updatedTeam,
      [{
        field: 'members',
        oldValue: memberToDelete.name,
        newValue: 'removed'
      }]
    );

    const updatedTeams = teams.map(team => 
      team.id === selectedTeam.id ? updatedTeam : team
    );

    setTeams(updatedTeams);
    setSelectedTeam(updatedTeam);
    setMemberToDelete(null);
    setShowDeleteMember(false);
    toast.success('Team member removed successfully');
  };

  const openEditTeam = (team: Team) => {
    setSelectedTeam(team);
    setTeamForm({
      name: team.name,
      location: team.location,
      locationCode: team.locationCode,
      address: team.address,
      timezone: team.timezone,
      mobileRadius: team.mobileRadius
    });
    setShowEditTeam(true);
  };

  const openDeleteMember = (member: TeamMember) => {
    setMemberToDelete(member);
    setShowDeleteMember(true);
  };

  // Get available employees from location data for member selection with validation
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
            <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Access Restricted</h3>
            <p className="text-gray-600">You don't have permission to access team management.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (selectedTeam) {
    return (
      <div className="p-4 lg:p-8">
        <div className="flex items-center justify-between mb-6">
          <Button 
            variant="outline" 
            onClick={() => setSelectedTeam(null)}
          >
            ← Back to Teams
          </Button>
          <div className="flex space-x-2">
            <Button variant="outline" onClick={() => openEditTeam(selectedTeam)}>
              <Edit className="h-4 w-4 mr-2" />
              Edit Team
            </Button>
            <Button onClick={() => setShowAddMember(true)}>
              <UserPlus className="h-4 w-4 mr-2" />
              Add Member
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Team Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="h-5 w-5" />
                <span>{selectedTeam.name}</span>
              </CardTitle>
              <CardDescription>{selectedTeam.location}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-3">
                <Building2 className="h-4 w-4 text-gray-500" />
                <div>
                  <p className="text-sm font-medium">Location Code</p>
                  <Badge variant="outline">{selectedTeam.locationCode}</Badge>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-gray-500 mt-1" />
                <div>
                  <p className="text-sm font-medium">Address</p>
                  <p className="text-sm text-gray-600">{selectedTeam.address}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Clock className="h-4 w-4 text-gray-500" />
                <div>
                  <p className="text-sm font-medium">Timezone</p>
                  <p className="text-sm text-gray-600">{selectedTeam.timezone}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-gray-500" />
                <div>
                  <p className="text-sm font-medium">Mobile Radius</p>
                  <p className="text-sm text-gray-600">{selectedTeam.mobileRadius}m</p>
                </div>
              </div>

              {selectedTeam.managers.length > 0 && (
                <div className="flex items-start space-x-3">
                  <Users className="h-4 w-4 text-gray-500 mt-1" />
                  <div>
                    <p className="text-sm font-medium">Managers</p>
                    <div className="space-y-1">
                      {selectedTeam.managers.map((manager, index) => (
                        <p key={index} className="text-sm text-gray-600">{manager}</p>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Team Members */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Team Members</CardTitle>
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
                        onClick={() => openDeleteMember(member)}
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

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Members</p>
                  <p className="text-2xl font-bold">{selectedTeam.members.length}</p>
                </div>
                <Users className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active</p>
                  <p className="text-2xl font-bold text-green-600">
                    {selectedTeam.members.filter(m => m.status === 'Active').length}
                  </p>
                </div>
                <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center">
                  <div className="h-3 w-3 rounded-full bg-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">GPs</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {selectedTeam.members.filter(m => m.role === 'GP').length}
                  </p>
                </div>
                <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                  <div className="h-3 w-3 rounded-full bg-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">ANPs</p>
                  <p className="text-2xl font-bold text-purple-600">
                    {selectedTeam.members.filter(m => m.role === 'ANP').length}
                  </p>
                </div>
                <div className="h-8 w-8 rounded-full bg-purple-100 flex items-center justify-center">
                  <div className="h-3 w-3 rounded-full bg-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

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
                <Label htmlFor="editTeamLocation">Location</Label>
                <Input
                  id="editTeamLocation"
                  value={teamForm.location}
                  onChange={(e) => setTeamForm({...teamForm, location: e.target.value})}
                  placeholder="Enter location"
                />
              </div>
              <div>
                <Label htmlFor="editTeamLocationCode">Location Code</Label>
                <Input
                  id="editTeamLocationCode"
                  value={teamForm.locationCode}
                  onChange={(e) => setTeamForm({...teamForm, locationCode: e.target.value})}
                  placeholder="Enter location code"
                />
              </div>
              <div>
                <Label htmlFor="editTeamAddress">Address</Label>
                <Textarea
                  id="editTeamAddress"
                  value={teamForm.address}
                  onChange={(e) => setTeamForm({...teamForm, address: e.target.value})}
                  placeholder="Enter address"
                  rows={3}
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

        {/* Delete Member Confirmation */}
        <AlertDialog open={showDeleteMember} onOpenChange={setShowDeleteMember}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Remove Team Member</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to remove "{memberToDelete?.name}" from this team? This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleDeleteMember} className="bg-red-600 hover:bg-red-700">
                Remove Member
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    );
  }

  return (
    <div className="p-4 lg:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Team Management</h1>
          <p className="text-gray-600 mt-1">Manage teams and their members across all locations</p>
        </div>
        <Button onClick={() => setShowCreateTeam(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Create Team
        </Button>
      </div>

      {/* Session Types - Standard Teams */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Standard Session Types (Teams)
          </CardTitle>
          <CardDescription>
            All shifts and rotas are assigned to these standardized session types
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {SESSION_TYPES.map(sessionType => (
              <div 
                key={sessionType}
                className="p-4 border-2 rounded-lg text-center hover:shadow-md transition-shadow"
              >
                <Badge 
                  className={`${getSessionTypeBadgeColor(sessionType)} px-3 py-1.5 text-sm font-medium`}
                >
                  {sessionType}
                </Badge>
                <p className="text-xs text-gray-500 mt-2">Active across all locations</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-center md:space-x-4 space-y-4 md:space-y-0">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search teams by name or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[200px]"
            >
              <option value="all">All Locations</option>
              {uniqueLocations.map(location => (
                <option key={location} value={location}>{location}</option>
              ))}
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Teams Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredTeams.map((team) => (
          <Card key={team.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">{team.name}</CardTitle>
                  <CardDescription className="flex items-center space-x-2 mt-1">
                    <MapPin className="h-4 w-4" />
                    <span>{team.location}</span>
                    <Badge variant="outline">{team.locationCode}</Badge>
                  </CardDescription>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge className="bg-blue-100 text-blue-800">
                    {team.members.length} members
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Member Summary */}
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-2xl font-bold text-green-600">
                      {team.members.filter(m => m.status === 'Active').length}
                    </p>
                    <p className="text-xs text-gray-600">Active</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-blue-600">
                      {team.members.filter(m => m.role === 'GP').length}
                    </p>
                    <p className="text-xs text-gray-600">GPs</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-purple-600">
                      {team.members.filter(m => m.role === 'ANP').length}
                    </p>
                    <p className="text-xs text-gray-600">ANPs</p>
                  </div>
                </div>

                {/* Quick Info */}
                <div className="text-sm text-gray-600 space-y-1">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4" />
                    <span>{team.timezone}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4" />
                    <span>Radius: {team.mobileRadius}m</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex space-x-2 pt-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1"
                    onClick={() => setSelectedTeam(team)}
                  >
                    View Details
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1"
                    onClick={() => openEditTeam(team)}
                  >
                    <Edit className="h-4 w-4 mr-1" />
                    Edit
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredTeams.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No teams found</h3>
            <p className="text-gray-600">Try adjusting your search terms or filters.</p>
          </CardContent>
        </Card>
      )}

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Teams</p>
                <p className="text-2xl font-bold">{teams.length}</p>
              </div>
              <Users className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Locations</p>
                <p className="text-2xl font-bold">{uniqueLocations.length}</p>
              </div>
              <Building2 className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Members</p>
                <p className="text-2xl font-bold">
                  {teams.reduce((sum, team) => sum + team.members.length, 0)}
                </p>
              </div>
              <Users className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Members</p>
                <p className="text-2xl font-bold text-green-600">
                  {teams.reduce((sum, team) => 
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
      </div>

      {/* Create Team Modal */}
      <Dialog open={showCreateTeam} onOpenChange={setShowCreateTeam}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New Team</DialogTitle>
            <DialogDescription>
              Create a new team and assign it to a location
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="createTeamName">Team Name *</Label>
              <Input
                id="createTeamName"
                value={teamForm.name}
                onChange={(e) => setTeamForm({...teamForm, name: e.target.value})}
                placeholder="Enter team name"
              />
            </div>
            <div>
              <Label htmlFor="createTeamLocation">Location *</Label>
              <Select
                value={teamForm.location}
                onValueChange={(value) => setTeamForm({...teamForm, location: value})}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select location" />
                </SelectTrigger>
                <SelectContent>
                  {uniqueLocations.map((location) => (
                    <SelectItem key={location} value={location}>
                      {location}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="createTeamLocationCode">Location Code</Label>
              <Input
                id="createTeamLocationCode"
                value={teamForm.locationCode}
                onChange={(e) => setTeamForm({...teamForm, locationCode: e.target.value})}
                placeholder="Auto-generated if left empty"
              />
            </div>
            <div>
              <Label htmlFor="createTeamAddress">Address</Label>
              <Textarea
                id="createTeamAddress"
                value={teamForm.address}
                onChange={(e) => setTeamForm({...teamForm, address: e.target.value})}
                placeholder="Enter address"
                rows={3}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="createTeamTimezone">Timezone</Label>
                <Select
                  value={teamForm.timezone}
                  onValueChange={(value) => setTeamForm({...teamForm, timezone: value})}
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
                <Label htmlFor="createTeamMobileRadius">Mobile Radius (m)</Label>
                <Input
                  id="createTeamMobileRadius"
                  type="number"
                  value={teamForm.mobileRadius}
                  onChange={(e) => setTeamForm({...teamForm, mobileRadius: parseInt(e.target.value) || 50})}
                  placeholder="50"
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreateTeam(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreateTeam}>
              <Save className="h-4 w-4 mr-2" />
              Create Team
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}