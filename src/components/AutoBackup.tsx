import React, { useState, useEffect } from 'react';
import { useAuth } from './AuthProvider';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Progress } from './ui/progress';
import { toast } from './ui/sonner';

// Simple icon components
const Database = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <ellipse cx="12" cy="5" rx="9" ry="3" />
    <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
    <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
  </svg>
);

const Download = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
  </svg>
);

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

const CheckCircle = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const AlertCircle = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

const Play = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <polygon points="5,3 19,12 5,21" />
  </svg>
);

const Settings = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1 1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const HardDrive = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <line x1="22" y1="12" x2="2" y2="12" />
    <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
    <line x1="6" y1="16" x2="6.01" y2="16" />
    <line x1="10" y1="16" x2="10.01" y2="16" />
  </svg>
);

const CloudDownload = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
  </svg>
);

const FileText = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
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

interface BackupConfig {
  dailyEnabled: boolean;
  weeklyEnabled: boolean;
  monthlyEnabled: boolean;
  dailyTime: string;
  weeklyDay: string;
  monthlyDate: number;
  retentionDays: number;
  includeUserData: boolean;
  includeSystemLogs: boolean;
  includeRateHistory: boolean;
}

interface BackupRecord {
  id: string;
  type: 'daily' | 'weekly' | 'monthly' | 'manual';
  status: 'running' | 'completed' | 'failed';
  startTime: string;
  endTime?: string;
  size: string;
  fileName: string;
  progress?: number;
}

