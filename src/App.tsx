import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import ConsultationModal from './components/ConsultationModal';
import ProjectDetailModal from './components/ProjectDetailModal';

import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import ProjectsPage from './pages/ProjectsPage';
import ProcessPage from './pages/ProcessPage';
import ContactPage from './pages/ContactPage';

import type { ProjectItem } from './data/companyData';

type PageRoute = 'home' | 'about' | 'services' | 'projects' | 'process' | 'contact';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [activeNav, setActiveNav] = useState<PageRoute>('home');
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const scrollToSection = (sectionId: string) => {
    requestAnimationFrame(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  // Sync with browser URL hash for direct links and browser Back/Forward navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (hash === 'about') {
        setCurrentPage('home');
        setActiveNav('about');
        scrollToSection('about');
      } else if (hash === 'services') {
        setCurrentPage('home');
        setActiveNav('services');
        scrollToSection('services');
      } else if (hash === 'projects') {
        setCurrentPage('home');
        setActiveNav('projects');
        scrollToSection('projects');
      } else if (hash === 'home') {
        setCurrentPage('home');
        setActiveNav('home');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (['process', 'contact'].includes(hash)) {
        setCurrentPage(hash as PageRoute);
        setActiveNav(hash as PageRoute);
      }
    };

    if (window.location.hash) {
      handleHashChange();
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Update active nav indicator when scrolling between Hero and About Us
  useEffect(() => {
    if (currentPage !== 'home') return;

    const handleScroll = () => {
      const projectsEl = document.getElementById('projects');
      const servicesEl = document.getElementById('services');
      const aboutEl = document.getElementById('about');
      if (projectsEl && projectsEl.getBoundingClientRect().top <= 140) {
        setActiveNav('projects');
      } else if (servicesEl && servicesEl.getBoundingClientRect().top <= 140) {
        setActiveNav('services');
      } else if (aboutEl && aboutEl.getBoundingClientRect().top <= 140) {
        setActiveNav('about');
      } else {
        setActiveNav('home');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPage]);

  const navigateTo = (page: string) => {
    const targetPage = page.toLowerCase() as PageRoute;

    if (targetPage === 'about') {
      setCurrentPage('home');
      setActiveNav('about');
      window.location.hash = 'about';
      scrollToSection('about');
      return;
    }

    if (targetPage === 'services') {
      setCurrentPage('home');
      setActiveNav('services');
      window.location.hash = 'services';
      scrollToSection('services');
      return;
    }

    if (targetPage === 'projects') {
      setCurrentPage('home');
      setActiveNav('projects');
      window.location.hash = 'projects';
      scrollToSection('projects');
      return;
    }

    if (targetPage === 'home') {
      setCurrentPage('home');
      setActiveNav('home');
      window.location.hash = 'home';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setCurrentPage(targetPage);
    setActiveNav(targetPage);
    window.location.hash = targetPage;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#171A1C] text-white font-['D-DIN'] selection:bg-[#B18A56] selection:text-[#171A1C] relative flex flex-col justify-between">
      
      {/* GLOBAL HEADER NAVIGATION */}
      <Navbar
        currentPage={activeNav}
        onNavigate={navigateTo}
        onOpenConsultation={() => setIsConsultationOpen(true)}
      />

      {/* ACTIVE PAGE VIEW */}
      <main className="flex-grow">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigateTo}
            onOpenConsultation={() => setIsConsultationOpen(true)}
            onSelectProject={(proj) => setSelectedProject(proj as ProjectItem)}
          />
        )}

        {currentPage === 'services' && (
          <ServicesPage
            onNavigate={navigateTo}
            onOpenConsultation={() => setIsConsultationOpen(true)}
          />
        )}

        {currentPage === 'projects' && (
          <ProjectsPage
            onSelectProject={(proj) => setSelectedProject(proj)}
            onOpenConsultation={() => setIsConsultationOpen(true)}
          />
        )}

        {currentPage === 'process' && (
          <ProcessPage
            onOpenConsultation={() => setIsConsultationOpen(true)}
          />
        )}

        {currentPage === 'contact' && (
          <ContactPage />
        )}
      </main>

      {/* GLOBAL FOOTER */}
      <Footer
        onNavigate={navigateTo}
        onOpenConsultation={() => setIsConsultationOpen(true)}
      />

      {/* PERSISTENT FLOATING WHATSAPP BUTTON */}
      <WhatsAppButton />

      {/* CONSULTATION ENQUIRY MODAL */}
      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
      />

      {/* ARCHITECTURAL PROJECT DETAIL MODAL */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenConsultation={() => {
          setSelectedProject(null);
          setIsConsultationOpen(true);
        }}
      />

    </div>
  );
}
