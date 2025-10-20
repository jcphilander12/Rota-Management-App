// Shift Generator Utility
// Generates shifts from templates for specific weeks

import { WeeklyTemplate, Session } from './templateManager';

export interface GeneratedShift {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  location: string;
  sessionType: Session['type'];
  assignedEmployeeIds: string[];
  status: 'vacant' | 'filled';
  notes?: string;
  templateId: string;
  templateName: string;
}

const STORAGE_KEY = 'rota_generated_shifts';

// Get start of week (Monday)
function getWeekStart(date: Date): Date {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Adjust when day is Sunday
  return new Date(d.setDate(diff));
}

// Format date as YYYY-MM-DD
function formatDate(date: Date): string {
  return date.toISOString().split('T')[0];
}

// Generate shifts from a template for a specific week
export function generateShiftsFromTemplate(
  template: WeeklyTemplate,
  weekStartDate: Date
): GeneratedShift[] {
  const shifts: GeneratedShift[] = [];
  const weekStart = getWeekStart(weekStartDate);

  template.weekSchedule.forEach((daySchedule) => {
    const date = new Date(weekStart);
    date.setDate(weekStart.getDate() + daySchedule.day);
    const dateStr = formatDate(date);

    daySchedule.sessions.forEach((session) => {
      const shift: GeneratedShift = {
        id: `shift_${template.id}_${dateStr}_${session.id}_${Date.now()}_${Math.random()}`,
        date: dateStr,
        startTime: session.startTime,
        endTime: session.endTime,
        location: template.location,
        sessionType: session.type,
        assignedEmployeeIds: session.assignedEmployees,
        status: session.assignedEmployees.length > 0 ? 'filled' : 'vacant',
        notes: session.notes,
        templateId: template.id,
        templateName: template.name
      };
      shifts.push(shift);
    });
  });

  return shifts;
}

// Save generated shifts to storage
export function saveGeneratedShifts(shifts: GeneratedShift[]): void {
  if (typeof window === 'undefined') return;

  try {
    const existing = getGeneratedShifts();
    const combined = [...existing, ...shifts];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(combined));

    // Emit event to notify other components
    window.dispatchEvent(new CustomEvent('generatedShiftsUpdated', {
      detail: { shifts: combined }
    }));
  } catch (error) {
    console.error('Error saving generated shifts:', error);
  }
}

// Get all generated shifts
export function getGeneratedShifts(): GeneratedShift[] {
  if (typeof window === 'undefined') return [];

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading generated shifts:', error);
    return [];
  }
}

// Get generated shifts for a specific location
export function getGeneratedShiftsForLocation(location: string): GeneratedShift[] {
  return getGeneratedShifts().filter(shift => shift.location === location);
}

// Get generated shifts for a specific week
export function getGeneratedShiftsForWeek(weekStartDate: Date): GeneratedShift[] {
  const weekStart = getWeekStart(weekStartDate);
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 6);

  const weekStartStr = formatDate(weekStart);
  const weekEndStr = formatDate(weekEnd);

  return getGeneratedShifts().filter(shift => {
    return shift.date >= weekStartStr && shift.date <= weekEndStr;
  });
}

// Get generated shifts for a specific location and week
export function getGeneratedShiftsForLocationAndWeek(
  location: string,
  weekStartDate: Date
): GeneratedShift[] {
  const weekShifts = getGeneratedShiftsForWeek(weekStartDate);
  return weekShifts.filter(shift => shift.location === location);
}

// Delete generated shifts for a specific week
export function deleteGeneratedShiftsForWeek(weekStartDate: Date): void {
  if (typeof window === 'undefined') return;

  try {
    const weekStart = getWeekStart(weekStartDate);
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 6);

    const weekStartStr = formatDate(weekStart);
    const weekEndStr = formatDate(weekEnd);

    const allShifts = getGeneratedShifts();
    const filtered = allShifts.filter(shift => {
      return shift.date < weekStartStr || shift.date > weekEndStr;
    });

    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));

    // Emit event to notify other components
    window.dispatchEvent(new CustomEvent('generatedShiftsUpdated', {
      detail: { shifts: filtered }
    }));
  } catch (error) {
    console.error('Error deleting generated shifts:', error);
  }
}

// Delete all generated shifts for a location
export function deleteAllGeneratedShiftsForLocation(location: string): void {
  if (typeof window === 'undefined') return;

  try {
    const allShifts = getGeneratedShifts();
    const filtered = allShifts.filter(shift => shift.location !== location);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));

    // Emit event to notify other components
    window.dispatchEvent(new CustomEvent('generatedShiftsUpdated', {
      detail: { shifts: filtered }
    }));
  } catch (error) {
    console.error('Error deleting generated shifts:', error);
  }
}

// Clear all generated shifts
export function clearAllGeneratedShifts(): void {
  if (typeof window === 'undefined') return;

  try {
    localStorage.removeItem(STORAGE_KEY);

    // Emit event to notify other components
    window.dispatchEvent(new CustomEvent('generatedShiftsUpdated', {
      detail: { shifts: [] }
    }));
  } catch (error) {
    console.error('Error clearing generated shifts:', error);
  }
}

// Delete a specific shift
export function deleteGeneratedShift(shiftId: string): void {
  if (typeof window === 'undefined') return;

  try {
    const allShifts = getGeneratedShifts();
    const filtered = allShifts.filter(shift => shift.id !== shiftId);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));

    // Emit event to notify other components
    window.dispatchEvent(new CustomEvent('generatedShiftsUpdated', {
      detail: { shifts: filtered }
    }));
  } catch (error) {
    console.error('Error deleting shift:', error);
  }
}

// Update a specific shift
export function updateGeneratedShift(shiftId: string, updates: Partial<GeneratedShift>): void {
  if (typeof window === 'undefined') return;

  try {
    const allShifts = getGeneratedShifts();
    const updated = allShifts.map(shift =>
      shift.id === shiftId ? { ...shift, ...updates } : shift
    );

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

    // Emit event to notify other components
    window.dispatchEvent(new CustomEvent('generatedShiftsUpdated', {
      detail: { shifts: updated }
    }));
  } catch (error) {
    console.error('Error updating shift:', error);
  }
}
