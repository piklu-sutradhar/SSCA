import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import LoadingState from '../common/LoadingState';

export const ProtectedRoute = () => {
  const { user, isInitialized, isLoading } = useAuth();
  
  if (!isInitialized || isLoading) {
    return <LoadingState isLoading={true} />;
  }
  
  return user ? <Outlet /> : <Navigate to="/login" replace />;
};

export const AdminRoute = () => {
  const { user, isAdmin, isInitialized, isLoading } = useAuth();
  
  if (!isInitialized || isLoading) {
    return <LoadingState isLoading={true} />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return isAdmin() ? <Outlet /> : <Navigate to="/" replace />;
};

export const PublicOnlyRoute = () => {
  const { user, isInitialized, isLoading } = useAuth();
  
  if (!isInitialized || isLoading) {
    return <LoadingState isLoading={true} />;
  }
  
  return !user ? <Outlet /> : <Navigate to="/" replace />;
};
