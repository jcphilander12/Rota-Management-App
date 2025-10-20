import React, { useState, useEffect } from 'react';
import { useAuth } from './AuthProvider';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Progress } from './ui/progress';
import { Label } from './ui/label';
import { toast } from './ui/sonner';

// Simple icon components
const CalendarDays = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
    <path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01" />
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

const Clock = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12,6 12,12 16,14" />
  </svg>
);

const Play = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <polygon points="5,3 19,12 5,21" />
  </svg>
);

const CheckCircle = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const AlertTriangle = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const FileText = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);

const Download = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
  </svg>
);

const CalendarIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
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
import { getRateForEmployee } from './RateManagement';
import { logRotaActivity } from '../utils/activityTracker';
import { getWeeklyTemplates } from '../utils/templateManager';
import type { WeeklyTemplate } from '../utils/templateManager';

interface ScheduleGenerationJob {
  id: string;
  templateId: string;
  templateName: string;
  locations: string[];
  startDate: string;
  endDate: string;
  period: 'week' | 'month' | 'custom';
  status: 'pending' | 'running' | 'completed' | 'failed';
  progress: number;
  createdAt: string;
  completedAt?: string;
  errorMessage?: string;
  generatedShifts: number;
}

interface GeneratedShift {
  id: string;
  jobId: string;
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
  sessionType: 'full-day' | 'half-day' | 'on-call';
  templateId: string;
}

// Mock template data (in a real app, this would come from the RotaTemplateBuilder)
const mockTemplates = [
  {
    id: 'template_standard',
    name: 'Standard Weekday Coverage',
    description: 'A standard template for weekday coverage',
    locations: ['HMP Bristol', 'HMP Bronzefield'],
    isActive: true,
    type: 'legacy' as const
  },
  {
    id: 'template_247',
    name: '24/7 Coverage',
    description: 'A template for 24/7 coverage',
    locations: ['Gatwick IRC'],
    isActive: true,
    type: 'legacy' as const
  },
  {
    id: 'template_weekend',
    name: 'Weekend Coverage',
    description: 'A template for weekend coverage',
    locations: ['HMP Bedford', 'HMP Highdown'],
    isActive: true,
    type: 'legacy' as const
  }
];

