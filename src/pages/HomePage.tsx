import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import TeamSection from '../components/TeamSection';
import ServicesSection from '../components/ServicesSection';
import ProjectsSection from '../components/ProjectsSection';

interface HomePageProps {
  onNavigate: (page: string) => void;
  onOpenConsultation: () => void;
  onSelectProject?: (project: unknown) => void;
}

export default function HomePage({ onNavigate, onOpenConsultation }: HomePageProps) {
  return (
    <div className="bg-[#0A1118] text-white selection:bg-[#C49A59] selection:text-[#0A1118]">
      {/* -------------------------------------------------------------
          01. ARCHITECTURAL HERO SECTION (TURNER REFERENCE SPECIFICATION)
          ------------------------------------------------------------- */}
      <div id="home">
        <HeroSection
          onOpenConsultation={onOpenConsultation}
          onNavigate={onNavigate}
        />
      </div>

      {/* -------------------------------------------------------------
          02. ABOUT MANISH BUILDERS SECTION (SINGLE-PAGE CONTINUOUS FLOW)
          ------------------------------------------------------------- */}
      <AboutSection />

      {/* -------------------------------------------------------------
          03. MEET OUR TEAM SECTION (BELOW MISSION & VISION)
          ------------------------------------------------------------- */}
      <TeamSection />

      {/* -------------------------------------------------------------
          04. OUR SERVICES SECTION (SINGLE-PAGE HOMEPAGE FLOW)
          ------------------------------------------------------------- */}
      <ServicesSection onOpenConsultation={onOpenConsultation} />

      {/* -------------------------------------------------------------
          05. OUR PROJECTS SECTION (SINGLE-PAGE HOMEPAGE FLOW)
          ------------------------------------------------------------- */}
      <ProjectsSection />
    </div>
  );
}
