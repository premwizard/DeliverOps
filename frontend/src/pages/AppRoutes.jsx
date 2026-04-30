import { BrowserRouter, Routes as ReactRoutes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import ProtectedRoute from '../components/auth/ProtectedRoute';
import App from '../App';

// Pages
import Login from './Login';
import Register from './Register';
import Dashboard from './Dashboard';
import Employees from './Employees';
import Orders from './Orders';
import RoutesPage from './Routes';
import LiveTracking from './LiveTracking';
import Reports from './Reports';
import Settings from './Settings';
import Notifications from './Notifications';
import Analytics from './Analytics';
import SOS from './SOS';
import Financials from './Financials';

/**
 * Main Application Routes
 */
const AppRoutes = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ReactRoutes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />

          {/* Protected Routes with Layout wrapper */}
          <Route
            element={
              <ProtectedRoute>
                <App />
              </ProtectedRoute>
            }
          >
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/employees" element={<Employees />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/routes" element={<RoutesPage />} />
            <Route path="/tracking" element={<LiveTracking />} />
            <Route path="/reports" element={<Reports />} />
              <Route path="/financials" element={<Financials />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/sos" element={<SOS />} />
          </Route>

          {/* Admin Only Routes */}
          <Route
            path="/register"
            element={
              <ProtectedRoute allowedRoles={['Admin']}>
                <Register />
              </ProtectedRoute>
            }
          />

          {/* Default Route */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          {/* 404 - Not Found */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </ReactRoutes>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default AppRoutes;


/**
 * ROUTE PROTECTION RULES:
 * 
 * 1. ALL protected routes require authentication
 * 2. /register is ADMIN ONLY
 * 3. Default route redirects to /dashboard (will redirect to /login if not authenticated)
 * 4. Invalid routes redirect to /dashboard
 * 
 * FUTURE ENHANCEMENTS:
 * - Add role-specific access control on individual routes
 * - Create role-based redirects (e.g., Team Leaders can't access certain pages)
 * - Add breadcrumb navigation
 * - Implement route transition animations
 */
