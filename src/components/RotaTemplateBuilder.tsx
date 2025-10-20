import React, { useState, useEffect } from 'react';
import { useAuth } from './AuthProvider';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner@2.0.3';
import TemplateStatusCard from './TemplateStatusCard';
import { X, Plus, Edit2, Trash2, ArrowLeft, Calendar, Clock, User, MapPin } from 'lucide-react';

import { locationData } from '../data/locationData';
import { logRotaActivity } from '../utils/activityTracker';
import { 
  getWeeklyTemplates, 
  saveWeeklyTemplate, 
  deleteWeeklyTemplate,
  initializeDefaultTemplates
} from '../utils/templateManager';
import { 
  initializeAllLocationTemplates, 
  getTemplateInitializationStatus 
} from '../utils/initializeTemplates';
import {
  generateShiftsFromTemplate,
  saveGeneratedShifts
} from '../utils/shiftGenerator';
import { getRateForSessionType, getRateForEmployee } from './RateManagement';

// Session types with colors
type SessionType = 'GP' | 'IDTS' | 'Remote NR' | 'On-Call' | 'Onsite NR';

interface Session {
  id: string;
  type: SessionType;
  startTime: string;
  endTime: string;
  assignedEmployees: string[];
  notes?: string;
}

interface DaySchedule {
  day: number; // 0 = Monday, 1 = Tuesday, ... 6 = Sunday
  date?: string;
  sessions: Session[];
}

interface WeeklyTemplate {
  id: string;
  location: string;
  name: string;
  description: string;
  weekSchedule: DaySchedule[];
  isActive: boolean;
  createdBy: string;
  createdAt: string;
  lastModified: string;
}

// Old template format for migration
interface OldSessionConfig {
  enabled: boolean;
  startTime: string;
  endTime: string;
  assignedEmployees?: string[];
}

interface OldDaySchedule {
  day: number;
  sessions: {
    AM?: OldSessionConfig;
    PM?: OldSessionConfig;
    Remote?: OldSessionConfig;
  };
}

interface OldWeeklyTemplate {
  id: string;
  location: string;
  name: string;
  description: string;
  weekSchedule: OldDaySchedule[];
  isActive: boolean;
  createdBy: string;
  createdAt: string;
  lastModified: string;
}

// Migration function to convert old templates to new format
function migrateOldTemplate(oldTemplate: OldWeeklyTemplate): WeeklyTemplate {
  const sessionTypeMap: { [key: string]: SessionType } = {
    'AM': 'GP',
    'PM': 'IDTS',
    'Remote': 'Remote NR'
  };

  return {
    ...oldTemplate,
    weekSchedule: oldTemplate.weekSchedule.map(day => ({
      day: day.day,
      sessions: Object.entries(day.sessions)
        .filter(([_, config]) => config?.enabled)
        .map(([type, config]) => ({
          id: `session_${day.day}_${type}_${Date.now()}_${Math.random()}`,
          type: sessionTypeMap[type] || 'GP',
          startTime: config!.startTime,
          endTime: config!.endTime,
          assignedEmployees: config!.assignedEmployees || [],
          notes: ''
        }))
    }))
  };
}

// Check if template is old format
function isOldTemplate(template: any): template is OldWeeklyTemplate {
  return template.weekSchedule && 
         template.weekSchedule[0] && 
         template.weekSchedule[0].sessions &&
         !Array.isArray(template.weekSchedule[0].sessions);
}

const DAY_NAMES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const DAY_NAMES_SHORT = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

