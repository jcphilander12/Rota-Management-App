// Mock API service for demo purposes
// In a real application, this would connect to actual backend APIs

import { 
  getAllLocations, 
  getAllTeams, 
  getAllEmployees, 
  getLocationStats,
  saveToLocalStorage,
  loadFromLocalStorage,
  generateId 
} from './dataHelpers';
import { LOCAL_STORAGE_KEYS, USER_ROLES } from './constants';
import { ErrorLogger, CustomError, ERROR_CODES } from './errorHandler';

// Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface RateRequest {
  id?: string;
  employeeId: string;
  employeeName: string;
  location: string;
  standardRate: number;
  overtimeRate?: number;
  weekendRate?: number;
  holidayRate?: number;
  startDate: string;
  endDate?: string;
  status: 'pending' | 'approved' | 'declined';
  requestedBy: string;
  requestedAt: string;
  approvedBy?: string;
  approvedAt?: string;
  declinedBy?: string;
  declinedAt?: string;
  notes?: string;
  budgetImpact?: number;
  isOverBudget?: boolean;
}

export interface TimeOffRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  type: 'annual_leave' | 'sick_leave' | 'maternity_leave' | 'paternity_leave' | 'study_leave' | 'other';
  startDate: string;
  endDate: string;
  reason: string;
  status: 'pending' | 'approved' | 'denied' | 'cancelled';
  requestedAt: string;
  requestedBy: string;
  approvedBy?: string;
  approvedAt?: string;
  deniedBy?: string;
  deniedAt?: string;
  cancelledAt?: string;
  notes?: string;
  workingDays: number;
}

export interface ShiftData {
  id: string;
  locationId: string;
  locationName: string;
  teamId: string;
  teamName: string;
  date: string;
  startTime: string;
  endTime: string;
  employeeId?: string;
  employeeName?: string;
  status: 'planned' | 'confirmed' | 'vacant' | 'cancelled';
  rate?: number;
  shiftType: 'regular' | 'overtime' | 'on_call' | 'emergency';
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

// Mock API class
export class ApiService {
  private static instance: ApiService;
  
  static getInstance(): ApiService {
    if (!ApiService.instance) {
      ApiService.instance = new ApiService();
    }
    return ApiService.instance;
  }

  // Simulate API delay
  private delay(ms: number = 300): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Auth APIs
  async login(email: string, password: string): Promise<ApiResponse<any>> {
    await this.delay();
    
    try {
      // Demo users authentication is handled in AuthProvider
      return { success: true, message: 'Login handled by AuthProvider' };
    } catch (error) {
      ErrorLogger.log(error as Error, 'ApiService.login');
      return { 
        success: false, 
        error: 'Login failed'
      };
    }
  }

  async logout(): Promise<ApiResponse<any>> {
    await this.delay(100);
    return { success: true, message: 'Logged out successfully' };
  }

  // Employee APIs
  async getEmployees(): Promise<ApiResponse<any[]>> {
    await this.delay();
    
    try {
      const employees = getAllEmployees();
      return { 
        success: true, 
        data: employees,
        message: `Retrieved ${employees.length} employees`
      };
    } catch (error) {
      ErrorLogger.log(error as Error, 'ApiService.getEmployees');
      return { 
        success: false, 
        error: 'Failed to retrieve employees'
      };
    }
  }

