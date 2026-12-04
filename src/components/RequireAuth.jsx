import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/* Wrap any route that needs a signed-in employee.
   Optional `roles` (e.g. ["hr"]) limits it further. Visitors are sent to /employee to sign in. */
export default function RequireAuth({ children, roles }) {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) return <Navigate to="/employee" replace state={{ from: location.pathname }} />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/employee/portal" replace />;
  return children;
}
