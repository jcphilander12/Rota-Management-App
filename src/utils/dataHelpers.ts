// Common data helper utilities
import { locationData } from '../data/locationData';

// Data transformation utilities
export const formatDate = (date: string | Date): string => {
  try {
    const d = new Date(date);
    return d.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  } catch (error) {
    return 'Invalid Date';
  }
};

export const formatTime = (time: string): string => {
  try {
    const [hours, minutes] = time.split(':');
    const hour24 = parseInt(hours, 10);
    const hour12 = hour24 === 0 ? 12 : hour24 > 12 ? hour24 - 12 : hour24;
    const ampm = hour24 >= 12 ? 'PM' : 'AM';
    return `${hour12}:${minutes} ${ampm}`;
  } catch (error) {
    return time;
  }
};

export const formatDateTime = (dateTime: string | Date): string => {
  try {
    const d = new Date(dateTime);
    return d.toLocaleString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch (error) {
    return 'Invalid DateTime';
  }
};

// Location data helpers
export const getAllLocations = () => {
  const uniqueLocations = new Map();
  
  locationData.forEach(item => {
    if (!uniqueLocations.has(item['Location Name'])) {
      uniqueLocations.set(item['Location Name'], {
        id: item['Location Code'],
        name: item['Location Name'],
        code: item['Location Code'],
        address: item['Location Address'],
        timezone: item['Timezone'] || 'Europe/London',
        type: getLocationType(item['Location Name'])
      });
    }
  });
  
  return Array.from(uniqueLocations.values());
};

export const getAllTeams = () => {
  return locationData.map((item, index) => ({
    id: `team_${index}`,
    name: item['Team Name'],
    location: item['Location Name'],
    locationCode: item['Location Code'],
    employees: item.Employees.split(';').filter(emp => emp.trim()),
    employeeCount: item.Employees.split(';').filter(emp => emp.trim()).length
  }));
};

export const getTeamsByLocation = (locationName: string) => {
  return locationData
    .filter(item => item['Location Name'] === locationName)
    .map((item, index) => ({
      id: `team_${locationName}_${index}`,
      name: item['Team Name'],
      location: item['Location Name'],
      locationCode: item['Location Code'],
      employees: item.Employees.split(';').filter(emp => emp.trim()),
      employeeCount: item.Employees.split(';').filter(emp => emp.trim()).length
    }));
};

export const getAllEmployees = () => {
  const employeeSet = new Set<string>();
  
  locationData.forEach(item => {
    item.Employees.split(';').forEach(emp => {
      const trimmedEmp = emp.trim();
      if (trimmedEmp) {
        employeeSet.add(trimmedEmp);
      }
    });
  });
  
  return Array.from(employeeSet).map((name, index) => ({
    id: `emp_${index}`,
    name: name.trim(),
    role: getEmployeeRole(name),
    status: 'active' as const,
    locations: getEmployeeLocations(name),
    teams: getEmployeeTeams(name)
  }));
};

export const getEmployeeLocations = (employeeName: string) => {
  return locationData
    .filter(item => item.Employees.includes(employeeName))
    .map(item => ({
      name: item['Location Name'],
      code: item['Location Code'],
      team: item['Team Name']
    }));
};

export const getEmployeeTeams = (employeeName: string) => {
  return locationData
    .filter(item => item.Employees.includes(employeeName))
    .map(item => item['Team Name']);
};

// Helper to determine location type
export const getLocationType = (locationName: string): string => {
  if (locationName.startsWith('HMP')) return 'Prison';
  if (locationName.includes('IRC')) return 'Immigration Removal Centre';
  if (locationName.includes('STC')) return 'Secure Training Centre';
  if (locationName.includes('DrPA')) return 'Admin Office';
  return 'Other';
};

// Helper to determine employee role based on name patterns
export const getEmployeeRole = (employeeName: string): 'gp' | 'anp' | 'admin' => {
  if (employeeName.toLowerCase().includes('admin')) return 'admin';
  // For demo purposes, randomly assign GP or ANP
  return Math.random() > 0.3 ? 'gp' : 'anp';
};

// Helper to convert employee ID to readable name
export const getEmployeeNameFromId = (employeeId: string): string => {
  // If it's already a name (doesn't start with emp_), return as is
  if (!employeeId.startsWith('emp_')) {
    return employeeId;
  }

  // Get all employees and find by ID
  const employees = getAllEmployees();
  const employee = employees.find(emp => emp.id === employeeId);
  if (employee) {
    return employee.name;
  }

  // Fallback: Convert ID to readable name
  // emp_husein_oozeerally -> Husein Oozeerally
  const namePart = employeeId.replace('emp_', '').replace(/_/g, ' ');
  return namePart
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

// Statistics helpers
export const getLocationStats = () => {
  const locations = getAllLocations();
  const teams = getAllTeams();
  const employees = getAllEmployees();
  
  return {
    totalLocations: locations.length,
    totalTeams: teams.length,
    totalEmployees: employees.length,
    averageTeamSize: Math.round(employees.length / teams.length),
    locationTypes: {
      prisons: locations.filter(l => l.type === 'Prison').length,
      ircCentres: locations.filter(l => l.type === 'Immigration Removal Centre').length,
      adminOffices: locations.filter(l => l.type === 'Admin Office').length,
      other: locations.filter(l => l.type === 'Other').length
    }
  };
};

// Search and filtering utilities
export const searchEmployees = (query: string) => {
  const employees = getAllEmployees();
  const lowerQuery = query.toLowerCase();
  
  return employees.filter(emp =>
    emp.name.toLowerCase().includes(lowerQuery) ||
    emp.role.toLowerCase().includes(lowerQuery) ||
    emp.locations.some(loc => 
      loc.name.toLowerCase().includes(lowerQuery) ||
      loc.code.toLowerCase().includes(lowerQuery)
    )
  );
};

export const searchLocations = (query: string) => {
  const locations = getAllLocations();
  const lowerQuery = query.toLowerCase();
  
  return locations.filter(loc =>
    loc.name.toLowerCase().includes(lowerQuery) ||
    loc.code.toLowerCase().includes(lowerQuery) ||
    loc.type.toLowerCase().includes(lowerQuery) ||
    loc.address.toLowerCase().includes(lowerQuery)
  );
};

export const searchTeams = (query: string) => {
  const teams = getAllTeams();
  const lowerQuery = query.toLowerCase();
  
  return teams.filter(team =>
    team.name.toLowerCase().includes(lowerQuery) ||
    team.location.toLowerCase().includes(lowerQuery) ||
    team.locationCode.toLowerCase().includes(lowerQuery)
  );
};

// Validation utilities
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validateRate = (rate: number): boolean => {
  return !isNaN(rate) && rate > 0 && rate <= 200; // Reasonable rate range
};

export const validateTimeRange = (startTime: string, endTime: string): boolean => {
  try {
    const start = new Date(`1970-01-01T${startTime}`);
    const end = new Date(`1970-01-01T${endTime}`);
    return start < end;
  } catch (error) {
    return false;
  }
};

// Local storage utilities
export const saveToLocalStorage = (key: string, data: any): void => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error(`Error saving to localStorage for key ${key}:`, error);
  }
};

