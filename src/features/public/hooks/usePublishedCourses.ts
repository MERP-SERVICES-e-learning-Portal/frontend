import { useQuery } from '@tanstack/react-query';
import { coursesApi } from '@/lib/api';

export function usePublishedCourses() {
  return useQuery({
    queryKey: ['published-courses'],
    queryFn: () => coursesApi.list({ limit: 50 }),
    staleTime: 30_000,
  });
}
