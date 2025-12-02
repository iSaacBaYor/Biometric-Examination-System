import { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { getUser, hasRole } from "@/lib/auth";
import { UserRole } from "@/types";

interface AuthGuardProps {
  children: React.ReactNode;
  allowedRoles?: UserRole[];
}

/**
 * A component that protects routes based on authentication and role
 */
export function AuthGuard({ children, allowedRoles }: AuthGuardProps) {
  const location = useLocation();
  const [isChecking, setIsChecking] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    // Check if user is authenticated
    const user = getUser();

    if (!user) {
      setIsAuthorized(false);
      setIsChecking(false);
      return;
    }

    // If roles are specified, check if user has required role
    if (allowedRoles && allowedRoles.length > 0) {
      setIsAuthorized(hasRole(allowedRoles));
    } else {
      // If no roles specified, just being authenticated is enough
      setIsAuthorized(true);
    }

    setIsChecking(false);
  }, [allowedRoles, location]);

  // Show nothing while checking to avoid flash of unauthorized content
  if (isChecking) {
    return null;
  }

  // Redirect to login if not authorized
  if (!isAuthorized) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Render children if authorized
  return <>{children}</>;
}
