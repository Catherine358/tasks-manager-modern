import { useQuery } from '@tanstack/react-query';
import { getCurrentUser } from '@/api/auth.ts';

export const useCurrentUser = () => {
  return useQuery({
    queryKey: ['auth', 'user'],
    queryFn: getCurrentUser,
    retry: false,
  });
};
