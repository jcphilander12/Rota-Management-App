// Template Initialization Utility
// This utility creates default rota templates for all locations in the system

import { getAllLocations } from './dataHelpers';
import { WeeklyTemplate, saveWeeklyTemplate } from './templateManager';

// Default time configurations for different location types
const DEFAULT_TIMES = {
  Prison: {
    AM: { startTime: '08:00', endTime: '13:00' },
    PM: { startTime: '13:00', endTime: '18:00' },
    Remote: { startTime: '09:00', endTime: '17:00' }
  },
  'Immigration Removal Centre': {
    AM: { startTime: '08:30', endTime: '13:30' },
    PM: { startTime: '13:30', endTime: '18:30' },
    Remote: { startTime: '09:00', endTime: '17:00' }
  },
  'Secure Training Centre': {
    AM: { startTime: '08:00', endTime: '13:00' },
    PM: { startTime: '13:00', endTime: '18:00' },
    Remote: { startTime: '09:00', endTime: '17:00' }
  },
  'Admin Office': {
    AM: { startTime: '09:00', endTime: '13:00' },
    PM: { startTime: '13:00', endTime: '17:00' },
    Remote: { startTime: '09:00', endTime: '17:00' }
  },
  default: {
    AM: { startTime: '08:00', endTime: '13:00' },
    PM: { startTime: '13:00', endTime: '18:00' },
    Remote: { startTime: '09:00', endTime: '17:00' }
  }
};

// Create a standard 5-day week template (Monday-Friday)
function createStandardWeekTemplate(
  location: string,
  locationType: string,
  templateName: string,
  description: string,
  createdBy: string = 'System'
): WeeklyTemplate {
  const times = DEFAULT_TIMES[locationType as keyof typeof DEFAULT_TIMES] || DEFAULT_TIMES.default;
  
  return {
    id: `template_${location.replace(/[^a-zA-Z0-9]/g, '_')}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    location,
    name: templateName,
    description,
    weekSchedule: Array.from({ length: 7 }, (_, day) => ({
      day,
      sessions: {
        AM: { 
          enabled: day >= 1 && day <= 5, // Monday (1) to Friday (5)
          startTime: times.AM.startTime,
          endTime: times.AM.endTime
        },
        PM: { 
          enabled: day >= 1 && day <= 5, // Monday (1) to Friday (5)
          startTime: times.PM.startTime,
          endTime: times.PM.endTime
        },
        Remote: { 
          enabled: false, 
          startTime: times.Remote.startTime,
          endTime: times.Remote.endTime
        }
      }
    })),
    isActive: true,
    createdBy,
    createdAt: new Date().toISOString(),
    lastModified: new Date().toISOString()
  };
}

// Create a 7-day week template (includes weekends)
function createFullWeekTemplate(
  location: string,
  locationType: string,
  templateName: string,
  description: string,
  createdBy: string = 'System'
): WeeklyTemplate {
  const times = DEFAULT_TIMES[locationType as keyof typeof DEFAULT_TIMES] || DEFAULT_TIMES.default;
  
  return {
    id: `template_${location.replace(/[^a-zA-Z0-9]/g, '_')}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    location,
    name: templateName,
    description,
    weekSchedule: Array.from({ length: 7 }, (_, day) => ({
      day,
      sessions: {
        AM: { 
          enabled: true, // All days enabled
          startTime: times.AM.startTime,
          endTime: times.AM.endTime
        },
        PM: { 
          enabled: true, // All days enabled
          startTime: times.PM.startTime,
          endTime: times.PM.endTime
        },
        Remote: { 
          enabled: false, 
          startTime: times.Remote.startTime,
          endTime: times.Remote.endTime
        }
      }
    })),
    isActive: true,
    createdBy,
    createdAt: new Date().toISOString(),
    lastModified: new Date().toISOString()
  };
}

