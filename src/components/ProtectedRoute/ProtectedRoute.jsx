import { Navigate } from "react-router-dom";
export default function ProtectedRoute({ children, allowed = true }) {
  return allowed ? children : <Navigate to="/" replace />;
}
