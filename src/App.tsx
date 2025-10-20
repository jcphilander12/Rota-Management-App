import React, { useState, useEffect } from 'react';
import { SimpleRouter as Router, Routes, Route, Navigate } from './components/SimpleRouter';
import { AuthProvider, useAuth } from './components/AuthProvider';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';
import EmployeeProfiles from './components/EmployeeProfiles';
import TeamManagement from './components/TeamManagement';
import RotaManagement from './components/RotaManagement';
import RotaScheduleView from './components/RotaScheduleView';
import RotaTemplateBuilder from './components/RotaTemplateBuilder';
import RotaScheduler from './components/RotaScheduler';
import LocationManagement from './components/LocationManagement';
import RateManagement from './components/RateManagement';
import TimeOffManagement from './components/TimeOffManagement';
import AutoBackup from './components/AutoBackup';
import ActivityHistory from './components/ActivityHistory';
import Sidebar from './components/Sidebar';
import { Toaster, ToastProvider } from './components/ui/sonner';
import { initializePeterborough } from './utils/initializePeterborough';

function AppRoutes() {
  const { user, userRole, loading } = useAuth();
  
  // Initialize Peterborough location on app load (one-time setup)
  useEffect(() => {
    const initialized = localStorage.getItem('peterborough_initialized');
    if (!initialized) {
      const result = initializePeterborough();
      if (result.success) {
        localStorage.setItem('peterborough_initialized', 'true');
        console.log(result.message);
      }
    }
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!user) {
    return <LoginPage />;
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <main className="flex-1 overflow-auto">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/employees" element={<EmployeeProfiles />} />
          <Route path="/teams" element={<TeamManagement />} />
          <Route path="/rotas" element={<RotaManagement />} />
          <Route path="/schedule" element={<RotaScheduleView />} />
          {(userRole === 'super_admin' || userRole === 'admin') && (
            <Route path="/rota-templates" element={<RotaTemplateBuilder />} />
          )}
          {(userRole === 'super_admin' || userRole === 'admin') && (
            <Route path="/rota-scheduler" element={<RotaScheduler />} />
          )}
          <Route path="/locations" element={<LocationManagement />} />
          {(userRole === 'super_admin' || userRole === 'admin') && (
            <Route path="/rates" element={<RateManagement />} />
          )}
          <Route path="/time-off" element={<TimeOffManagement />} />
          {userRole === 'super_admin' && (
            <Route path="/backup" element={<AutoBackup />} />
          )}
          {(userRole === 'super_admin' || userRole === 'admin') && (
            <Route path="/history" element={<ActivityHistory />} />
          )}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <Router>
          <AppRoutes />
          <Toaster position="top-right" />
        </Router>
      </AuthProvider>
    </ToastProvider>
  );
}