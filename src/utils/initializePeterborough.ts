// Initialize Peterborough Location with Employee Profiles and Default Template

import { WeeklyTemplate, Session, DaySchedule, saveWeeklyTemplate } from './templateManager';

// Employee ID mapping for Peterborough staff
const PETERBOROUGH_EMPLOYEES = {
  'Mehboub Ahmed': 'emp_mehboub_ahmed',
  'Rebecca Ward': 'emp_rebecca_ward',
  'Yomi Ajibade Yomi Salami': 'emp_yomi_ajibade_yomi_salami',
  'Jane Hartree': 'emp_jane_hartree',
  'Talat Ahmed': 'emp_talat_ahmed',
  'Obi Onuekwe': 'emp_obi_onuekwe',
  'Sameena Ajmal': 'emp_sameena_ajmal',
  'Haroon Sayed': 'emp_haroon_sayed'
};

// Create Peterborough default template based on the specified schedule
export function createPeterboroughDefaultTemplate(): WeeklyTemplate {
  const location = 'HMP Peterborough';
  const templateId = `template_peterborough_default_${Date.now()}`;
  
  // Initialize 7 days with empty sessions
  const weekSchedule: DaySchedule[] = Array.from({ length: 7 }, (_, day) => ({
    day,
    sessions: []
  }));

  // Helper to create session
  const createSession = (
    type: 'GP' | 'IDTS' | 'Remote NR' | 'On-Call' | 'Onsite NR',
    startTime: string,
    endTime: string,
    employeeNames: string[]
  ): Session => ({
    id: `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    type,
    startTime,
    endTime,
    assignedEmployees: employeeNames.map(name => PETERBOROUGH_EMPLOYEES[name as keyof typeof PETERBOROUGH_EMPLOYEES]),
    notes: ''
  });

  // Monday (day 0) - Feb 24
  weekSchedule[0].sessions = [
    createSession('GP', '09:00', '17:00', ['Mehboub Ahmed']),
    createSession('IDTS', '09:00', '17:00', ['Rebecca Ward']),
    createSession('Onsite NR', '18:00', '22:00', ['Yomi Ajibade Yomi Salami'])
  ];

  // Tuesday (day 1) - Feb 25
  weekSchedule[1].sessions = [
    createSession('GP', '09:00', '17:00', ['Rebecca Ward']),
    createSession('IDTS', '09:00', '17:00', ['Jane Hartree']),
    createSession('Onsite NR', '18:00', '22:00', ['Talat Ahmed'])
  ];

  // Wednesday (day 2) - Feb 26
  weekSchedule[2].sessions = [
    createSession('GP', '09:00', '17:00', ['Obi Onuekwe']),
    createSession('IDTS', '09:00', '17:00', ['Sameena Ajmal'])
  ];

  // Thursday (day 3) - Feb 27
  weekSchedule[3].sessions = [
    createSession('GP', '09:00', '17:00', ['Mehboub Ahmed']),
    createSession('IDTS', '09:00', '17:00', ['Rebecca Ward'])
  ];

  // Friday (day 4) - Feb 28
  weekSchedule[4].sessions = [
    createSession('GP', '09:00', '17:00', ['Mehboub Ahmed']),
    createSession('GP', '09:00', '17:00', ['Rebecca Ward']),
    createSession('Onsite NR', '18:00', '22:00', ['Haroon Sayed'])
  ];

  // Saturday (day 5) - Feb 29 (note: 2025 is not a leap year, but keeping as requested)
  weekSchedule[5].sessions = [
    createSession('Onsite NR', '14:00', '18:00', ['Haroon Sayed'])
  ];

  // Sunday (day 6) - Mar 1
  weekSchedule[6].sessions = [
    createSession('Onsite NR', '10:00', '13:00', ['Haroon Sayed'])
  ];

  const template: WeeklyTemplate = {
    id: templateId,
    location,
    name: 'Peterborough Default Schedule',
    description: 'Default weekly schedule for HMP Peterborough with assigned staff and session types',
    weekSchedule,
    isActive: true,
    createdBy: 'System',
    createdAt: new Date().toISOString(),
    lastModified: new Date().toISOString()
  };

  return template;
}

// Initialize employee profiles for Peterborough staff
export function initializePeterboroughEmployees(): void {
  if (typeof window === 'undefined') return;

  try {
    const existingEmployees = localStorage.getItem('rota_employees');
    const employees = existingEmployees ? JSON.parse(existingEmployees) : [];

    const peterboroughEmployees = [
      {
        id: PETERBOROUGH_EMPLOYEES['Mehboub Ahmed'],
        name: 'Mehboub Ahmed',
        email: 'mehboub.ahmed@drpa.com',
        phone: '',
        role: 'GP',
        locations: ['HMP Peterborough'],
        qualifications: [],
        notes: 'GP - Mon, Thu, Fri',
        isActive: true,
        createdAt: new Date().toISOString()
      },
      {
        id: PETERBOROUGH_EMPLOYEES['Rebecca Ward'],
        name: 'Rebecca Ward',
        email: 'rebecca.ward@drpa.com',
        phone: '',
        role: 'GP/IDTS',
        locations: ['HMP Peterborough', 'HMP Bedford'],
        qualifications: [],
        notes: 'IDTS - Mon, Thu; GP - Tue, Fri',
        isActive: true,
        createdAt: new Date().toISOString()
      },
      {
        id: PETERBOROUGH_EMPLOYEES['Yomi Ajibade Yomi Salami'],
        name: 'Yomi Ajibade Yomi Salami',
        email: 'yomi.salami@drpa.com',
        phone: '',
        role: 'ANP',
        locations: ['HMP Peterborough', 'HMP Bedford', 'HMP Bristol'],
        qualifications: [],
        notes: 'Onsite NR - Mon 18:00-22:00',
        isActive: true,
        createdAt: new Date().toISOString()
      },
      {
        id: PETERBOROUGH_EMPLOYEES['Jane Hartree'],
        name: 'Jane Hartree',
        email: 'jane.hartree@drpa.com',
        phone: '',
        role: 'GP',
        locations: ['HMP Peterborough', 'HMP Bedford'],
        qualifications: [],
        notes: 'IDTS - Tue',
        isActive: true,
        createdAt: new Date().toISOString()
      },
      {
        id: PETERBOROUGH_EMPLOYEES['Talat Ahmed'],
        name: 'Talat Ahmed',
        email: 'talat.ahmed@drpa.com',
        phone: '',
        role: 'GP',
        locations: ['HMP Peterborough', 'Gatwick IRC', 'HMP Bristol'],
        qualifications: [],
        notes: 'Onsite NR - Tue 18:00-22:00',
        isActive: true,
        createdAt: new Date().toISOString()
      },
      {
        id: PETERBOROUGH_EMPLOYEES['Obi Onuekwe'],
        name: 'Obi Onuekwe',
        email: 'obi.onuekwe@drpa.com',
        phone: '',
        role: 'GP',
        locations: ['HMP Peterborough'],
        qualifications: [],
        notes: 'GP - Wed',
        isActive: true,
        createdAt: new Date().toISOString()
      },
      {
        id: PETERBOROUGH_EMPLOYEES['Sameena Ajmal'],
        name: 'Sameena Ajmal',
        email: 'sameena.ajmal@drpa.com',
        phone: '',
        role: 'GP',
        locations: ['HMP Peterborough'],
        qualifications: [],
        notes: 'IDTS - Wed',
        isActive: true,
        createdAt: new Date().toISOString()
      },
      {
        id: PETERBOROUGH_EMPLOYEES['Haroon Sayed'],
        name: 'Haroon Sayed',
        email: 'haroon.sayed@drpa.com',
        phone: '',
        role: 'ANP',
        locations: ['HMP Peterborough', 'Gatwick IRC'],
        qualifications: [],
        notes: 'Onsite NR - Fri 18:00-22:00, Sat 14:00-18:00, Sun 10:00-13:00',
        isActive: true,
        createdAt: new Date().toISOString()
      }
    ];

    // Check if employees already exist and only add new ones
    peterboroughEmployees.forEach(newEmp => {
      const exists = employees.find((emp: any) => emp.id === newEmp.id || emp.name === newEmp.name);
      if (!exists) {
        employees.push(newEmp);
      } else {
        // Update locations if employee exists
        const index = employees.findIndex((emp: any) => emp.id === newEmp.id || emp.name === newEmp.name);
        if (index >= 0) {
          const existingLocations = employees[index].locations || [];
          const combinedLocations = [...new Set([...existingLocations, ...newEmp.locations])];
          employees[index].locations = combinedLocations;
        }
      }
    });

    localStorage.setItem('rota_employees', JSON.stringify(employees));
    console.log('Peterborough employee profiles initialized successfully');
  } catch (error) {
    console.error('Error initializing Peterborough employees:', error);
  }
}

// Initialize both employees and template for Peterborough
export function initializePeterborough(): {
  success: boolean;
  message: string;
  employeesAdded: number;
  templateCreated: boolean;
} {
  const result = {
    success: false,
    message: '',
    employeesAdded: 0,
    templateCreated: false
  };

  try {
    // Initialize employees
    initializePeterboroughEmployees();
    result.employeesAdded = 8; // All 8 Peterborough employees

    // Create and save default template
    const template = createPeterboroughDefaultTemplate();
    saveWeeklyTemplate(template);
    result.templateCreated = true;

    result.success = true;
    result.message = 'Peterborough location initialized successfully with 8 employee profiles and default template';
  } catch (error) {
    result.message = `Failed to initialize Peterborough: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error('Peterborough initialization error:', error);
  }

  return result;
}

// Export employee mapping for use in other components
export { PETERBOROUGH_EMPLOYEES };
