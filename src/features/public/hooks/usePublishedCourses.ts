import { useQuery } from '@tanstack/react-query';
import { coursesApi } from '@/lib/api';
import { FALLBACK_COURSES } from '@/data/catalog';

export function usePublishedCourses() {
  return useQuery({
    queryKey: ['published-courses'],
    queryFn: async () => {
      try {
        const res = await coursesApi.list({ status: 'PUBLISHED' });
        return res.length > 0 ? res : FALLBACK_COURSES;
      } catch {
        return FALLBACK_COURSES;
      }
    },
    initialData: FALLBACK_COURSES,
  });
}