// Session type configurations
const SESSION_CONFIG: Record<SessionType, { color: string; bgColor: string; borderColor: string; textColor: string }> = {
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

const DEFAULT_TIMES: Record<SessionType, { startTime: string; endTime: string }> = {
  'GP': { startTime: '08:00', endTime: '17:00' },
  'IDTS': { startTime: '09:00', endTime: '17:00' },
  'Remote NR': { startTime: '09:00', endTime: '17:00' },
  'On-Call': { startTime: '18:00', endTime: '08:00' },
  'Onsite NR': { startTime: '08:00', endTime: '18:00' }
};

// Helper function to get employees for a specific location
const getEmployeesForLocation = (location: string): Array<{ id: string; name: string; role: string }> => {
  const employees: Array<{ id: string; name: string; role: string }> = [];
  const seenNames = new Set<string>();

  // Get employees from location data (teams)
  locationData
    .filter(item => item['Location Name'] === location)
    .forEach(item => {
      const empNames = item.Employees.split(';')
        .map(e => e.trim())
        .filter(e => e && !seenNames.has(e));
      
      empNames.forEach(name => {
        seenNames.add(name);
        employees.push({
          id: `emp_${name.toLowerCase().replace(/\s+/g, '_')}`,
          name: name,
          role: 'GP'
        });
      });
    });

  // Get employees from localStorage (saved employee profiles)
  try {
    const storedEmployees = localStorage.getItem('rota_employees');
    if (storedEmployees) {
      const parsedEmployees = JSON.parse(storedEmployees);
      parsedEmployees
        .filter((emp: any) => 
          emp.locations && 
          Array.isArray(emp.locations) && 
          emp.locations.includes(location) &&
          !seenNames.has(emp.name)
        )
        .forEach((emp: any) => {
          seenNames.add(emp.name);
          employees.push({
            id: emp.id,
            name: emp.name,
            role: emp.role || 'GP'
          });
        });
    }
  } catch (error) {
    console.error('Error loading employees from storage:', error);
  }

  return employees.sort((a, b) => a.name.localeCompare(b.name));
};

// Generate default week schedule
const generateDefaultWeekSchedule = (): DaySchedule[] => {
  return DAY_NAMES.map((_, index) => ({
    day: index,
    sessions: []
  }));
};

export default function RotaTemplateBuilder() {
  const { userRole, user } = useAuth();
  const [templates, setTemplates] = useState<WeeklyTemplate[]>([]);
  const [selectedLocation, setSelectedLocation] = useState<string>('');
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState<WeeklyTemplate | null>(null);
  const [viewingTemplate, setViewingTemplate] = useState<WeeklyTemplate | null>(null);
  const [showNewTemplateDialog, setShowNewTemplateDialog] = useState(false);
  const [newTemplateForm, setNewTemplateForm] = useState({
    name: '',
    location: '',
    description: ''
  });

  // Get unique locations
  const availableLocations = [...new Set(
    (Array.isArray(locationData) ? locationData : [])
      .filter(item => {
        return item && 
               typeof item === 'object' && 
               item['Location Name'] && 
               typeof item['Location Name'] === 'string' && 
               item['Location Name'].trim() !== '';
      })
      .map(item => item['Location Name'].trim())
      .filter(Boolean)
  )];

  const canEditTemplates = userRole === 'super_admin' || userRole === 'admin';

  // Initialize templates
  useEffect(() => {
    initializeDefaultTemplates(availableLocations);
    const loadedTemplates = getWeeklyTemplates();
    
    // Migrate old templates to new format
    const migratedTemplates = loadedTemplates.map((template: any) => {
      if (isOldTemplate(template)) {
        const migrated = migrateOldTemplate(template);
        saveWeeklyTemplate(migrated); // Save the migrated version
        return migrated;
      }
      return template as WeeklyTemplate;
    });
    
    setTemplates(migratedTemplates);
    
    const handleTemplateUpdate = (event: CustomEvent) => {
      const updatedTemplates = event.detail.templates.map((template: any) => {
        if (isOldTemplate(template)) {
          return migrateOldTemplate(template);
        }
        return template as WeeklyTemplate;
      });
      setTemplates(updatedTemplates);
    };
    
    window.addEventListener('weeklyTemplatesUpdated', handleTemplateUpdate as EventListener);
    
    return () => {
      window.removeEventListener('weeklyTemplatesUpdated', handleTemplateUpdate as EventListener);
    };
  }, []);

  const handleCreateTemplate = (location?: string) => {
    // If location is provided, use it; otherwise open dialog
    if (location) {
      setNewTemplateForm({
        name: '',
        location: location,
        description: ''
      });
    } else {
      setNewTemplateForm({
        name: '',
        location: availableLocations[0] || '',
        description: ''
      });
    }
    setShowNewTemplateDialog(true);
  };

  const handleCreateTemplateSubmit = () => {
    if (!newTemplateForm.name.trim()) {
      toast.error('Please enter a template name');
      return;
    }
    
    if (!newTemplateForm.location) {
      toast.error('Please select a location');
      return;
    }

    const newTemplate: WeeklyTemplate = {
      id: `template_${Date.now()}`,
      name: newTemplateForm.name.trim(),
      description: newTemplateForm.description.trim(),
      location: newTemplateForm.location,
      weekSchedule: generateDefaultWeekSchedule(),
      isActive: true,
      createdBy: user?.name || 'Unknown',
      createdAt: new Date().toISOString(),
      lastModified: new Date().toISOString()
    };
    
    setEditingTemplate(newTemplate);
    setViewingTemplate(newTemplate);
    setShowNewTemplateDialog(false);
    setNewTemplateForm({ name: '', location: '', description: '' });
  };

  const handleEditTemplate = (template: WeeklyTemplate) => {
    setEditingTemplate(template);
    setViewingTemplate(template);
  };

  const handleDeleteTemplate = (templateId: string) => {
    if (window.confirm('Are you sure you want to delete this template?')) {
      const template = templates.find(t => t.id === templateId);
      
      deleteWeeklyTemplate(templateId);
      setTemplates(prev => prev.filter(t => t.id !== templateId));
      
      if (template) {
        logRotaActivity(
          { id: user?.id || 'unknown', name: user?.name || 'Unknown' },
          userRole || 'unknown',
          'deleted',
          { ...template, type: 'Weekly Template' }
        );
      }

      toast.success('Template deleted successfully');
    }
  };

  const handleSaveTemplate = (template: WeeklyTemplate) => {
    const now = new Date().toISOString();
    const updatedTemplate = {
      ...template,
      lastModified: now
    };

    saveWeeklyTemplate(updatedTemplate);
    
    setTemplates(prev => {
      const index = prev.findIndex(t => t.id === template.id);
      if (index >= 0) {
        const newTemplates = [...prev];
        newTemplates[index] = updatedTemplate;
        return newTemplates;
      }
      return [...prev, updatedTemplate];
    });
    
    logRotaActivity(
      { id: user?.id || 'unknown', name: user?.name || 'Unknown' },
      userRole || 'unknown',
      editingTemplate && templates.find(t => t.id === editingTemplate.id) ? 'updated' : 'created',
      { ...updatedTemplate, type: 'Weekly Template' }
    );

    toast.success('Template saved successfully');
    setViewingTemplate(updatedTemplate);
    setEditingTemplate(updatedTemplate);
  };

  const handleBackToList = () => {
    setViewingTemplate(null);
    setEditingTemplate(null);
  };

  // Get templates for selected location
  const filteredTemplates = selectedLocation
    ? templates.filter(t => t.location === selectedLocation)
    : templates;

  // Group templates by location
  const templatesByLocation = templates.reduce((acc, template) => {
    if (!acc[template.location]) {
      acc[template.location] = [];
    }
    acc[template.location].push(template);
    return acc;
  }, {} as Record<string, WeeklyTemplate[]>);

  if (userRole !== 'super_admin' && userRole !== 'admin') {
    return (
      <div className="p-4 lg:p-8">
        <Card>
          <CardContent className="text-center py-12">
            <h3>Access Restricted</h3>
            <p className="text-gray-600">You don't have permission to access rota template builder.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  // If viewing/editing a template, show the template editor
  if (viewingTemplate) {
    return (
      <TemplateEditor
        template={viewingTemplate}
        onSave={handleSaveTemplate}
        onBack={handleBackToList}
      />
    );
  }

  return (
    <div className="p-4 lg:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1>Weekly Rota Templates</h1>
          <p className="text-gray-600 mt-1">Create location-specific weekly schedule templates</p>
        </div>
        <div className="flex gap-2">
          <Select value={selectedLocation} onValueChange={setSelectedLocation}>
            <SelectTrigger className="w-64">
              <SelectValue placeholder="Filter by location" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">All Locations</SelectItem>
              {availableLocations.map(location => (
                <SelectItem key={location} value={location}>{location}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {canEditTemplates && (
            <Button onClick={() => handleCreateTemplate()}>
              <Plus className="h-4 w-4 mr-2" />
              New Template
            </Button>
          )}
        </div>
      </div>

      <TemplateStatusCard />

      {/* Templates by Location */}
      <div className="space-y-6">
        {selectedLocation ? (
          <div>
            <h2 className="mb-4">{selectedLocation}</h2>
            {filteredTemplates.length === 0 ? (
              <Card>
                <CardContent className="text-center py-12">
                  <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3>No Templates Found</h3>
                  <p className="text-gray-600 mb-4">Create a weekly template for {selectedLocation}</p>
                  {canEditTemplates && (
                    <Button onClick={() => handleCreateTemplate(selectedLocation)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Create Template
                    </Button>
                  )}
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                {filteredTemplates.map(template => (
                  <TemplateCard
                    key={template.id}
                    template={template}
                    onEdit={handleEditTemplate}
                    onDelete={handleDeleteTemplate}
                    canEdit={canEditTemplates}
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          Object.keys(templatesByLocation).map(location => (
            <div key={location}>
              <div className="flex items-center justify-between mb-3">
                <h2 className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  {location}
                </h2>
                {canEditTemplates && (
                  <Button variant="outline" size="sm" onClick={() => handleCreateTemplate(location)}>
                    <Plus className="h-4 w-4 mr-2" />
                    New Template
                  </Button>
                )}
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                {templatesByLocation[location].map(template => (
                  <TemplateCard
                    key={template.id}
                    template={template}
                    onEdit={handleEditTemplate}
                    onDelete={handleDeleteTemplate}
                    canEdit={canEditTemplates}
                  />
                ))}
              </div>
            </div>
          ))
        )}
      </div>

      {/* New Template Dialog */}
      <Dialog open={showNewTemplateDialog} onOpenChange={setShowNewTemplateDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Create New Weekly Rota Template</DialogTitle>
            <DialogDescription>
              Enter the template details to get started
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="template-name">Template Name *</Label>
              <Input
                id="template-name"
                placeholder="e.g., Standard Week, Holiday Coverage"
                value={newTemplateForm.name}
                onChange={(e) => setNewTemplateForm(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="template-location">Location *</Label>
              <Select
                value={newTemplateForm.location}
                onValueChange={(value) => setNewTemplateForm(prev => ({ ...prev, location: value }))}
              >
                <SelectTrigger id="template-location">
                  <SelectValue placeholder="Select a location" />
                </SelectTrigger>
                <SelectContent>
                  {availableLocations.map(location => (
                    <SelectItem key={location} value={location}>
                      {location}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-sm text-gray-500">
                Select the location this template will be used for
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="template-description">Description (Optional)</Label>
              <Input
                id="template-description"
                placeholder="e.g., Standard Mon-Fri schedule with weekend coverage"
                value={newTemplateForm.description}
                onChange={(e) => setNewTemplateForm(prev => ({ ...prev, description: e.target.value }))}
              />
            </div>
          </div>

          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => {
                setShowNewTemplateDialog(false);
                setNewTemplateForm({ name: '', location: '', description: '' });
              }}
            >
              Cancel
            </Button>
            <Button onClick={handleCreateTemplateSubmit}>
              Create Template
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Template Card Component
function TemplateCard({
  template,
  onEdit,
  onDelete,
  canEdit
}: {
  template: WeeklyTemplate;
  onEdit: (template: WeeklyTemplate) => void;
  onDelete: (id: string) => void;
  canEdit: boolean;
}) {
  // Safely handle sessions as array
  const totalSessions = template.weekSchedule.reduce((count, day) => {
    const sessions = Array.isArray(day.sessions) ? day.sessions : [];
    return count + sessions.length;
  }, 0);
  
  const activeDays = template.weekSchedule.filter(day => {
    const sessions = Array.isArray(day.sessions) ? day.sessions : [];
    return sessions.length > 0;
  }).length;

  const assignedEmployeesSet = new Set<string>();
  template.weekSchedule.forEach(day => {
    const sessions = Array.isArray(day.sessions) ? day.sessions : [];
    sessions.forEach(session => {
      if (session.assignedEmployees) {
        session.assignedEmployees.forEach(empId => assignedEmployeesSet.add(empId));
      }
    });
  });
  const totalAssignedEmployees = assignedEmployeesSet.size;

  return (
    <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => onEdit(template)}>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg">{template.name}</CardTitle>
            <CardDescription className="mt-1">
              {template.description || 'No description'}
            </CardDescription>
          </div>
          {canEdit && (
            <div className="flex gap-1" onClick={(e) => e.stopPropagation()}>
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(template.id);
                }}
              >
                <Trash2 className="h-4 w-4 text-red-600" />
              </Button>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">
            <Calendar className="h-3 w-3 mr-1" />
            {activeDays} days
          </Badge>
          <Badge variant="secondary">
            <Clock className="h-3 w-3 mr-1" />
            {totalSessions} sessions
          </Badge>
          {totalAssignedEmployees > 0 && (
            <Badge variant="secondary" className="bg-green-100 text-green-800">
              <User className="h-3 w-3 mr-1" />
              {totalAssignedEmployees} staff
            </Badge>
          )}
        </div>

        <div className="text-xs text-gray-500">
          Created by {template.createdBy} • {new Date(template.createdAt).toLocaleDateString()}
        </div>
      </CardContent>
    </Card>
  );
}

// Template Editor Component - Full width view
function TemplateEditor({
  template,
  onSave,
  onBack
}: {
  template: WeeklyTemplate;
  onSave: (template: WeeklyTemplate) => void;
  onBack: () => void;
}) {
  const [editedTemplate, setEditedTemplate] = useState<WeeklyTemplate>(JSON.parse(JSON.stringify(template)));
  const [editingSession, setEditingSession] = useState<{ dayIndex: number; sessionIndex: number } | null>(null);
  const [showSessionDialog, setShowSessionDialog] = useState(false);
  const [currentSessionForm, setCurrentSessionForm] = useState<Session | null>(null);
  const [showGenerateDialog, setShowGenerateDialog] = useState(false);
  const [generateWeekStart, setGenerateWeekStart] = useState('');

  const availableEmployees = getEmployeesForLocation(editedTemplate.location);

  const handleAddSession = (dayIndex: number) => {
    const newSession: Session = {
      id: `session_${Date.now()}`,
      type: 'GP',
      startTime: DEFAULT_TIMES['GP'].startTime,
      endTime: DEFAULT_TIMES['GP'].endTime,
      assignedEmployees: [],
      notes: ''
    };
    
    setCurrentSessionForm(newSession);
    setEditingSession({ dayIndex, sessionIndex: -1 });
    setShowSessionDialog(true);
  };

  const handleEditSession = (dayIndex: number, sessionIndex: number) => {
    const session = editedTemplate.weekSchedule[dayIndex].sessions[sessionIndex];
    setCurrentSessionForm(JSON.parse(JSON.stringify(session)));
    setEditingSession({ dayIndex, sessionIndex });
    setShowSessionDialog(true);
  };

  const handleDeleteSession = (dayIndex: number, sessionIndex: number) => {
    setEditedTemplate(prev => ({
      ...prev,
      weekSchedule: prev.weekSchedule.map((day, idx) => 
        idx === dayIndex 
          ? { ...day, sessions: day.sessions.filter((_, sIdx) => sIdx !== sessionIndex) }
          : day
      )
    }));
  };

  const handleSaveSession = () => {
    if (!currentSessionForm || editingSession === null) return;

    const { dayIndex, sessionIndex } = editingSession;

    setEditedTemplate(prev => ({
      ...prev,
      weekSchedule: prev.weekSchedule.map((day, idx) => {
        if (idx === dayIndex) {
          if (sessionIndex === -1) {
            // Add new session
            return {
              ...day,
              sessions: [...day.sessions, currentSessionForm]
            };
          } else {
            // Update existing session
            return {
              ...day,
              sessions: day.sessions.map((s, sIdx) => 
                sIdx === sessionIndex ? currentSessionForm : s
              )
            };
          }
        }
        return day;
      })
    }));

    setShowSessionDialog(false);
    setCurrentSessionForm(null);
    setEditingSession(null);
  };

  const handleUpdateTemplateName = (name: string) => {
    setEditedTemplate(prev => ({ ...prev, name }));
  };

  const handleUpdateTemplateDescription = (description: string) => {
    setEditedTemplate(prev => ({ ...prev, description }));
  };

  const getEmployeeName = (empId: string) => {
    return availableEmployees.find(emp => emp.id === empId)?.name || empId;
  };

  const handleGenerateShifts = () => {
    if (!generateWeekStart) {
      toast.error('Please select a week start date');
      return;
    }

    const weekDate = new Date(generateWeekStart);
    const shifts = generateShiftsFromTemplate(editedTemplate, weekDate);
    
    saveGeneratedShifts(shifts);
    
    toast.success(`Generated ${shifts.length} shifts for week of ${weekDate.toLocaleDateString()}`);
    setShowGenerateDialog(false);
    setGenerateWeekStart('');
  };

  // Get current week Monday
  const getCurrentWeekMonday = () => {
    const today = new Date();
    const day = today.getDay();
    const diff = today.getDate() - day + (day === 0 ? -6 : 1);
    const monday = new Date(today.setDate(diff));
    return monday.toISOString().split('T')[0];
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={onBack}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Rota
              </Button>
              <div>
                <Input
                  value={editedTemplate.name}
                  onChange={(e) => handleUpdateTemplateName(e.target.value)}
                  className="text-xl font-semibold border-none focus:ring-2 focus:ring-blue-500 px-2"
                />
                <p className="text-sm text-gray-500 mt-1">{editedTemplate.location}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setShowGenerateDialog(true)}>
                <Calendar className="h-4 w-4 mr-2" />
                Generate Shifts
              </Button>
              <Button onClick={() => onSave(editedTemplate)}>
                Save Template
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Week View */}
      <div className="p-6">
        <div className="bg-white rounded-lg shadow-sm border overflow-x-auto">
          <div className="flex min-w-max">
            {editedTemplate.weekSchedule.map((daySchedule, dayIndex) => (
              <div 
                key={dayIndex} 
                className="flex-1 min-w-[200px] border-r last:border-r-0"
              >
                {/* Day Header */}
                <div className="p-4 border-b bg-gray-50">
                  <div className="text-center">
                    <div className="text-xs text-gray-500">{DAY_NAMES_SHORT[dayIndex]}</div>
                    <div className="font-semibold">{DAY_NAMES[dayIndex]}</div>
                  </div>
                </div>

                {/* Sessions */}
                <div className="p-3 space-y-3 min-h-[400px]">
                  {daySchedule.sessions.map((session, sessionIndex) => (
                    <SessionBlock
                      key={session.id}
                      session={session}
                      onEdit={() => handleEditSession(dayIndex, sessionIndex)}
                      onDelete={() => handleDeleteSession(dayIndex, sessionIndex)}
                      getEmployeeName={getEmployeeName}
                      location={editedTemplate.location}
                    />
                  ))}

                  {/* Add Shift Button */}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleAddSession(dayIndex)}
                    className="w-full border-dashed"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Shift
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Session Editor Dialog */}
      {showSessionDialog && currentSessionForm && (
        <Dialog open={showSessionDialog} onOpenChange={setShowSessionDialog}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editingSession?.sessionIndex === -1 ? 'Add New Shift' : 'Edit Shift'}
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-4">
              {/* Session Type */}
              <div className="space-y-2">
                <Label>Session Type</Label>
                <Select
                  value={currentSessionForm.type}
                  onValueChange={(value) => {
                    const sessionType = value as SessionType;
                    setCurrentSessionForm(prev => prev ? ({
                      ...prev,
                      type: sessionType,
                      startTime: DEFAULT_TIMES[sessionType].startTime,
                      endTime: DEFAULT_TIMES[sessionType].endTime
                    }) : null);
                  }}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {(Object.keys(SESSION_CONFIG) as SessionType[]).map(type => (
                      <SelectItem key={type} value={type}>
                        <div className="flex items-center gap-2">
                          <div className={`w-3 h-3 rounded ${SESSION_CONFIG[type].bgColor}`}></div>
                          {type}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Time Range */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Start Time</Label>
                  <Input
                    type="time"
                    value={currentSessionForm.startTime}
                    onChange={(e) => setCurrentSessionForm(prev => prev ? ({ ...prev, startTime: e.target.value }) : null)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>End Time</Label>
                  <Input
                    type="time"
                    value={currentSessionForm.endTime}
                    onChange={(e) => setCurrentSessionForm(prev => prev ? ({ ...prev, endTime: e.target.value }) : null)}
                  />
                </div>
              </div>

              {/* Assign Employees */}
              <div className="space-y-2">
                <Label>Assign GPs/Staff</Label>
                <div className="border rounded-lg p-3 max-h-60 overflow-y-auto space-y-2">
                  {availableEmployees.length === 0 ? (
                    <p className="text-sm text-gray-500 text-center py-4">
                      No employees available for this location
                    </p>
                  ) : (
                    availableEmployees.map(emp => (
                      <div key={emp.id} className="flex items-center gap-2 hover:bg-gray-50 p-2 rounded">
                        <input
                          type="checkbox"
                          id={`emp-${emp.id}`}
                          checked={currentSessionForm.assignedEmployees.includes(emp.id)}
                          onChange={(e) => {
                            const checked = e.target.checked;
                            setCurrentSessionForm(prev => {
                              if (!prev) return null;
                              return {
                                ...prev,
                                assignedEmployees: checked
                                  ? [...prev.assignedEmployees, emp.id]
                                  : prev.assignedEmployees.filter(id => id !== emp.id)
                              };
                            });
                          }}
                          className="h-4 w-4 rounded border-gray-300 cursor-pointer"
                        />
                        <label htmlFor={`emp-${emp.id}`} className="text-sm cursor-pointer flex-1">
                          {emp.name} <span className="text-gray-500">({emp.role})</span>
                        </label>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Notes */}
              <div className="space-y-2">
                <Label>Notes (Optional)</Label>
                <Input
                  placeholder="Add any notes about this session..."
                  value={currentSessionForm.notes || ''}
                  onChange={(e) => setCurrentSessionForm(prev => prev ? ({ ...prev, notes: e.target.value }) : null)}
                />
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setShowSessionDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleSaveSession}>
                {editingSession?.sessionIndex === -1 ? 'Add Shift' : 'Update Shift'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* Generate Shifts Dialog */}
      <Dialog open={showGenerateDialog} onOpenChange={setShowGenerateDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Generate Shifts from Template</DialogTitle>
            <DialogDescription>
              Select a week to generate shifts based on this template
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Week Starting (Monday)</Label>
              <Input
                type="date"
                value={generateWeekStart}
                onChange={(e) => setGenerateWeekStart(e.target.value)}
                placeholder="Select week start date"
              />
              <p className="text-sm text-gray-500">
                This will generate shifts for the entire week (Mon-Sun)
              </p>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded p-3">
              <h4 className="text-sm font-medium text-blue-900 mb-1">Template: {editedTemplate.name}</h4>
              <p className="text-sm text-blue-700">Location: {editedTemplate.location}</p>
              <p className="text-sm text-blue-700">
                Total shifts: {editedTemplate.weekSchedule.reduce((sum, day) => sum + day.sessions.length, 0)}
              </p>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowGenerateDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleGenerateShifts}>
              Generate Shifts
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Session Block Component
function SessionBlock({
  session,
  onEdit,
  onDelete,
  getEmployeeName,
  location
}: {
  session: Session;
  onEdit: () => void;
  onDelete: () => void;
  getEmployeeName: (id: string) => string;
  location: string;
}) {
  const config = SESSION_CONFIG[session.type];
  
  // Calculate rate for this session
  const getSessionRate = () => {
    if (session.assignedEmployees.length > 0) {
      // If employees are assigned, show their rates
      return session.assignedEmployees.map(empId => {
        const empName = getEmployeeName(empId);
        const rate = getRateForEmployee(empName, location);
        return { name: empName, rate };
      });
    } else {
      // No employees assigned, show default rate for session type
      const defaultRate = getRateForSessionType(session.type, location);
      return [{ name: 'Default', rate: defaultRate }];
    }
  };

  const rates = getSessionRate();

  return (
    <div className="group relative">
      {/* Color bar on left */}
      <div className={`absolute left-0 top-0 bottom-0 w-1 ${config.bgColor} rounded-l`}></div>
      
      <div className="border rounded bg-white hover:shadow-md transition-shadow pl-3 pr-2 py-2">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <div className={`text-sm font-semibold ${config.textColor}`}>
              {session.type}
            </div>
            <div className="flex items-center gap-1 text-xs text-gray-600 mt-1">
              <Clock className="h-3 w-3" />
              <span>{session.startTime} - {session.endTime}</span>
            </div>
          </div>
          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button variant="ghost" size="sm" onClick={onEdit} className="h-7 w-7 p-0">
              <Edit2 className="h-3 w-3" />
            </Button>
            <Button variant="ghost" size="sm" onClick={onDelete} className="h-7 w-7 p-0 text-red-600 hover:text-red-700">
              <Trash2 className="h-3 w-3" />
            </Button>
          </div>
        </div>

        {/* Assigned Employees with Rates */}
        {session.assignedEmployees.length > 0 && (
          <div className="space-y-1">
            {session.assignedEmployees.map(empId => {
              const empName = getEmployeeName(empId);
              const empRate = getRateForEmployee(empName, location);
              return (
                <div key={empId} className="flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-1 text-gray-700">
                    <User className="h-3 w-3 text-gray-400" />
                    <span>{empName}</span>
                  </div>
                  <div className="flex items-center gap-1 text-green-700 font-medium bg-green-50 px-1.5 py-0.5 rounded">
                    <span className="text-[10px]">£{empRate}/hr</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
        
        {/* Show default rate when no employees assigned */}
        {session.assignedEmployees.length === 0 && (
          <div className="flex items-center justify-between gap-2 text-xs mt-1">
            <span className="text-gray-500">Default rate</span>
            <div className="flex items-center gap-1 text-blue-700 font-medium bg-blue-50 px-1.5 py-0.5 rounded">
              <span className="text-[10px]">£{getRateForSessionType(session.type, location)}/hr</span>
            </div>
          </div>
        )}

        {/* Notes */}
        {session.notes && (
          <div className="mt-2 text-xs text-gray-500 italic border-t pt-2">
            {session.notes}
          </div>
        )}
      </div>
    </div>
  );
}