export const loadFromLocalStorage = (key: string, defaultValue: any = null): any => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error loading from localStorage for key ${key}:`, error);
    return defaultValue;
  }
};

export const removeFromLocalStorage = (key: string): void => {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error(`Error removing from localStorage for key ${key}:`, error);
  }
};

// Generate unique IDs
export const generateId = (prefix: string = 'id'): string => {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

// Deep clone utility
export const deepClone = <T,>(obj: T): T => {
  if (obj === null || typeof obj !== 'object') return obj;
  if (obj instanceof Date) return new Date(obj.getTime()) as any;
  if (obj instanceof Array) return obj.map(item => deepClone(item)) as any;
  if (typeof obj === 'object') {
    const clonedObj = {} as any;
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        clonedObj[key] = deepClone(obj[key]);
      }
    }
    return clonedObj;
  }
  return obj;
};

// Calculate working days between dates
export const calculateWorkingDays = (startDate: Date, endDate: Date): number => {
  let count = 0;
  const current = new Date(startDate);
  
  while (current <= endDate) {
    const dayOfWeek = current.getDay();
    if (dayOfWeek !== 0 && dayOfWeek !== 6) { // Not Sunday (0) or Saturday (6)
      count++;
    }
    current.setDate(current.getDate() + 1);
  }
  
  return count;
};

// Format currency
export const formatCurrency = (amount: number, currency: string = 'GBP'): string => {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: currency
  }).format(amount);
};

// Debounce utility
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

// Throttle utility
export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean;
  
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};