export default function RotaScheduler() {
  const { userRole, user } = useAuth();
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'custom'>('week');
  const [startDate, setStartDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();
  const [jobs, setJobs] = useState<ScheduleGenerationJob[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [weeklyTemplates, setWeeklyTemplates] = useState<WeeklyTemplate[]>([]);
  
  // Get available locations
  const availableLocations = [...new Set(locationData.map(item => item['Location Name']))];
  
  const canSchedule = userRole === 'super_admin' || userRole === 'admin';

  // Load weekly templates
  useEffect(() => {
    const loadTemplates = () => {
      const templates = getWeeklyTemplates();
      setWeeklyTemplates(templates);
    };
    
    loadTemplates();
    
    // Listen for template updates
    const handleTemplateUpdate = (event: any) => {
      setWeeklyTemplates(event.detail.templates || []);
    };
    
    window.addEventListener('weeklyTemplatesUpdated', handleTemplateUpdate);
    
    return () => {
      window.removeEventListener('weeklyTemplatesUpdated', handleTemplateUpdate);
    };
  }, []);

  // Combine legacy and weekly templates for the template selector
  const allTemplates = [
    ...mockTemplates,
    ...weeklyTemplates.map(wt => ({
      id: wt.id,
      name: wt.name,
      description: wt.description,
      locations: [wt.location],
      isActive: wt.isActive,
      type: 'weekly' as const
    }))
  ];

  // Initialize with some sample jobs
  useEffect(() => {
    const sampleJobs: ScheduleGenerationJob[] = [
      {
        id: 'job_1',
        templateId: 'template_standard',
        templateName: 'Standard Weekday Coverage',
        locations: ['HMP Bristol', 'HMP Bronzefield'],
        startDate: '2025-01-20',
        endDate: '2025-01-26',
        period: 'week',
        status: 'completed',
        progress: 100,
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        completedAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
        generatedShifts: 28
      },
      {
        id: 'job_2',
        templateId: 'template_247',
        templateName: '24/7 Coverage',
        locations: ['Gatwick IRC'],
        startDate: '2025-01-13',
        endDate: '2025-01-19',
        period: 'week',
        status: 'completed',
        progress: 100,
        createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
        completedAt: new Date(Date.now() - 23 * 60 * 60 * 1000).toISOString(),
        generatedShifts: 42
      },
      {
        id: 'job_3',
        templateId: 'template_weekend',
        templateName: 'Weekend Coverage',
        locations: ['HMP Bedford', 'HMP Highdown'],
        startDate: '2025-01-25',
        endDate: '2025-02-05',
        period: 'custom',
        status: 'completed',
        progress: 100,
        createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
        completedAt: new Date(Date.now() - 11 * 60 * 60 * 1000).toISOString(),
        generatedShifts: 36
      }
    ];
    setJobs(sampleJobs);
  }, []);

  const getNextPeriodStart = () => {
    const today = new Date();
    const nextMonday = new Date(today);
    const daysUntilNextMonday = (7 - today.getDay() + 1) % 7;
    // If today is Sunday (0) or Monday (1), get next Monday
    if (daysUntilNextMonday === 0) {
      nextMonday.setDate(today.getDate() + 7);
    } else {
      nextMonday.setDate(today.getDate() + daysUntilNextMonday);
    }
    return nextMonday;
  };

  const getDateRange = (start: Date, period: 'week' | 'month' | 'custom', customEnd?: Date) => {
    const end = new Date(start);
    if (period === 'week') {
      end.setDate(start.getDate() + 6); // 7 days total (start + 6 more days)
    } else if (period === 'month') {
      // Set to last day of the same month
      end.setMonth(start.getMonth() + 1, 0); // 0th day of next month = last day of current month
    } else if (period === 'custom' && customEnd) {
      return { start: new Date(start), end: new Date(customEnd) };
    }
    return { start: new Date(start), end };
  };

  const getLocationTeams = (locationName: string) => {
    const location = locationData.find(loc => loc['Location Name'] === locationName);
    return location ? [location['Team Name']] : [];
  };

  const getLocationStaff = (locationName: string) => {
    const location = locationData.find(loc => loc['Location Name'] === locationName);
    if (!location) return [];
    return location.Employees.split(';').filter(emp => emp.trim()).map(emp => emp.trim());
  };

  const generateShifts = (job: ScheduleGenerationJob): GeneratedShift[] => {
    const shifts: GeneratedShift[] = [];
    let shiftIdCounter = 1;

    const { start, end } = job.period === 'custom' 
      ? { start: new Date(job.startDate), end: new Date(job.endDate) }
      : getDateRange(new Date(job.startDate), job.period);
    const currentDate = new Date(start);

    // Check if this is a weekly template
    const weeklyTemplate = weeklyTemplates.find(wt => wt.id === job.templateId);

    while (currentDate <= end) {
      job.locations.forEach(location => {
        const teams = getLocationTeams(location);
        const staff = getLocationStaff(location);
        
        if (weeklyTemplate && weeklyTemplate.location === location) {
          // Use weekly template schedule
          const dayOfWeek = (currentDate.getDay() + 6) % 7; // Convert Sunday=0 to Monday=0
          const daySchedule = weeklyTemplate.weekSchedule[dayOfWeek];
          
          if (daySchedule) {
            // Generate shifts for enabled sessions
            ['AM', 'PM', 'Remote'].forEach(sessionType => {
              const session = daySchedule.sessions[sessionType as 'AM' | 'PM' | 'Remote'];
              
              if (session?.enabled) {
                const assignedStaff = Math.random() > 0.3 ? staff[Math.floor(Math.random() * staff.length)] : undefined;
                
                shifts.push({
                  id: `shift_${job.id}_${shiftIdCounter++}`,
                  jobId: job.id,
                  date: currentDate.toISOString().split('T')[0],
                  startTime: session.startTime,
                  endTime: session.endTime,
                  breakStart: undefined,
                  breakEnd: undefined,
                  location,
                  team: teams[0] || `Team ${location.slice(0, 3)}`,
                  assignedStaff,
                  status: assignedStaff ? 'filled' : 'vacant',
                  rate: assignedStaff ? getRateForEmployee(assignedStaff, location) : undefined,
                  sessionType: sessionType === 'Remote' ? 'on-call' : 'full-day',
                  templateId: job.templateId
                });
              }
            });
          }
        } else {
          // Use legacy template - Generate 2-3 shifts per day per location
          const shiftsPerDay = Math.floor(Math.random() * 2) + 2;
          
          for (let i = 0; i < shiftsPerDay; i++) {
            const shiftTimes = [
              { start: '08:00', end: '16:00', break: ['12:00', '13:00'] },
              { start: '12:00', end: '20:00', break: ['16:00', '17:00'] },
              { start: '20:00', end: '08:00', break: ['02:00', '03:00'] }
            ];
            
            const timeSlot = shiftTimes[i % shiftTimes.length];
            const assignedStaff = Math.random() > 0.3 ? staff[Math.floor(Math.random() * staff.length)] : undefined;
            
            shifts.push({
              id: `shift_${job.id}_${shiftIdCounter++}`,
              jobId: job.id,
              date: currentDate.toISOString().split('T')[0],
              startTime: timeSlot.start,
              endTime: timeSlot.end,
              breakStart: timeSlot.break[0],
              breakEnd: timeSlot.break[1],
              location,
              team: teams[0] || `Team ${location.slice(0, 3)}`,
              assignedStaff,
              status: assignedStaff ? 'filled' : 'vacant',
              rate: assignedStaff ? getRateForEmployee(assignedStaff, location) : undefined,
              sessionType: 'full-day',
              templateId: job.templateId
            });
          }
        }
      });
      
      currentDate.setDate(currentDate.getDate() + 1);
    }

    return shifts;
  };

  const handleGenerateSchedule = async () => {
    if (!selectedTemplate || selectedLocations.length === 0 || !startDate) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (selectedPeriod === 'custom' && !endDate) {
      toast.error('Please select an end date for custom period');
      return;
    }

    if (selectedPeriod === 'custom' && endDate && startDate >= endDate) {
      toast.error('End date must be at least one day after start date');
      return;
    }

    // Find template (could be legacy or weekly)
    const template = allTemplates.find(t => t.id === selectedTemplate);
    if (!template) {
      toast.error('Invalid template selected');
      return;
    }

    const { start, end } = selectedPeriod === 'custom' && endDate
      ? { start: startDate, end: endDate }
      : getDateRange(startDate, selectedPeriod);
    const now = new Date().toISOString();
    
    const newJob: ScheduleGenerationJob = {
      id: `job_${Date.now()}`,
      templateId: selectedTemplate,
      templateName: template.name,
      locations: selectedLocations,
      startDate: start.toISOString().split('T')[0],
      endDate: end.toISOString().split('T')[0],
      period: selectedPeriod,
      status: 'running',
      progress: 0,
      createdAt: now,
      generatedShifts: 0
    };

    setJobs(prev => [newJob, ...prev]);
    setIsGenerating(true);

    // Log activity
    logRotaActivity(
      { id: user?.id || 'unknown', name: user?.name || 'Unknown' },
      userRole || 'unknown',
      'created',
      {
        id: newJob.id,
        name: `Schedule Generation: ${template.name}`,
        location: selectedLocations.join(', '),
        date: newJob.startDate,
        assignedStaff: 'System Generated'
      }
    );

    // Simulate progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 15;
      
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        
        // Generate the actual shifts
        const generatedShifts = generateShifts(newJob);
        
        const completedJob = {
          ...newJob,
          status: 'completed' as const,
          progress: 100,
          completedAt: new Date().toISOString(),
          generatedShifts: generatedShifts.length
        };

        setJobs(prev => prev.map(job => job.id === newJob.id ? completedJob : job));
        setIsGenerating(false);
        
        // Emit custom event to notify Schedule View of new shifts
        const event = new CustomEvent('rotaScheduleGenerated', {
          detail: { 
            shifts: generatedShifts.map(shift => ({
              id: shift.id,
              date: shift.date,
              startTime: shift.startTime,
              endTime: shift.endTime,
              breakStart: shift.breakStart,
              breakEnd: shift.breakEnd,
              location: shift.location,
              team: shift.team,
              assignedStaff: shift.assignedStaff,
              status: shift.status,
              rate: shift.rate,
              sessionType: shift.sessionType,
              role: shift.assignedStaff ? 'GP1D' : undefined // Default role
            }))
          }
        });
        window.dispatchEvent(event);
        
        toast.success(`Schedule generated successfully! ${generatedShifts.length} shifts created and added to Schedule View.`);
      } else {
        setJobs(prev => prev.map(job => job.id === newJob.id ? { ...job, progress } : job));
      }
    }, 500);
  };

  const handleRetryJob = (jobId: string) => {
    setJobs(prev => prev.map(job => {
      if (job.id === jobId && job.status === 'failed') {
        return { ...job, status: 'pending', progress: 0, errorMessage: undefined };
      }
      return job;
    }));
    toast.success('Job queued for retry');
  };

  const handleDeleteJob = (jobId: string) => {
    if (window.confirm('Are you sure you want to delete this scheduling job?')) {
      setJobs(prev => prev.filter(job => job.id !== jobId));
      toast.success('Job deleted successfully');
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'running': return <RefreshCw className="h-5 w-5 text-blue-600 animate-spin" />;
      case 'failed': return <AlertTriangle className="h-5 w-5 text-red-600" />;
      default: return <Clock className="h-5 w-5 text-yellow-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'running': return 'bg-blue-100 text-blue-800';
      case 'failed': return 'bg-red-100 text-red-800';
      default: return 'bg-yellow-100 text-yellow-800';
    }
  };

  if (userRole !== 'super_admin' && userRole !== 'admin') {
    return (
      <div className="p-4 lg:p-8">
        <Card>
          <CardContent className="text-center py-12">
            <CalendarDays className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Access Restricted</h3>
            <p className="text-gray-600">You don't have permission to access rota scheduler.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const nextWeekStart = getNextPeriodStart();

  return (
    <div className="p-4 lg:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Rota Scheduler</h1>
          <p className="text-gray-600 mt-1">Generate schedules from templates for multiple locations</p>
        </div>
        <div className="flex gap-2 mt-4 sm:mt-0">
          <Badge variant="secondary" className="text-xs">
            {weeklyTemplates.length} Weekly Templates
          </Badge>
          <Badge variant="secondary" className="text-xs">
            {mockTemplates.length} Legacy Templates
          </Badge>
        </div>
      </div>

      {/* Schedule Generation Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Play className="h-5 w-5" />
            <span>Generate New Schedule</span>
          </CardTitle>
          <CardDescription>Create rotas for next week, month, or custom period using your templates</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Template Selection */}
            <div className="space-y-4">
              <div>
                <Label className="text-base font-medium">Select Template</Label>
                <Select value={selectedTemplate} onValueChange={setSelectedTemplate}>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Choose a rota template" />
                  </SelectTrigger>
                  <SelectContent>
                    {allTemplates
                      .filter(template => template.isActive)
                      .map(template => (
                        <SelectItem key={template.id} value={template.id}>
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="font-medium">{template.name}</p>
                              {template.type === 'weekly' && (
                                <Badge variant="secondary" className="text-xs">Weekly</Badge>
                              )}
                            </div>
                            <p className="text-sm text-gray-500">{template.description}</p>
                          </div>
                        </SelectItem>
                      ))}\n                  </SelectContent>
                </Select>
                {selectedTemplate && allTemplates.find(t => t.id === selectedTemplate)?.type === 'weekly' && (
                  <p className="text-xs text-blue-600 mt-1">
                    This weekly template includes AM, PM, and Remote session configurations
                  </p>
                )}
                {allTemplates.filter(t => t.isActive).length === 0 && (
                  <div className="mt-2 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                    <p className="text-sm text-amber-800">
                      No templates available. Create weekly templates in <a href="/rota-templates" className="underline font-medium">Rota Template Builder</a>
                    </p>
                  </div>
                )}
              </div>

              <div>
                <Label className="text-base font-medium">Time Period</Label>
                <Select value={selectedPeriod} onValueChange={(value: 'week' | 'month' | 'custom') => {
                  setSelectedPeriod(value);
                  if (value !== 'custom') {
                    setEndDate(undefined);
                  }
                  // Auto-suggest start date based on period
                  if (value === 'week' && !startDate) {
                    setStartDate(nextWeekStart);
                  } else if (value === 'month' && !startDate) {
                    const firstOfNextMonth = new Date();
                    firstOfNextMonth.setMonth(firstOfNextMonth.getMonth() + 1, 1);
                    setStartDate(firstOfNextMonth);
                  }
                }}>
                  <SelectTrigger className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="week">
                      <div>
                        <p>Next Week (7 days)</p>
                        <p className="text-xs text-muted-foreground">Monday to Sunday</p>
                      </div>
                    </SelectItem>
                    <SelectItem value="month">
                      <div>
                        <p>Next Month</p>
                        <p className="text-xs text-muted-foreground">Full calendar month</p>
                      </div>
                    </SelectItem>
                    <SelectItem value="custom">
                      <div>
                        <p>Custom Period</p>
                        <p className="text-xs text-muted-foreground">Choose your own dates</p>
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-base font-medium">Start Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full mt-2 justify-start text-left">
                      <CalendarIcon className="mr-2 h-4 w-4 flex-shrink-0" />
                      <span className="truncate">
                        {startDate ? startDate.toLocaleDateString('en-GB') : `Select start date (suggested: ${nextWeekStart.toLocaleDateString('en-GB')})`}
                      </span>
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={startDate}
                      onSelect={(date) => {
                        setStartDate(date);
                        // Reset end date if it's before the new start date
                        if (date && endDate && date >= endDate) {
                          setEndDate(undefined);
                        }
                      }}
                      initialFocus
                      disabled={(date) => {
                        const today = new Date();
                        today.setHours(0, 0, 0, 0);
                        return date < today;
                      }}
                    />
                  </PopoverContent>
                </Popover>
              </div>

              {/* End Date - Only show for custom period */}
              {selectedPeriod === 'custom' && (
                <div>
                  <Label className="text-base font-medium">End Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button 
                        variant="outline" 
                        className="w-full mt-2 justify-start text-left"
                        disabled={!startDate}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4 flex-shrink-0" />
                        <span className="truncate">
                          {endDate ? endDate.toLocaleDateString('en-GB') : startDate ? 'Select end date' : 'Please select start date first'}
                        </span>
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={endDate}
                        onSelect={(date) => {
                          if (date && startDate) {
                            // Ensure end date is after start date
                            const minEndDate = new Date(startDate);
                            minEndDate.setDate(minEndDate.getDate() + 1);
                            
                            if (date >= minEndDate) {
                              setEndDate(date);
                            } else {
                              toast.error('End date must be at least one day after start date');
                            }
                          }
                        }}
                        initialFocus
                        disabled={(date) => {
                          if (!startDate) {
                            return true; // Disable all dates if no start date
                          }
                          const minDate = new Date(startDate);
                          minDate.setDate(minDate.getDate() + 1); // End date must be at least one day after start date
                          minDate.setHours(0, 0, 0, 0);
                          
                          const checkDate = new Date(date);
                          checkDate.setHours(0, 0, 0, 0);
                          
                          return checkDate < minDate;
                        }}
                        fromDate={startDate ? new Date(startDate.getTime() + 24 * 60 * 60 * 1000) : undefined}
                      />
                    </PopoverContent>
                  </Popover>
                  {startDate && endDate && (
                    <p className="text-sm text-muted-foreground mt-1">
                      Duration: {Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)) + 1} days
                    </p>
                  )}
                  {!startDate && (
                    <p className="text-sm text-amber-600 mt-1">
                      Please select a start date first
                    </p>
                  )}
                </div>
              )}

              {/* Period Summary - Updated for all period types */}
              {startDate && (selectedPeriod !== 'custom' || endDate) && (
                <div className="p-3 bg-muted border rounded-lg">
                  <p className="text-sm text-muted-foreground mb-1">
                    <strong>Schedule Period:</strong>
                  </p>
                  <p className="text-sm">
                    {startDate.toLocaleDateString('en-GB')} to {
                      selectedPeriod === 'custom' && endDate
                        ? endDate.toLocaleDateString('en-GB')
                        : getDateRange(startDate, selectedPeriod).end.toLocaleDateString('en-GB')
                    }
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {selectedPeriod === 'custom' && endDate
                      ? `${Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)) + 1} days`
                      : selectedPeriod === 'week'
                      ? '7 days'
                      : `${Math.ceil((getDateRange(startDate, selectedPeriod).end.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24))} days`
                    }
                  </p>
                </div>
              )}
            </div>

            {/* Location Selection */}
            <div>
              <Label className="text-base font-medium">Select Locations</Label>
              <div className="mt-2 space-y-2 max-h-64 overflow-y-auto border rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium">Available Locations</span>
                  <div className="space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedLocations(availableLocations)}
                    >
                      Select All
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedLocations([])}
                    >
                      Clear All
                    </Button>
                  </div>
                </div>
                {availableLocations.map((location) => (
                  <div key={location} className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      id={location}
                      checked={selectedLocations.includes(location)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedLocations([...selectedLocations, location]);
                        } else {
                          setSelectedLocations(selectedLocations.filter(l => l !== location));
                        }
                      }}
                      className="rounded border-gray-300"
                    />
                    <Label htmlFor={location} className="text-sm cursor-pointer flex-1">
                      {location}
                    </Label>
                    <Badge variant="secondary" className="text-xs">
                      {getLocationStaff(location).length} staff
                    </Badge>
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-500 mt-2">
                Selected: {selectedLocations.length} location{selectedLocations.length !== 1 ? 's' : ''}
              </p>
            </div>
          </div>

          {/* Generation Summary */}
          {selectedTemplate && selectedLocations.length > 0 && startDate && (selectedPeriod !== 'custom' || endDate) && (
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="font-medium text-blue-800 mb-2">Generation Summary</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-blue-700">Template:</p>
                  <p className="font-medium">{allTemplates.find(t => t.id === selectedTemplate)?.name}</p>
                </div>
                <div>
                  <p className="text-blue-700">Locations:</p>
                  <p className="font-medium">{selectedLocations.length} selected</p>
                </div>
                <div>
                  <p className="text-blue-700">Period:</p>
                  <p className="font-medium">
                    {selectedPeriod === 'custom' && endDate
                      ? `${Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)) + 1} days (${startDate.toLocaleDateString('en-GB')} - ${endDate.toLocaleDateString('en-GB')})`
                      : selectedPeriod === 'week' 
                      ? `7 days starting ${startDate.toLocaleDateString('en-GB')}`
                      : `~30 days starting ${startDate.toLocaleDateString('en-GB')}`
                    }
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-end">
            <Button 
              onClick={handleGenerateSchedule}
              disabled={
                !selectedTemplate || 
                selectedLocations.length === 0 || 
                !startDate || 
                (selectedPeriod === 'custom' && !endDate) ||
                isGenerating
              }
              size="lg"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 mr-2" />
                  Generate Schedule
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Recent Jobs */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileText className="h-5 w-5" />
            <span>Schedule Generation History</span>
          </CardTitle>
          <CardDescription>Recent and ongoing schedule generation jobs</CardDescription>
        </CardHeader>
        <CardContent>
          {jobs.length > 0 ? (
            <div className="space-y-4">
              {jobs.map((job) => (
                <div key={job.id} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      {getStatusIcon(job.status)}
                      <div>
                        <h4 className="font-medium">{job.templateName}</h4>
                        <p className="text-sm text-gray-600">
                          {job.locations.length} location{job.locations.length !== 1 ? 's' : ''} • 
                          {' '}{new Date(job.startDate).toLocaleDateString('en-GB')} - {new Date(job.endDate).toLocaleDateString('en-GB')}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge className={getStatusColor(job.status)}>
                        {job.status}
                      </Badge>
                      {job.status === 'completed' && (
                        <Badge variant="secondary">
                          {job.generatedShifts} shifts
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Locations */}
                  <div className="mb-3">
                    <div className="flex flex-wrap gap-1">
                      {job.locations.map((location, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          <MapPin className="h-3 w-3 mr-1" />
                          {location}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Progress */}
                  {job.status === 'running' && (
                    <div className="mb-3">
                      <div className="flex justify-between text-sm mb-1">
                        <span>Generating shifts...</span>
                        <span>{Math.round(job.progress)}%</span>
                      </div>
                      <Progress value={job.progress} className="w-full" />
                    </div>
                  )}

                  {/* Error Message */}
                  {job.status === 'failed' && job.errorMessage && (
                    <div className="mb-3 p-2 bg-red-50 border border-red-200 rounded text-sm text-red-700">
                      {job.errorMessage}
                    </div>
                  )}

                  {/* Job Actions */}
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <div>
                      <span>Created: {new Date(job.createdAt).toLocaleString()}</span>
                      {job.completedAt && (
                        <span> • Completed: {new Date(job.completedAt).toLocaleString()}</span>
                      )}
                    </div>
                    <div className="flex space-x-2">
                      {job.status === 'completed' && (
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-1" />
                          Export
                        </Button>
                      )}
                      {job.status === 'failed' && (
                        <Button variant="outline" size="sm" onClick={() => handleRetryJob(job.id)}>
                          <RefreshCw className="h-4 w-4 mr-1" />
                          Retry
                        </Button>
                      )}
                      {job.status !== 'running' && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDeleteJob(job.id)}
                          className="text-red-600"
                        >
                          Delete
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <CalendarDays className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No scheduling jobs yet. Generate your first schedule above.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

// Helper component for Label since it's not imported
function Label({ children, htmlFor, className = "" }: { children: React.ReactNode; htmlFor?: string; className?: string }) {
  return (
    <label htmlFor={htmlFor} className={`text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${className}`}>
      {children}
    </label>
  );
}