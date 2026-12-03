import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Building2, ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react';

import sriviInternationalImg from '../assets/projects/srivi-lions-international.jpg';
import sriviMatriculationImg from '../assets/projects/srivi-lions-matriculation.jpg';
import hinduMatriculationImg from '../assets/projects/hindu-matriculation.jpg';
import kalasalingamImg from '../assets/projects/kalasalingam-basketball.jpg';
import residentialHouseImg from '../assets/services/residential-construction.jpg';
import residentialBuildingImg from '../assets/about-construction.jpg';

type ProjectCategory =
  | 'All Projects'
  | 'Educational Institution'
  | 'Sports Infrastructure'
  | 'Construction Project'
  | 'Residential Construction';

interface PortfolioEntry {
  num: string;
  title: string;
  category: Exclude<ProjectCategory, 'All Projects'>;
  location?: string;
  description: string;
  images: { src: string; alt: string }[];
}

const PORTFOLIO_ENTRIES: PortfolioEntry[] = [
  {
    num: '01',
    title: 'Srivi Lions International School',
    category: 'Educational Institution',
    location: 'Srivilliputtur',
    description:
      'An educational infrastructure project reflecting our commitment to quality construction and functional learning environments.',
    images: [
      {
        src: sriviInternationalImg,
        alt: 'Srivi Lions International School campus building in Srivilliputtur constructed by Manish Builders',
      },
    ],
  },
  {
    num: '02',
    title: 'Srivi Lions Matriculation Higher Secondary School',
    category: 'Educational Institution',
    location: 'Srivilliputtur',
    description:
      'An educational institution project designed to provide a well-planned and functional environment that supports learning and development.',
    images: [
      {
        src: sriviMatriculationImg,
        alt: 'Srivi Lions Matriculation Higher Secondary School multi-story academic block in Srivilliputtur',
      },
    ],
  },
  {
    num: '03',
    title: 'Hindu Matriculation School',
    category: 'Educational Institution',
    location: 'Srivilliputtur',
    description:
      'An educational infrastructure project focused on creating quality-built spaces that support students and institutional needs.',
    images: [
      {
        src: hinduMatriculationImg,
        alt: 'Hindu Matriculation School main entrance portico and building in Srivilliputtur',
      },
    ],
  },
  {
    num: '04',
    title: 'Kalasalingam College – Indoor Basketball Court',
    category: 'Sports Infrastructure',
    description:
      'An indoor sports facility developed to support basketball and sporting activities within an institutional environment.',
    images: [
      {
        src: kalasalingamImg,
        alt: 'Kalasalingam College indoor basketball court and steel-truss sports hall',
      },
    ],
  },
  {
    num: '05',
    title: 'Pennington Complex',
    category: 'Construction Project',
    location: 'Srivilliputtur',
    description:
      'A construction project demonstrating our commitment to quality workmanship, structural reliability and practical design.',
    images: [],
  },
  {
    num: '06',
    title: 'Residential Homes',
    category: 'Residential Construction',
    description:
      'Thoughtfully designed and expertly constructed homes that reflect our commitment to quality, comfort, functionality and lasting value.',
    images: [
      {
        src: residentialHouseImg,
        alt: 'Completed residential home construction by Manish Builders',
      },
      {
        src: residentialBuildingImg,
        alt: 'Multi-story residential building structural construction by Manish Builders',
      },
    ],
  },
];