// Create a hybrid template with some remote days
function createHybridTemplate(
  location: string,
  locationType: string,
  templateName: string,
  description: string,
  createdBy: string = 'System'
): WeeklyTemplate {
  const times = DEFAULT_TIMES[locationType as keyof typeof DEFAULT_TIMES] || DEFAULT_TIMES.default;
  
  return {
    id: `template_${location.replace(/[^a-zA-Z0-9]/g, '_')}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    location,
    name: templateName,
    description,
    weekSchedule: Array.from({ length: 7 }, (_, day) => {
      // Monday, Tuesday, Thursday: On-site AM & PM
      // Wednesday, Friday: Remote only
      // Weekend: Off
      const isOnSiteDay = day === 1 || day === 2 || day === 4; // Mon, Tue, Thu
      const isRemoteDay = day === 3 || day === 5; // Wed, Fri
      
      return {
        day,
        sessions: {
          AM: { 
            enabled: isOnSiteDay,
            startTime: times.AM.startTime,
            endTime: times.AM.endTime
          },
          PM: { 
            enabled: isOnSiteDay,
            startTime: times.PM.startTime,
            endTime: times.PM.endTime
          },
          Remote: { 
            enabled: isRemoteDay,
            startTime: times.Remote.startTime,
            endTime: times.Remote.endTime
          }
        }
      };
    }),
    isActive: true,
    createdBy,
    createdAt: new Date().toISOString(),
    lastModified: new Date().toISOString()
  };
}

// Initialize all location templates
export function initializeAllLocationTemplates(createdBy: string = 'System'): {
  success: boolean;
  templatesCreated: number;
  locations: string[];
  errors: string[];
} {
  const results = {
    success: true,
    templatesCreated: 0,
    locations: [] as string[],
    errors: [] as string[]
  };

  try {
    const locations = getAllLocations();
    
    if (!locations || locations.length === 0) {
      results.success = false;
      results.errors.push('No locations found in the system');
      return results;
    }

    // Create templates for each location
    locations.forEach(location => {
      try {
        const locationName = location.name;
        const locationType = location.type;

        // Template 1: Standard Week (Monday-Friday)
        const standardTemplate = createStandardWeekTemplate(
          locationName,
          locationType,
          `Standard Week`,
          `Monday to Friday schedule for ${locationName}`,
          createdBy
        );
        saveWeeklyTemplate(standardTemplate);
        results.templatesCreated++;

        // Template 2: Full Week (7 days)
        const fullWeekTemplate = createFullWeekTemplate(
          locationName,
          locationType,
          `7-Day Coverage`,
          `Full week including weekends for ${locationName}`,
          createdBy
        );
        saveWeeklyTemplate(fullWeekTemplate);
        results.templatesCreated++;

        // Template 3: Hybrid (On-site + Remote)
        const hybridTemplate = createHybridTemplate(
          locationName,
          locationType,
          `Hybrid Schedule`,
          `Mixed on-site and remote working schedule for ${locationName}`,
          createdBy
        );
        saveWeeklyTemplate(hybridTemplate);
        results.templatesCreated++;

        results.locations.push(locationName);
      } catch (error) {
        const errorMsg = `Failed to create templates for ${location.name}: ${error instanceof Error ? error.message : 'Unknown error'}`;
        results.errors.push(errorMsg);
        console.error(errorMsg);
      }
    });

    if (results.errors.length > 0) {
      results.success = false;
    }

  } catch (error) {
    results.success = false;
    results.errors.push(`Template initialization failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    console.error('Template initialization error:', error);
  }

  return results;
}

// Initialize templates for specific locations only
export function initializeTemplatesForLocations(
  locationNames: string[],
  createdBy: string = 'System'
): {
  success: boolean;
  templatesCreated: number;
  locations: string[];
  errors: string[];
} {
  const results = {
    success: true,
    templatesCreated: 0,
    locations: [] as string[],
    errors: [] as string[]
  };

  try {
    const allLocations = getAllLocations();
    const selectedLocations = allLocations.filter(loc => 
      locationNames.includes(loc.name)
    );

    if (selectedLocations.length === 0) {
      results.success = false;
      results.errors.push('No matching locations found');
      return results;
    }

    selectedLocations.forEach(location => {
      try {
        const locationName = location.name;
        const locationType = location.type;

        // Create all three template types for each location
        const templates = [
          createStandardWeekTemplate(locationName, locationType, `Standard Week`, 
            `Monday to Friday schedule for ${locationName}`, createdBy),
          createFullWeekTemplate(locationName, locationType, `7-Day Coverage`, 
            `Full week including weekends for ${locationName}`, createdBy),
          createHybridTemplate(locationName, locationType, `Hybrid Schedule`, 
            `Mixed on-site and remote working schedule for ${locationName}`, createdBy)
        ];

        templates.forEach(template => {
          saveWeeklyTemplate(template);
          results.templatesCreated++;
        });

        results.locations.push(locationName);
      } catch (error) {
        const errorMsg = `Failed to create templates for ${location.name}: ${error instanceof Error ? error.message : 'Unknown error'}`;
        results.errors.push(errorMsg);
        console.error(errorMsg);
      }
    });

  } catch (error) {
    results.success = false;
    results.errors.push(`Template initialization failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    console.error('Template initialization error:', error);
  }

  return results;
}

// Get initialization status
export function getTemplateInitializationStatus(): {
  isInitialized: boolean;
  locationCount: number;
  locationsWithTemplates: string[];
  locationsWithoutTemplates: string[];
} {
  const allLocations = getAllLocations();
  const { getTemplatesForLocation } = require('./templateManager');
  
  const locationsWithTemplates: string[] = [];
  const locationsWithoutTemplates: string[] = [];

  allLocations.forEach(location => {
    const templates = getTemplatesForLocation(location.name);
    if (templates && templates.length > 0) {
      locationsWithTemplates.push(location.name);
    } else {
      locationsWithoutTemplates.push(location.name);
    }
  });

  return {
    isInitialized: locationsWithoutTemplates.length === 0,
    locationCount: allLocations.length,
    locationsWithTemplates,
    locationsWithoutTemplates
  };
}
