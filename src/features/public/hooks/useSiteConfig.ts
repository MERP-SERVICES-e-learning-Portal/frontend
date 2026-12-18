import { useQuery } from '@tanstack/react-query';
import { siteCmsApi } from '@/lib/api';

export function useSiteConfig() {
  return useQuery({
    queryKey: ['public-site-config'],
    queryFn: () => siteCmsApi.getSiteConfig(),
    staleTime: 60_000,
  });
}
