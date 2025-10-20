import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: string;
  email: string;
  name: string;
  role: 'super_admin' | 'admin' | 'gp' | 'anp';
}

interface AuthContextType {
  user: User | null;
  userRole: string | null;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Demo users for easy testing
const DEMO_USERS = [
  { id: '1', email: 'superadmin@drpa.com', password: 'superadmin123', name: 'Super Admin', role: 'super_admin' as const },
  { id: '2', email: 'admin@drpa.com', password: 'admin123', name: 'Admin User', role: 'admin' as const },
  { id: '3', email: 'gp@drpa.com', password: 'gp123', name: 'GP Doctor', role: 'gp' as const },
  { id: '4', email: 'anp@drpa.com', password: 'anp123', name: 'ANP Practitioner', role: 'anp' as const },
];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session in localStorage
    const checkSession = () => {
      try {
        const savedUser = localStorage.getItem('drpa_demo_user');
        if (savedUser) {
          const userData = JSON.parse(savedUser);
          setUser(userData);
        }
      } catch (error) {
        console.error('Session check error:', error);
        localStorage.removeItem('drpa_demo_user');
      } finally {
        setLoading(false);
      }
    };

    checkSession();
  }, []);

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      // Check demo users
      const demoUser = DEMO_USERS.find(u => u.email === email && u.password === password);
      if (demoUser) {
        // Save to localStorage for persistence
        localStorage.setItem('drpa_demo_user', JSON.stringify(demoUser));
        setUser(demoUser);
        return { success: true };
      }

      return { success: false, error: 'Invalid credentials. Use demo accounts: superadmin@drpa.com/superadmin123, admin@drpa.com/admin123, gp@drpa.com/gp123, anp@drpa.com/anp123' };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'Login failed. Please try again.' };
    }
  };

  const logout = async (): Promise<void> => {
    try {
      localStorage.removeItem('drpa_demo_user');
      setUser(null);
    } catch (error) {
      console.error('Logout error:', error);
      setUser(null); // Force logout on error
    }
  };

  const value: AuthContextType = {
    user,
    userRole: user?.role || null,
    login,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}