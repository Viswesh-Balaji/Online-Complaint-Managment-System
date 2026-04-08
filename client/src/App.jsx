import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import CitizenDashboard from './pages/CitizenDashboard';
import AuthorityDashboard from './pages/AuthorityDashboard';
import PublicDashboard from './pages/PublicDashboard';
import { AuthProvider } from './context/AuthContext';
import Login from './pages/Login';
import Landing from './pages/Landing';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/public" element={<PublicDashboard />} />
          
          {/* Role Based App Routes */}
          <Route element={<ProtectedRoute allowedRoles={['Citizen']} />}>
            <Route path="/citizen" element={<CitizenDashboard />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={['Authority', 'Admin']} />}>
            <Route path="/authority" element={<AuthorityDashboard />} />
          </Route>

          {/* Fallback */}
          <Route path="/unauthorized" element={<div className="p-8 text-center text-red-500">Access Denied</div>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
