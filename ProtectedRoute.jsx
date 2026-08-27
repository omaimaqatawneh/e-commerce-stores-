import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children, roleRequired, userRole }) {
  const isAuthenticated = true; 

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (roleRequired && userRole !== roleRequired) {
    return <Navigate to="/" replace />;
  }

  return children;
}