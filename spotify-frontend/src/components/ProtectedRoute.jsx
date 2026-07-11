import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, artistOnly = false }) {
  const { user, loading } = useAuth();

  if (loading) return null; // could swap for a full-page loader later

  if (!user) return <Navigate to="/login" replace />;
  if (artistOnly && user.role !== "artist") return <Navigate to="/" replace />;

  return children;
}