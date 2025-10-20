// Weekly Template Management Utility
// This utility manages weekly templates across the application

// New template format
export interface Session {
  id: string;
  type: 'GP' | 'IDTS' | 'Remote NR' | 'On-Call' | 'Onsite NR';
  startTime: string;
  endTime: string;
  assignedEmployees: string[];
  notes?: string;
}

export interface DaySchedule {
  day: number;
  date?: string;
  sessions: Session[];
}

export interface WeeklyTemplate {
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

// Old template format (for migration)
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

export interface OldWeeklyTemplate {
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

const STORAGE_KEY = 'rota_weekly_templates';

// Check if template is old format
function isOldTemplate(template: any): template is OldWeeklyTemplate {
  return template.weekSchedule && 
         template.weekSchedule[0] && 
         template.weekSchedule[0].sessions &&
         !Array.isArray(template.weekSchedule[0].sessions);
}

// Migration function to convert old templates to new format
function migrateOldTemplate(oldTemplate: OldWeeklyTemplate): WeeklyTemplate {
  const sessionTypeMap: { [key: string]: Session['type'] } = {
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

// Get all weekly templates (with automatic migration)
export function getWeeklyTemplates(): WeeklyTemplate[] {
  if (typeof window === 'undefined') return [];
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    
    const templates = JSON.parse(stored);
    
    // Check if any templates need migration
    let needsMigration = false;
    const migratedTemplates = templates.map((template: any) => {
      if (isOldTemplate(template)) {
        needsMigration = true;
        return migrateOldTemplate(template);
      }
      return template as WeeklyTemplate;
    });
    
    // Save migrated templates back to storage
    if (needsMigration) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(migratedTemplates));
      console.log('Templates migrated to new format');
    }
    
    return migratedTemplates;
  } catch (error) {
    console.error('Error loading weekly templates:', error);
    return [];
  }
}

// Save a weekly template
export function saveWeeklyTemplate(template: WeeklyTemplate): void {
  if (typeof window === 'undefined') return;
  
  try {
    const templates = getWeeklyTemplates();
    const existingIndex = templates.findIndex(t => t.id === template.id);
    
    if (existingIndex >= 0) {
      templates[existingIndex] = template;
    } else {
      templates.push(template);
    }
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(templates));
    
    // Emit event to notify other components
    window.dispatchEvent(new CustomEvent('weeklyTemplatesUpdated', {
      detail: { templates }
    }));
  } catch (error) {
    console.error('Error saving weekly template:', error);
  }
}

// Delete a weekly template
export function deleteWeeklyTemplate(templateId: string): void {
  if (typeof window === 'undefined') return;
  
  try {
    const templates = getWeeklyTemplates();
    const filtered = templates.filter(t => t.id !== templateId);
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    
    // Emit event to notify other components
    window.dispatchEvent(new CustomEvent('weeklyTemplatesUpdated', {
      detail: { templates: filtered }
    }));
  } catch (error) {
    console.error('Error deleting weekly template:', error);
  }
}

// Get templates for a specific location
export function getTemplatesForLocation(location: string): WeeklyTemplate[] {
  return getWeeklyTemplates().filter(t => t.location === location && t.isActive);
}

// Get a specific template by ID
export function getTemplateById(templateId: string): WeeklyTemplate | null {
  const templates = getWeeklyTemplates();
  return templates.find(t => t.id === templateId) || null;
}

// Initialize with default templates if none exist
export function initializeDefaultTemplates(locations: string[]): void {
  const existing = getWeeklyTemplates();
  if (existing.length > 0) return;
  
  const defaultTemplates: WeeklyTemplate[] = locations.slice(0, 5).map((location, index) => {
    const sessions: Session[] = [];
    
    // Create GP sessions for weekdays (Mon-Fri)
    for (let day = 0; day < 7; day++) {
      if (day < 5) { // Monday to Friday
        sessions.push({
          id: `session_${day}_gp_${Date.now()}_${Math.random()}`,
          type: 'GP',
          startTime: '08:00',
          endTime: '17:00',
          assignedEmployees: [],
          notes: ''
        });
      }
    }
    
    return {
      id: `default_${index}_${Date.now()}`,
      location,
      name: `Standard Week - ${location}`,
      description: `Default weekly schedule for ${location}`,
      weekSchedule: Array.from({ length: 7 }, (_, day) => ({
        day,
        sessions: day < 5 ? [{
          id: `session_${day}_gp_${Date.now()}_${Math.random()}`,
          type: 'GP' as const,
          startTime: '08:00',
          endTime: '17:00',
          assignedEmployees: [],
          notes: ''
        }] : []
      })),
      isActive: true,
      createdBy: 'System',
      createdAt: new Date().toISOString(),
      lastModified: new Date().toISOString()
    };
  });
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultTemplates));
}

// Export templates as JSON for backup
export function exportTemplates(): string {
  const templates = getWeeklyTemplates();
  return JSON.stringify(templates, null, 2);
}

// Import templates from JSON
export function importTemplates(jsonString: string): boolean {
  try {
    const templates = JSON.parse(jsonString) as WeeklyTemplate[];
    
    // Validate structure
    if (!Array.isArray(templates)) {
      throw new Error('Invalid template format');
    }
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(templates));
    
    // Emit event to notify other components
    window.dispatchEvent(new CustomEvent('weeklyTemplatesUpdated', {
      detail: { templates }
    }));
    
    return true;
  } catch (error) {
    console.error('Error importing templates:', error);
    return false;
  }
}

// Clear all templates (useful for testing or reset)
export function clearAllTemplates(): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.removeItem(STORAGE_KEY);
    
    // Emit event to notify other components
    window.dispatchEvent(new CustomEvent('weeklyTemplatesUpdated', {
      detail: { templates: [] }
    }));
  } catch (error) {
    console.error('Error clearing templates:', error);
  }
}

// Force migrate all templates
export function migrateAllTemplates(): boolean {
  try {
    const templates = getWeeklyTemplates();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(templates));
    return true;
  } catch (error) {
    console.error('Error migrating templates:', error);
    return false;
  }
}