import { usePublishedCourses } from '@/features/public/hooks/usePublishedCourses';
import { HeroSection } from '@/features/public/components/home/HeroSection';
import { ToolsStripSection } from '@/features/public/components/home/ToolsStripSection';
import { TracksSection } from '@/features/public/components/home/TracksSection';
import { MethodologySection } from '@/features/public/components/home/MethodologySection';
import { Merp500BandSection } from '@/features/public/components/home/Merp500BandSection';
import { AlumniSection } from '@/features/public/components/home/AlumniSection';
import { TeamsSection } from '@/features/public/components/home/TeamsSection';
import { FaqSection } from '@/features/public/components/home/FaqSection';

export default function HomePage() {
  const { data: courses } = usePublishedCourses();

  return (
    <div>
      <HeroSection courses={courses} />
      <ToolsStripSection />
      <TracksSection courses={courses} />
      <MethodologySection />
      <Merp500BandSection />
      <AlumniSection />
      <TeamsSection />
      <FaqSection />
    </div>
  );
}
