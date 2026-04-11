import { Navigate, Outlet } from "react-router-dom";

interface ProtectedRouteProps {
  allowedRoles: string[];
}

const ProtectedRoute = ({ allowedRoles }: ProtectedRouteProps) => {
  const managerInfoStr = localStorage.getItem("managerInfo");
  
  if (!managerInfoStr) {
    // Not logged in
    return <Navigate to="/login" replace />;
  }

  try {
    const user = JSON.parse(managerInfoStr);

    // Admin has superuser access to all routes defined in App.tsx
    if (user.role === 'admin') {
      return <Outlet />;
    }

    // If their role is not in the allowed list, bounce them back to the homepage
    if (!allowedRoles.includes(user.role)) {
      return <Navigate to="/" replace />;
    }

    return <Outlet />;
  } catch (error) {
    console.error("Error parsing user info:", error);
    return <Navigate to="/login" replace />;
  }
};

export default ProtectedRoute;