export default function AutoBackup() {
  const { userRole } = useAuth();
  const [backupConfig, setBackupConfig] = useState<BackupConfig>({
    dailyEnabled: true,
    weeklyEnabled: true,
    monthlyEnabled: true,
    dailyTime: '02:00',
    weeklyDay: 'sunday',
    monthlyDate: 1,
    retentionDays: 30,
    includeUserData: true,
    includeSystemLogs: true,
    includeRateHistory: true
  });

  const [backupHistory, setBackupHistory] = useState<BackupRecord[]>([]);
  const [currentBackup, setCurrentBackup] = useState<BackupRecord | null>(null);
  const [storageUsed, setStorageUsed] = useState(2.4); // GB
  const [storageLimit] = useState(10); // GB

  // Initialize backup history
  useEffect(() => {
    const generateBackupHistory = (): BackupRecord[] => {
      const history: BackupRecord[] = [];
      const now = new Date();
      
      // Generate last 10 backups
      for (let i = 0; i < 10; i++) {
        const date = new Date(now);
        date.setDate(date.getDate() - i);
        
        const types: ('daily' | 'weekly' | 'monthly')[] = ['daily'];
        if (i % 7 === 0) types.push('weekly');
        if (date.getDate() === 1) types.push('monthly');
        
        types.forEach(type => {
          const startTime = new Date(date);
          startTime.setHours(2, 0, 0, 0);
          const endTime = new Date(startTime);
          endTime.setMinutes(startTime.getMinutes() + Math.floor(Math.random() * 15) + 5);
          
          history.push({
            id: `backup_${Date.now()}_${Math.random()}`,
            type,
            status: Math.random() > 0.05 ? 'completed' : 'failed',
            startTime: startTime.toISOString(),
            endTime: endTime.toISOString(),
            size: `${(Math.random() * 0.5 + 0.1).toFixed(1)} GB`,
            fileName: `drpa_backup_${type}_${startTime.toISOString().split('T')[0]}.zip`
          });
        });
      }
      
      return history.sort((a, b) => new Date(b.startTime).getTime() - new Date(a.startTime).getTime());
    };

    setBackupHistory(generateBackupHistory());
  }, []);

  // Prevent access for non-super-admin users
  if (userRole !== 'super_admin') {
    return (
      <div className="p-4 lg:p-8">
        <Card>
          <CardContent className="text-center py-12">
            <Database className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Access Restricted</h3>
            <p className="text-gray-600">Only Super Administrators can access backup management.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleConfigUpdate = (updates: Partial<BackupConfig>) => {
    setBackupConfig({ ...backupConfig, ...updates });
    toast.success('Backup configuration updated');
  };

  const handleManualBackup = () => {
    const newBackup: BackupRecord = {
      id: `backup_manual_${Date.now()}`,
      type: 'manual',
      status: 'running',
      startTime: new Date().toISOString(),
      size: '0 MB',
      fileName: `drpa_manual_backup_${new Date().toISOString().split('T')[0]}.zip`,
      progress: 0
    };

    setCurrentBackup(newBackup);
    setBackupHistory([newBackup, ...backupHistory]);

    // Simulate backup progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 15;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        
        const completedBackup = {
          ...newBackup,
          status: 'completed' as const,
          endTime: new Date().toISOString(),
          size: `${(Math.random() * 0.3 + 0.2).toFixed(1)} GB`,
          progress: 100
        };

        setCurrentBackup(null);
        setBackupHistory(prev => prev.map(b => b.id === newBackup.id ? completedBackup : b));
        setStorageUsed(prev => prev + parseFloat(completedBackup.size));
        toast.success('Manual backup completed successfully');
      } else {
        setCurrentBackup({ ...newBackup, progress });
        setBackupHistory(prev => prev.map(b => b.id === newBackup.id ? { ...b, progress } : b));
      }
    }, 500);
  };

  const handleDownloadBackup = (backup: BackupRecord) => {
    // Simulate download
    toast.success(`Downloading ${backup.fileName}`);
    
    // Create a fake download
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,DrPA Backup File');
    element.setAttribute('download', backup.fileName);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleDeleteBackup = (backupId: string) => {
    if (window.confirm('Are you sure you want to delete this backup?')) {
      const backup = backupHistory.find(b => b.id === backupId);
      if (backup) {
        setStorageUsed(prev => prev - parseFloat(backup.size));
        setBackupHistory(prev => prev.filter(b => b.id !== backupId));
        toast.success('Backup deleted successfully');
      }
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'running': return 'bg-blue-100 text-blue-800';
      case 'failed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'daily': return 'bg-blue-100 text-blue-800';
      case 'weekly': return 'bg-green-100 text-green-800';
      case 'monthly': return 'bg-purple-100 text-purple-800';
      case 'manual': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const nextBackupTime = new Date();
  nextBackupTime.setDate(nextBackupTime.getDate() + 1);
  nextBackupTime.setHours(parseInt(backupConfig.dailyTime.split(':')[0]), parseInt(backupConfig.dailyTime.split(':')[1]), 0, 0);

  return (
    <div className="p-4 lg:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Auto Backup</h1>
          <p className="text-gray-600 mt-1">Manage automated and manual backups</p>
        </div>
        <Button onClick={handleManualBackup} disabled={!!currentBackup}>
          <Download className="h-4 w-4 mr-2" />
          Manual Backup
        </Button>
      </div>

      {/* Current Backup Progress */}
      {currentBackup && (
        <Card className="border-blue-200 bg-blue-50">
          <CardHeader>
            <CardTitle className="flex items-center text-blue-800">
              <Play className="h-5 w-5 mr-2" />
              Backup in Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Creating {currentBackup.fileName}</span>
                <span>{Math.round(currentBackup.progress || 0)}%</span>
              </div>
              <Progress value={currentBackup.progress || 0} className="w-full" />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Storage Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Storage Used</p>
                <p className="text-2xl font-bold">{storageUsed.toFixed(1)} GB</p>
              </div>
              <HardDrive className="h-8 w-8 text-blue-600" />
            </div>
            <div className="mt-2">
              <Progress value={(storageUsed / storageLimit) * 100} className="w-full" />
              <p className="text-xs text-gray-500 mt-1">of {storageLimit} GB limit</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Last Backup</p>
                <p className="text-lg font-medium">
                  {backupHistory.length > 0 ? new Date(backupHistory[0].startTime).toLocaleDateString() : 'Never'}
                </p>
              </div>
              <Calendar className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Next Backup</p>
                <p className="text-lg font-medium">
                  {backupConfig.dailyEnabled ? nextBackupTime.toLocaleDateString() : 'Disabled'}
                </p>
              </div>
              <Clock className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Backup Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Settings className="h-5 w-5 mr-2" />
            Backup Configuration
          </CardTitle>
          <CardDescription>Configure automated backup schedules and retention</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Schedule Settings */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-3">
              <Label className="flex items-center space-x-2">
                <Switch
                  checked={backupConfig.dailyEnabled}
                  onCheckedChange={(checked) => handleConfigUpdate({ dailyEnabled: checked })}
                />
                <span>Daily Backup</span>
              </Label>
              {backupConfig.dailyEnabled && (
                <div>
                  <Label htmlFor="dailyTime">Time</Label>
                  <input
                    id="dailyTime"
                    type="time"
                    value={backupConfig.dailyTime}
                    onChange={(e) => handleConfigUpdate({ dailyTime: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  />
                </div>
              )}
            </div>

            <div className="space-y-3">
              <Label className="flex items-center space-x-2">
                <Switch
                  checked={backupConfig.weeklyEnabled}
                  onCheckedChange={(checked) => handleConfigUpdate({ weeklyEnabled: checked })}
                />
                <span>Weekly Backup</span>
              </Label>
              {backupConfig.weeklyEnabled && (
                <div>
                  <Label htmlFor="weeklyDay">Day</Label>
                  <Select value={backupConfig.weeklyDay} onValueChange={(value) => handleConfigUpdate({ weeklyDay: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sunday">Sunday</SelectItem>
                      <SelectItem value="monday">Monday</SelectItem>
                      <SelectItem value="tuesday">Tuesday</SelectItem>
                      <SelectItem value="wednesday">Wednesday</SelectItem>
                      <SelectItem value="thursday">Thursday</SelectItem>
                      <SelectItem value="friday">Friday</SelectItem>
                      <SelectItem value="saturday">Saturday</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>

            <div className="space-y-3">
              <Label className="flex items-center space-x-2">
                <Switch
                  checked={backupConfig.monthlyEnabled}
                  onCheckedChange={(checked) => handleConfigUpdate({ monthlyEnabled: checked })}
                />
                <span>Monthly Backup</span>
              </Label>
              {backupConfig.monthlyEnabled && (
                <div>
                  <Label htmlFor="monthlyDate">Date</Label>
                  <Select value={backupConfig.monthlyDate.toString()} onValueChange={(value) => handleConfigUpdate({ monthlyDate: parseInt(value) })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Array.from({ length: 28 }, (_, i) => i + 1).map(day => (
                        <SelectItem key={day} value={day.toString()}>{day}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>
          </div>

          {/* Data Inclusion Settings */}
          <div className="space-y-3">
            <h4 className="font-medium">Data to Include</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Label className="flex items-center space-x-2">
                <Switch
                  checked={backupConfig.includeUserData}
                  onCheckedChange={(checked) => handleConfigUpdate({ includeUserData: checked })}
                />
                <span>User Data</span>
              </Label>
              <Label className="flex items-center space-x-2">
                <Switch
                  checked={backupConfig.includeSystemLogs}
                  onCheckedChange={(checked) => handleConfigUpdate({ includeSystemLogs: checked })}
                />
                <span>System Logs</span>
              </Label>
              <Label className="flex items-center space-x-2">
                <Switch
                  checked={backupConfig.includeRateHistory}
                  onCheckedChange={(checked) => handleConfigUpdate({ includeRateHistory: checked })}
                />
                <span>Rate History</span>
              </Label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Backup History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <FileText className="h-5 w-5 mr-2" />
            Backup History
          </CardTitle>
          <CardDescription>Recent backup operations and downloads</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {backupHistory.map((backup) => (
              <div key={backup.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    {backup.status === 'completed' && <CheckCircle className="h-5 w-5 text-green-600" />}
                    {backup.status === 'running' && <Play className="h-5 w-5 text-blue-600" />}
                    {backup.status === 'failed' && <AlertCircle className="h-5 w-5 text-red-600" />}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <p className="font-medium">{backup.fileName}</p>
                      <Badge className={getTypeColor(backup.type)}>
                        {backup.type}
                      </Badge>
                      <Badge className={getStatusColor(backup.status)}>
                        {backup.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600">
                      {new Date(backup.startTime).toLocaleString()} • {backup.size}
                    </p>
                    {backup.progress !== undefined && backup.progress < 100 && (
                      <Progress value={backup.progress} className="w-32 mt-1" />
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {backup.status === 'completed' && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDownloadBackup(backup)}
                    >
                      <CloudDownload className="h-4 w-4 mr-1" />
                      Download
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDeleteBackup(backup.id)}
                    className="text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}