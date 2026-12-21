import { ScrollChapter } from '../components/animations/ScrollChapter';
import { ExperiencePreview } from '../components/experience/ExperiencePreview';
import { CertificationHighlights } from '../components/home/CertificationHighlights';
import { ContactSection } from '../components/home/ContactSection';
import { FeaturedAchievements } from '../components/home/FeaturedAchievements';
import { Hero } from '../components/home/Hero';
import { OrganizationShowcase } from '../components/home/OrganizationShowcase';
import { Perspective } from '../components/home/Perspective';
import { ProofStrip } from '../components/home/ProofStrip';
import { SelectedWork } from '../components/home/SelectedWork';
import { profile } from '../data';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function HomePage() {
  useDocumentTitle(`${profile.name} — ${profile.tagline}`);

  return (
    <>
      <Hero />
      <ProofStrip />
      <ScrollChapter endOffset="start 50%">
        <Perspective />
      </ScrollChapter>
      <ScrollChapter endOffset="start 50%">
        <SelectedWork />
      </ScrollChapter>
      <ScrollChapter endOffset="start 50%">
        <FeaturedAchievements />
      </ScrollChapter>
      <ScrollChapter endOffset="start 50%">
        <CertificationHighlights />
      </ScrollChapter>
      <ScrollChapter endOffset="start 66%">
        <OrganizationShowcase />
      </ScrollChapter>
      <ScrollChapter endOffset="start 66%">
        <ExperiencePreview />
      </ScrollChapter>
      <ScrollChapter endOffset="start 76%">
        <ContactSection />
      </ScrollChapter>
    </>
  );
}
