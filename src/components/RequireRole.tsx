import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Home route per role, mirroring the post-login redirect in src/pages/auth/Login.tsx.
const roleHome: Record<string, string> = {
  ADMIN: '/admin',
  EVALUATOR: '/evaluator',
  RPDU: '/rpdu',
  PROPONENT: '/dashboard',
};

/**
 * Role Guard Component (nested inside ProtectedRoute, so auth + portal access are
 * already validated here). Restricts a route tree to the given roles. ADMIN is the
 * superset of every role, so it is allowed into every tree. Other roles attempting to
 * reach a tree they do not own are redirected to their own home.
 */
export const RequireRole: React.FC<{ allow: string[] }> = ({ allow }) => {
  const { profile } = useAuth();
  const role = profile?.role;

  if (role && (role === 'ADMIN' || allow.includes(role))) {
    return <Outlet />;
  }

  return <Navigate to={role ? roleHome[role] ?? '/login' : '/login'} replace />;
};

export default RequireRole;
