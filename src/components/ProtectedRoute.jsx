import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children }) {
  const { isLoggedIn } = useAuth();
  // Not logged in? Send them to the login page
  return isLoggedIn ? children : <Navigate to="/" replace />;
}