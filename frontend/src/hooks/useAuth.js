// src/hooks/useAuth.js
import { useSelector } from 'react-redux';

export const useAuth = () => {
  const { user, isLoading, isError, message } = useSelector((state) => state.auth);
  
  const isAuthenticated = !!user;
  const isArtisan = user?.role === 'artisan';
  const isAdmin = user?.role === 'admin';
  const isCustomer = user?.role === 'customer';

  return {
    user,
    isAuthenticated,
    isArtisan,
    isAdmin,
    isCustomer,
    isLoading,
    isError,
    message,
  };
};
