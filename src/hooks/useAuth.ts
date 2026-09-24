import { useQuery } from '@tanstack/react-query';
import { getCurrentUser } from '../api/auth.api';

export function useAuth() {
  const token = localStorage.getItem('emerginav_token');

  const { data: user, isLoading, isError } = useQuery({
    queryKey: ['currentUser'],
    queryFn: getCurrentUser,
    enabled: !!token,
    retry: false,
  });

  return {
    user,
    isLoading: !!token && isLoading,
    isAuthenticated: !!token && !!user && !isError,
  };
}