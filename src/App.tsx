import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Assets from './components/Assets';
import Reports from './components/Reports';
import Users from './components/Users';
import AssetAssignment from './components/AssetAssignment';
import Approvals from './components/Approvals';
import Locations from './components/Locations';
import Search from './components/Search';
import Settings from './components/Settings';

// Protected Route Component
const ProtectedRoute = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return user ? <Layout><Outlet /></Layout> : <Navigate to="/login" replace />;
};

// Redirect based on role
const RoleBasedRedirect = () => {
  const { user, hasRole } = useAuth();

  if (!user) return <Navigate to="/login" replace />;
  
  if (hasRole('Admin')) {
    return <Navigate to="/dashboard" replace />;
  } else {
    return <Navigate to="/assets" replace />;
  }
};

const AppContent = () => {
  return (
    <Router>
      <Routes>
        {/* Public route */}
        <Route path="/login" element={<Login />} />
        
        {/* Protected routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<RoleBasedRedirect />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/assets" element={<Assets />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/users" element={<Users />} />
          <Route path="/asset-assignment" element={<AssetAssignment />} />
          <Route path="/approvals" element={<Approvals />} />
          <Route path="/locations" element={<Locations />} />
          <Route path="/search" element={<Search />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
        
        {/* Catch all route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;