  async createEmployee(employeeData: any): Promise<ApiResponse<any>> {
    await this.delay();
    
    try {
      const newEmployee = {
        id: generateId('emp'),
        ...employeeData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      // In a real app, this would be saved to a database
      // For demo, we'll just return success
      return { 
        success: true, 
        data: newEmployee,
        message: 'Employee created successfully'
      };
    } catch (error) {
      ErrorLogger.log(error as Error, 'ApiService.createEmployee');
      return { 
        success: false, 
        error: 'Failed to create employee'
      };
    }
  }

  // Location APIs
  async getLocations(): Promise<ApiResponse<any[]>> {
    await this.delay();
    
    try {
      const locations = getAllLocations();
      return { 
        success: true, 
        data: locations,
        message: `Retrieved ${locations.length} locations`
      };
    } catch (error) {
      ErrorLogger.log(error as Error, 'ApiService.getLocations');
      return { 
        success: false, 
        error: 'Failed to retrieve locations'
      };
    }
  }

  // Team APIs
  async getTeams(): Promise<ApiResponse<any[]>> {
    await this.delay();
    
    try {
      const teams = getAllTeams();
      return { 
        success: true, 
        data: teams,
        message: `Retrieved ${teams.length} teams`
      };
    } catch (error) {
      ErrorLogger.log(error as Error, 'ApiService.getTeams');
      return { 
        success: false, 
        error: 'Failed to retrieve teams'
      };
    }
  }

  // Rate Management APIs
  async getRates(filters?: { employeeId?: string; location?: string }): Promise<ApiResponse<RateRequest[]>> {
    await this.delay();
    
    try {
      let rates = loadFromLocalStorage(LOCAL_STORAGE_KEYS.RATES_DATA, []);
      
      // Initialize with some demo data if empty
      if (rates.length === 0) {
        rates = this.generateDemoRates();
        saveToLocalStorage(LOCAL_STORAGE_KEYS.RATES_DATA, rates);
      }

      // Apply filters
      if (filters?.employeeId) {
        rates = rates.filter((rate: RateRequest) => rate.employeeId === filters.employeeId);
      }
      
      if (filters?.location) {
        rates = rates.filter((rate: RateRequest) => rate.location === filters.location);
      }

      return { 
        success: true, 
        data: rates,
        message: `Retrieved ${rates.length} rate requests`
      };
    } catch (error) {
      ErrorLogger.log(error as Error, 'ApiService.getRates');
      return { 
        success: false, 
        error: 'Failed to retrieve rates'
      };
    }
  }

  async createRateRequest(rateData: Partial<RateRequest>): Promise<ApiResponse<RateRequest>> {
    await this.delay();
    
    try {
      const newRate: RateRequest = {
        id: generateId('rate'),
        status: 'pending',
        requestedAt: new Date().toISOString(),
        budgetImpact: this.calculateBudgetImpact(rateData.standardRate || 0),
        isOverBudget: (rateData.standardRate || 0) > 60, // Mock budget threshold
        ...rateData
      } as RateRequest;

      const existingRates = loadFromLocalStorage(LOCAL_STORAGE_KEYS.RATES_DATA, []);
      existingRates.unshift(newRate);
      saveToLocalStorage(LOCAL_STORAGE_KEYS.RATES_DATA, existingRates);

      return { 
        success: true, 
        data: newRate,
        message: 'Rate request submitted successfully'
      };
    } catch (error) {
      ErrorLogger.log(error as Error, 'ApiService.createRateRequest');
      return { 
        success: false, 
        error: 'Failed to create rate request'
      };
    }
  }

  async approveRate(rateId: string, approvedBy: string): Promise<ApiResponse<RateRequest>> {
    await this.delay();
    
    try {
      const rates = loadFromLocalStorage(LOCAL_STORAGE_KEYS.RATES_DATA, []);
      const rateIndex = rates.findIndex((r: RateRequest) => r.id === rateId);
      
      if (rateIndex === -1) {
        throw new CustomError(ERROR_CODES.NOT_FOUND_ERROR, 'Rate request not found');
      }

      rates[rateIndex] = {
        ...rates[rateIndex],
        status: 'approved',
        approvedBy,
        approvedAt: new Date().toISOString()
      };

      saveToLocalStorage(LOCAL_STORAGE_KEYS.RATES_DATA, rates);

      return { 
        success: true, 
        data: rates[rateIndex],
        message: 'Rate approved successfully'
      };
    } catch (error) {
      ErrorLogger.log(error as Error, 'ApiService.approveRate');
      return { 
        success: false, 
        error: 'Failed to approve rate'
      };
    }
  }

  async declineRate(rateId: string, declinedBy: string, notes?: string): Promise<ApiResponse<RateRequest>> {
    await this.delay();
    
    try {
      const rates = loadFromLocalStorage(LOCAL_STORAGE_KEYS.RATES_DATA, []);
      const rateIndex = rates.findIndex((r: RateRequest) => r.id === rateId);
      
      if (rateIndex === -1) {
        throw new CustomError(ERROR_CODES.NOT_FOUND_ERROR, 'Rate request not found');
      }

      rates[rateIndex] = {
        ...rates[rateIndex],
        status: 'declined',
        declinedBy,
        declinedAt: new Date().toISOString(),
        notes: notes || rates[rateIndex].notes
      };

      saveToLocalStorage(LOCAL_STORAGE_KEYS.RATES_DATA, rates);

      return { 
        success: true, 
        data: rates[rateIndex],
        message: 'Rate declined successfully'
      };
    } catch (error) {
      ErrorLogger.log(error as Error, 'ApiService.declineRate');
      return { 
        success: false, 
        error: 'Failed to decline rate'
      };
    }
  }

  // Time Off APIs
  async getTimeOffRequests(filters?: { employeeId?: string; status?: string }): Promise<ApiResponse<TimeOffRequest[]>> {
    await this.delay();
    
    try {
      let requests = loadFromLocalStorage('timeOffRequests', []);
      
      // Initialize with demo data if empty
      if (requests.length === 0) {
        requests = this.generateDemoTimeOffRequests();
        saveToLocalStorage('timeOffRequests', requests);
      }

      // Apply filters
      if (filters?.employeeId) {
        requests = requests.filter((req: TimeOffRequest) => req.employeeId === filters.employeeId);
      }
      
      if (filters?.status) {
        requests = requests.filter((req: TimeOffRequest) => req.status === filters.status);
      }

      return { 
        success: true, 
        data: requests,
        message: `Retrieved ${requests.length} time off requests`
      };
    } catch (error) {
      ErrorLogger.log(error as Error, 'ApiService.getTimeOffRequests');
      return { 
        success: false, 
        error: 'Failed to retrieve time off requests'
      };
    }
  }

  async createTimeOffRequest(requestData: Partial<TimeOffRequest>): Promise<ApiResponse<TimeOffRequest>> {
    await this.delay();
    
    try {
      const newRequest: TimeOffRequest = {
        id: generateId('timeoff'),
        status: 'pending',
        requestedAt: new Date().toISOString(),
        workingDays: this.calculateWorkingDays(requestData.startDate!, requestData.endDate!),
        ...requestData
      } as TimeOffRequest;

      const existingRequests = loadFromLocalStorage('timeOffRequests', []);
      existingRequests.unshift(newRequest);
      saveToLocalStorage('timeOffRequests', existingRequests);

      return { 
        success: true, 
        data: newRequest,
        message: 'Time off request submitted successfully'
      };
    } catch (error) {
      ErrorLogger.log(error as Error, 'ApiService.createTimeOffRequest');
      return { 
        success: false, 
        error: 'Failed to create time off request'
      };
    }
  }

  // Shift/Rota APIs
  async getShifts(filters?: { date?: string; locationId?: string }): Promise<ApiResponse<ShiftData[]>> {
    await this.delay();
    
    try {
      let shifts = loadFromLocalStorage(LOCAL_STORAGE_KEYS.ROTAS_DATA, []);
      
      // Initialize with demo data if empty
      if (shifts.length === 0) {
        shifts = this.generateDemoShifts();
        saveToLocalStorage(LOCAL_STORAGE_KEYS.ROTAS_DATA, shifts);
      }

      // Apply filters
      if (filters?.date) {
        shifts = shifts.filter((shift: ShiftData) => shift.date === filters.date);
      }
      
      if (filters?.locationId) {
        shifts = shifts.filter((shift: ShiftData) => shift.locationId === filters.locationId);
      }

      return { 
        success: true, 
        data: shifts,
        message: `Retrieved ${shifts.length} shifts`
      };
    } catch (error) {
      ErrorLogger.log(error as Error, 'ApiService.getShifts');
      return { 
        success: false, 
        error: 'Failed to retrieve shifts'
      };
    }
  }

  // Statistics APIs
  async getStatistics(): Promise<ApiResponse<any>> {
    await this.delay();
    
    try {
      const stats = getLocationStats();
      const rates = await this.getRates();
      const timeOffRequests = await this.getTimeOffRequests();

      const dashboardStats = {
        ...stats,
        pendingRates: rates.data?.filter(r => r.status === 'pending').length || 0,
        approvedRatesThisMonth: rates.data?.filter(r => 
          r.status === 'approved' && 
          new Date(r.approvedAt || '').getMonth() === new Date().getMonth()
        ).length || 0,
        pendingTimeOff: timeOffRequests.data?.filter(t => t.status === 'pending').length || 0,
        approvedTimeOffThisWeek: timeOffRequests.data?.filter(t => 
          t.status === 'approved' && 
          new Date(t.approvedAt || '').getTime() > (Date.now() - 7 * 24 * 60 * 60 * 1000)
        ).length || 0
      };

      return { 
        success: true, 
        data: dashboardStats,
        message: 'Statistics retrieved successfully'
      };
    } catch (error) {
      ErrorLogger.log(error as Error, 'ApiService.getStatistics');
      return { 
        success: false, 
        error: 'Failed to retrieve statistics'
      };
    }
  }

  // Helper methods
  private calculateBudgetImpact(rate: number): number {
    // Mock calculation - in real app this would consider various factors
    const hoursPerMonth = 160; // Average working hours
    return rate * hoursPerMonth;
  }

  private calculateWorkingDays(startDate: string, endDate: string): number {
    const start = new Date(startDate);
    const end = new Date(endDate);
    let count = 0;
    const current = new Date(start);
    
    while (current <= end) {
      const dayOfWeek = current.getDay();
      if (dayOfWeek !== 0 && dayOfWeek !== 6) { // Not weekend
        count++;
      }
      current.setDate(current.getDate() + 1);
    }
    
    return count;
  }

  private generateDemoRates(): RateRequest[] {
    const employees = getAllEmployees();
    const locations = getAllLocations();
    
    return [
      {
        id: 'rate_1',
        employeeId: 'emp_1',
        employeeName: 'Dr. Sarah Johnson',
        location: 'HMP Bristol',
        standardRate: 52,
        overtimeRate: 65,
        weekendRate: 58,
        startDate: '2025-01-01',
        status: 'approved',
        requestedBy: 'emp_1',
        requestedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        approvedBy: 'admin_1',
        approvedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        budgetImpact: 8320,
        isOverBudget: false
      },
      {
        id: 'rate_2',
        employeeId: 'emp_2',
        employeeName: 'Dr. Michael Chen',
        location: 'Gatwick IRC',
        standardRate: 68,
        overtimeRate: 85,
        weekendRate: 75,
        startDate: '2025-01-15',
        status: 'pending',
        requestedBy: 'emp_2',
        requestedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        budgetImpact: 10880,
        isOverBudget: true
      }
    ];
  }

  private generateDemoTimeOffRequests(): TimeOffRequest[] {
    return [
      {
        id: 'timeoff_1',
        employeeId: 'emp_1',
        employeeName: 'Dr. Sarah Johnson',
        type: 'annual_leave',
        startDate: '2025-02-10',
        endDate: '2025-02-14',
        reason: 'Family vacation',
        status: 'approved',
        requestedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        requestedBy: 'emp_1',
        approvedBy: 'admin_1',
        approvedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        workingDays: 5
      },
      {
        id: 'timeoff_2',
        employeeId: 'emp_3',
        employeeName: 'ANP Lisa Williams',
        type: 'sick_leave',
        startDate: '2025-01-20',
        endDate: '2025-01-22',
        reason: 'Flu symptoms',
        status: 'pending',
        requestedAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
        requestedBy: 'emp_3',
        workingDays: 3
      }
    ];
  }

  private generateDemoShifts(): ShiftData[] {
    const locations = getAllLocations();
    const teams = getAllTeams();
    const employees = getAllEmployees();
    
    const shifts: ShiftData[] = [];
    const today = new Date();
    
    // Generate shifts for next 30 days
    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      
      locations.slice(0, 5).forEach((location, locIndex) => {
        const locationTeams = teams.filter(t => t.location === location.name);
        
        locationTeams.forEach((team, teamIndex) => {
          // Morning shift
          const morningShift: ShiftData = {
            id: generateId('shift'),
            locationId: location.id,
            locationName: location.name,
            teamId: team.id,
            teamName: team.name,
            date: date.toISOString().split('T')[0],
            startTime: '08:00',
            endTime: '16:00',
            status: Math.random() > 0.2 ? 'confirmed' : 'vacant',
            shiftType: 'regular',
            rate: 52,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          };

          if (morningShift.status === 'confirmed' && team.employees.length > 0) {
            const randomEmployee = team.employees[Math.floor(Math.random() * team.employees.length)];
            morningShift.employeeId = `emp_${randomEmployee}`;
            morningShift.employeeName = randomEmployee;
          }

          shifts.push(morningShift);

          // Evening shift (some locations)
          if (Math.random() > 0.6) {
            const eveningShift: ShiftData = {
              id: generateId('shift'),
              locationId: location.id,
              locationName: location.name,
              teamId: team.id,
              teamName: team.name,
              date: date.toISOString().split('T')[0],
              startTime: '16:00',
              endTime: '00:00',
              status: Math.random() > 0.3 ? 'confirmed' : 'vacant',
              shiftType: 'regular',
              rate: 52,
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString()
            };

            if (eveningShift.status === 'confirmed' && team.employees.length > 0) {
              const randomEmployee = team.employees[Math.floor(Math.random() * team.employees.length)];
              eveningShift.employeeId = `emp_${randomEmployee}`;
              eveningShift.employeeName = randomEmployee;
            }

            shifts.push(eveningShift);
          }
        });
      });
    }
    
    return shifts;
  }
}

// Export singleton instance
export const apiService = ApiService.getInstance();
export default apiService;