const CATEGORIES: ProjectCategory[] = [
  'All Projects',
  'Educational Institution',
  'Sports Infrastructure',
  'Construction Project',
  'Residential Construction',
];

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All Projects');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [selectedProject, setSelectedProject] = useState<PortfolioEntry | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      } else if (e.key === 'ArrowRight' && selectedProject.images.length > 1) {
        setActiveImageIndex((prev) => (prev + 1) % selectedProject.images.length);
      } else if (e.key === 'ArrowLeft' && selectedProject.images.length > 1) {
        setActiveImageIndex(
          (prev) => (prev - 1 + selectedProject.images.length) % selectedProject.images.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const filteredEntries =
    activeCategory === 'All Projects'
      ? PORTFOLIO_ENTRIES
      : PORTFOLIO_ENTRIES.filter((item) => item.category === activeCategory);

  const openProjectModal = (entry: PortfolioEntry) => {
    setSelectedProject(entry);
    setActiveImageIndex(0);
  };

  const revealClass = (delayClass = '') =>
    `transition-all duration-700 ease-out ${delayClass} ${
      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
    }`;

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-heading"
      className="relative bg-[#0E1A24] text-white overflow-hidden border-t border-white/10"
    >
      {/* Subtle architectural grid lines */}
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <div className="w-full h-full flex justify-between">
          <div className="w-[1px] h-full bg-white/[0.06] ml-[6%] sm:ml-[20%] lg:ml-[24%]" />
          <div className="hidden md:block w-[1px] h-full bg-white/[0.05] ml-auto mr-[26%]" />
          <div className="w-[1px] h-full bg-white/[0.06] mr-[4%] lg:mr-[6%]" />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 py-20 sm:py-24 lg:py-28">
        
        {/* SECTION HEADING & FILTER BAR */}
        <div className={`flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 sm:mb-14 ${revealClass()}`}>
          <div className="max-w-2xl space-y-4">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#C49A59]" />
              <span className="font-['Manrope'] font-semibold text-xs tracking-[0.26em] text-[#C49A59] uppercase">
                Portfolio
              </span>
            </div>

            <h2
              id="projects-heading"
              className="font-['Manrope'] font-normal text-3xl sm:text-4xl lg:text-[2.65rem] tracking-tight text-white leading-[1.12] uppercase"
            >
              Our Projects
            </h2>

            <p className="font-['Manrope'] font-light text-[15px] sm:text-[17px] text-white/80 leading-[1.75]">
              A proven track record across educational institutions, indoor sports facilities, commercial developments and residential homes.
            </p>
          </div>

          {/* CATEGORY FILTER TABS */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Project categories">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 font-['Manrope'] text-[11px] font-semibold tracking-[0.12em] uppercase border transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#C49A59] border-[#C49A59] text-[#0E1A24]'
                      : 'bg-[#172B3A]/60 border-white/10 text-white/75 hover:border-[#C49A59]/50 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* PROJECTS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8 items-stretch">
          {filteredEntries.map((entry, idx) => {
            const primaryImage = entry.images[0];
            const imageFailed = primaryImage ? Boolean(failedImages[entry.num]) : true;
            const delayMap = ['delay-75', 'delay-150', 'delay-200', 'delay-100', 'delay-150', 'delay-200'];

            return (
              <article
                key={entry.num}
                className={`group h-full flex flex-col bg-[#172B3A]/75 border border-white/10 hover:border-[#C49A59]/55 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 ease-out overflow-hidden ${revealClass(
                  delayMap[idx] || ''
                )}`}
              >
                {/* PROJECT PHOTOGRAPH / PLACEHOLDER */}
                <button
                  type="button"
                  onClick={() => openProjectModal(entry)}
                  aria-label={`View details for ${entry.title}`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#172B3A] block text-left cursor-pointer focus:outline-none"
                >
                  {!imageFailed && primaryImage ? (
                    <img
                      src={primaryImage.src}
                      alt={primaryImage.alt}
                      loading="lazy"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [entry.num]: true }))
                      }
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="relative w-full h-full bg-[#172B3A] flex flex-col items-center justify-center p-6 text-center space-y-2.5">
                      <div
                        className="absolute inset-4 border border-[#C49A59]/25 pointer-events-none"
                        aria-hidden="true"
                      />
                      <Building2 size={28} strokeWidth={1.3} className="text-[#C49A59]" aria-hidden="true" />
                      <div className="font-['Manrope'] space-y-0.5">
                        <span className="block text-[11px] font-semibold tracking-[0.22em] uppercase text-[#C49A59]">
                          {entry.title}
                        </span>
                        <span className="block text-[10px] tracking-[0.16em] uppercase text-white/45">
                          Project Photograph Pending
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Subtle bottom edge scrim */}
                  <div
                    className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#172B3A]/70 to-transparent pointer-events-none"
                    aria-hidden="true"
                  />

                  {/* Gallery count indicator if multiple photos exist */}
                  {entry.images.length > 1 && (
                    <span className="absolute top-3 right-3 px-2.5 py-1 bg-[#0E1A24]/85 border border-white/15 font-['Manrope'] text-[10px] font-semibold tracking-[0.16em] uppercase text-[#C49A59]">
                      {entry.images.length} Photos
                    </span>
                  )}
                </button>

                {/* PROJECT METADATA & DESCRIPTION */}
                <div className="p-6 sm:p-7 flex flex-col flex-grow justify-between space-y-5 font-['Manrope']">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C49A59]">
                        {entry.num} • {entry.category}
                      </span>
                    </div>

                    <h3 className="font-medium text-lg sm:text-xl text-white tracking-tight leading-snug group-hover:text-[#C49A59] transition-colors duration-300">
                      {entry.title}
                    </h3>

                    {entry.location && (
                      <p className="inline-flex items-center gap-1.5 text-xs text-white/65 tracking-wide">
                        <MapPin size={13} className="text-[#C49A59] flex-shrink-0" aria-hidden="true" />
                        <span>{entry.location}</span>
                      </p>
                    )}

                    <p className="font-light text-sm text-white/75 leading-[1.7]">
                      {entry.description}
                    </p>
                  </div>

                  {/* GALLERY / DETAIL TRIGGER */}
                  <div className="pt-4 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => openProjectModal(entry)}
                      className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-white/90 hover:text-[#C49A59] transition-colors duration-300 cursor-pointer focus:outline-none"
                    >
                      <span>{entry.images.length > 1 ? 'View Gallery' : 'View Project'}</span>
                      <ArrowRight
                        size={14}
                        className="text-[#C49A59] transition-transform duration-300 group-hover:translate-x-1.5"
                      />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

      </div>

      {/* PROJECT GALLERY & DETAIL MODAL */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-gallery-title"
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-[#172B3A] border border-white/15 shadow-2xl overflow-hidden text-white font-['Manrope']"
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project modal"
              className="absolute top-4 right-4 z-20 p-2 bg-[#0E1A24]/85 border border-white/15 text-white/85 hover:text-[#C49A59] transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>

            {/* IMAGE / GALLERY STAGE */}
            <div className="relative aspect-[16/10] w-full bg-[#0E1A24] overflow-hidden">
              {selectedProject.images.length > 0 ? (
                <>
                  <img
                    src={selectedProject.images[activeImageIndex]?.src}
                    alt={selectedProject.images[activeImageIndex]?.alt}
                    className="w-full h-full object-cover object-center"
                  />

                  {selectedProject.images.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveImageIndex(
                            (prev) =>
                              (prev - 1 + selectedProject.images.length) %
                              selectedProject.images.length
                          )
                        }
                        aria-label="Previous photograph"
                        className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-[#0E1A24]/80 border border-white/15 text-white hover:text-[#C49A59] transition-colors cursor-pointer"
                      >
                        <ChevronLeft size={18} />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveImageIndex(
                            (prev) => (prev + 1) % selectedProject.images.length
                          )
                        }
                        aria-label="Next photograph"
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-[#0E1A24]/80 border border-white/15 text-white hover:text-[#C49A59] transition-colors cursor-pointer"
                      >
                        <ChevronRight size={18} />
                      </button>
                    </>
                  )}
                </>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center space-y-3">
                  <Building2 size={36} strokeWidth={1.3} className="text-[#C49A59]" />
                  <p className="text-xs tracking-[0.2em] uppercase text-white/60">
                    {selectedProject.title} — Photograph Pending
                  </p>
                </div>
              )}
            </div>

            {/* THUMBNAILS WHEN MULTIPLE PHOTOS ARE AVAILABLE */}
            {selectedProject.images.length > 1 && (
              <div className="px-6 pt-4 flex items-center gap-3 overflow-x-auto">
                {selectedProject.images.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveImageIndex(i)}
                    className={`w-20 aspect-[4/3] overflow-hidden border-2 transition-colors cursor-pointer flex-shrink-0 ${
                      activeImageIndex === i
                        ? 'border-[#C49A59]'
                        : 'border-white/10 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* PROJECT DETAILS */}
            <div className="p-6 sm:p-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-semibold tracking-[0.22em] text-[#C49A59] uppercase">
                  {selectedProject.num} • {selectedProject.category}
                </span>
                {selectedProject.location && (
                  <span className="inline-flex items-center gap-1.5 text-xs text-white/75">
                    <MapPin size={13} className="text-[#C49A59]" />
                    {selectedProject.location}
                  </span>
                )}
              </div>

              <h3 id="project-gallery-title" className="text-xl sm:text-2xl font-medium text-white">
                {selectedProject.title}
              </h3>

              <p className="text-sm sm:text-[15px] text-white/80 font-light leading-relaxed">
                {selectedProject.description}
              </p>

              <div className="pt-3 border-t border-white/10 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2.5 border border-white/20 hover:border-white text-xs font-medium tracking-wider uppercase text-white/85 hover:text-white transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
