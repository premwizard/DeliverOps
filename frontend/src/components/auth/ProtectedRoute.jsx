import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

/**
 * ProtectedRoute Component
 * 
 * Ensures that:
 * 1. A loading screen is shown while auth state is resolving or syncing.
 * 2. If the user is not logged in, they are redirected to /login.
 * 3. Protected content is only shown after BOTH auth and userProfile are ready.
 * 4. Supports role-based access control.
 */
const ProtectedRoute = ({ children, allowedRoles = [] }) => {
    const { currentUser, userProfile, userRole, authLoading } = useAuth();
    const location = useLocation();

    // 1. Show loading screen while auth is resolving or profile is being fetched
    if (authLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-950 text-white">
                <div className="flex flex-col items-center">
                    <div className="relative">
                        <div className="w-16 h-16 border-4 border-red-600/20 rounded-full"></div>
                        <div className="absolute top-0 left-0 w-16 h-16 border-4 border-t-red-600 rounded-full animate-spin"></div>
                    </div>
                    <p className="mt-6 text-gray-400 font-medium tracking-widest uppercase text-xs">Authenticating Session</p>
                </div>
            </div>
        );
    }

    // 2. Redirect to Login if no user is found
    if (!currentUser) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    // 3. Render loading screen while userProfile exists (ensures role-based logic works)
    // This prevents the "blank screen" or "flicker" before profile is fetched
    if (!userProfile) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-950 text-white">
                <div className="flex flex-col items-center">
                    <div className="relative">
                        <div className="w-14 h-14 border-4 border-red-500/10 rounded-full"></div>
                        <div className="absolute top-0 left-0 w-14 h-14 border-4 border-t-red-500 rounded-full animate-spin"></div>
                    </div>
                    <p className="mt-6 text-gray-400 font-medium tracking-widest uppercase text-xs">Syncing Profile Data</p>
                </div>
            </div>
        );
    }

    // 4. Role-based access control
    if (allowedRoles.length > 0 && !allowedRoles.includes(userRole)) {
        console.warn(`⛔ Access Denied: Role '${userRole}' not allowed for this route.`);
        return <Navigate to="/dashboard" replace />;
    }

    // 5. If everything is ready, render the protected component
    return children;
};

export default ProtectedRoute;
