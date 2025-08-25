import React, { useContext } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import { AuthContext } from './context/AuthContext';

// Page Imports
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import AdminDashboard from './pages/AdminDashboard';
import HomePage from './pages/HomePage';
import OwnerDashboard from './pages/OwnerDashboard';
import StoreDetailsPage from './pages/StoreDetailsPage';
import ProfilePage from './pages/ProfilePage'; // <-- IMPORT

// Component Imports
import ProtectedRoute from './components/ProtectedRoute';

// This component handles the role-based routing
const Dashboard = () => {
  const { user } = useContext(AuthContext);

  if (!user) {
    return <Navigate to="/login" />;
  }

  switch (user.role) {
    case 'System Administrator':
      return <AdminDashboard />;
    case 'Normal User':
      return <HomePage />;
    case 'Store Owner':
      return <OwnerDashboard />;
    default:
      return <Navigate to="/login" />;
  }
};

function App() {
  const { user } = useContext(AuthContext);

  return (
    <Router>
      <Routes>
        <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <LoginPage />} />
        <Route path="/signup" element={user ? <Navigate to="/dashboard" /> : <SignupPage />} />
        <Route path="/stores/:id" element={<StoreDetailsPage />} />
        
        {/* Protected Routes */}
        <Route path="/profile" element={<ProtectedRoute />}>
          <Route path="" element={<ProfilePage />} />
        </Route>

        <Route path="/dashboard" element={<ProtectedRoute />}>
          <Route path="" element={<Dashboard />} />
        </Route>

        <Route path="/" element={<Navigate to="/dashboard" />} />
      </Routes>
    </Router>
  );
}

export default App;