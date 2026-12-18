import { Navigate } from "react-router-dom";

// Only lets the right roles open a page. Others are sent elsewhere.
export default function ProtectedRoute({ user, roles, children }) {
  if (!user) return <Navigate to="/login" replace />;
  if (!roles.includes(user.role)) return <Navigate to={user.role === "admin" ? "/admin" : "/"} replace />;
  return children;
}
