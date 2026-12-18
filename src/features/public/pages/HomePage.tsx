import { usePublishedCourses } from '@/features/public/hooks/usePublishedCourses';
import { useSiteConfig } from '@/features/public/hooks/useSiteConfig';
import { HeroSection } from '@/features/public/components/home/HeroSection';
import { ToolsStripSection } from '@/features/public/components/home/ToolsStripSection';
import { TracksSection } from '@/features/public/components/home/TracksSection';
import { MethodologySection } from '@/features/public/components/home/MethodologySection';
import { Merp500BandSection } from '@/features/public/components/home/Merp500BandSection';
import { AlumniSection } from '@/features/public/components/home/AlumniSection';
import { TeamsSection } from '@/features/public/components/home/TeamsSection';
import { FaqSection } from '@/features/public/components/home/FaqSection';

export default function HomePage() {
  const { data: courses = [], isLoading: coursesLoading } = usePublishedCourses();
  const { data: siteConfig } = useSiteConfig();
  const sections = siteConfig?.sections;

  return (
    <div>
      <HeroSection courses={courses} isLoading={coursesLoading} />
      {(sections?.showToolsStrip ?? true) && <ToolsStripSection />}
      <TracksSection courses={courses} isLoading={coursesLoading} />
      <MethodologySection />
      {(sections?.showMerp500Band ?? true) && <Merp500BandSection />}
      <AlumniSection />
      {(sections?.showTeamsSection ?? true) && <TeamsSection />}
      <FaqSection />
    </div>
  );
}
