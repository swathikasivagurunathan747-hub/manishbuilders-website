import { useEffect, useRef, useState } from 'react';
import { ArrowRight, X, Building2 } from 'lucide-react';

import residentialImg from '../assets/services/residential-construction.jpg';
import commercialImg from '../assets/services/commercial-construction.jpg';
import civilImg from '../assets/services/civil-structural.jpg';
import planningImg from '../assets/services/architectural-planning.jpg';
import renovationImg from '../assets/services/renovation-remodeling.jpg';
import managementImg from '../assets/services/project-management.jpg';

interface ServiceItem {
  num: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  highlights: string[];
}

const SERVICES_LIST: ServiceItem[] = [
  {
    num: '01',
    title: 'Residential Construction',
    description:
      'Building independent houses, villas and residential spaces with quality craftsmanship and thoughtful planning.',
    image: residentialImg,
    alt: 'Modern luxury independent villa and residential construction by Manish Builders',
    highlights: [
      'Independent houses & custom family villas',
      'Climate-responsive planning & natural ventilation',
      'Turnkey execution from foundation to key handover',
    ],
  },
  {
    num: '02',
    title: 'Commercial Construction',
    description:
      'Developing offices, commercial buildings and business spaces with functional and efficient designs.',
    image: commercialImg,
    alt: 'Modern commercial office and business building construction',
    highlights: [
      'Multi-story commercial complexes & office suites',
      'High-load structural grids for flexible spaces',
      'Durable exterior facades & utility planning',
    ],
  },
  {
    num: '03',
    title: 'Civil & Structural Engineering',
    description:
      'Delivering reliable engineering solutions focused on structural strength, safety and durability.',
    image: civilImg,
    alt: 'Reinforced concrete columns, rebar framework, and civil engineering execution',
    highlights: [
      'Reinforced concrete foundations & structural framing',
      'Strict adherence to IS building safety codes',
      'Material quality verification & curing discipline',
    ],
  },
  {
    num: '04',
    title: 'Architectural Planning & Design',
    description:
      'Creating thoughtful architectural layouts and building plans tailored to individual requirements.',
    image: planningImg,
    alt: 'Architectural blueprints, floor layouts, and material planning workspace',
    highlights: [
      'Custom 2D floor plans & spatial optimization',
      'Elevation styling aligned with client preferences',
      'Practical integration of daylight and airflow',
    ],
  },
  {
    num: '05',
    title: 'Renovation & Remodeling',
    description:
      'Transforming existing spaces through renovation, extensions and modernisation.',
    image: renovationImg,
    alt: 'Modernised luxury residential interior after renovation and remodeling',
    highlights: [
      'Structural extensions & additional floor execution',
      'Interior modernisation & functional layout upgrades',
      'Waterproofing, electrical & plumbing renewal',
    ],
  },
  {
    num: '06',
    title: 'Project Management & Consultation',
    description:
      'Managing construction activities, monitoring progress and providing professional project guidance.',
    image: managementImg,
    alt: 'Civil engineer inspecting active construction site with architectural drawings',
    highlights: [
      'Direct site supervision & milestone tracking',
      'Transparent cost estimation & stage scheduling',
      'Technical guidance from concept through handover',
    ],
  },
];

interface ServicesSectionProps {
  onOpenConsultation?: () => void;
}

export default function ServicesSection({ onOpenConsultation }: ServicesSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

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
    if (!activeService) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveService(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeService]);

  const handleImageError = (num: string) => {
    setFailedImages((prev) => ({ ...prev, [num]: true }));
  };

  const revealClass = (delayClass = '') =>
    `transition-all duration-700 ease-out ${delayClass} ${
      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
    }`;

  return (
    <section
      id="services"
      ref={sectionRef}
      aria-labelledby="services-heading"
      className="relative bg-[#172B3A] text-white overflow-hidden border-t border-white/10"
    >
      {/* Subtle architectural grid lines aligned with Hero, About, and Team sections */}
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <div className="w-full h-full flex justify-between">
          <div className="w-[1px] h-full bg-white/[0.06] ml-[6%] sm:ml-[20%] lg:ml-[24%]" />
          <div className="hidden md:block w-[1px] h-full bg-white/[0.05] ml-auto mr-[26%]" />
          <div className="w-[1px] h-full bg-white/[0.06] mr-[4%] lg:mr-[6%]" />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 py-20 sm:py-24 lg:py-28">
        
        {/* SECTION HEADING */}
        <div className={`max-w-2xl space-y-4 mb-12 sm:mb-16 ${revealClass()}`}>
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-8 bg-[#C49A59]" />
            <span className="font-['Manrope'] font-semibold text-xs tracking-[0.26em] text-[#C49A59] uppercase">
              Capabilities
            </span>
          </div>

          <h2
            id="services-heading"
            className="font-['Manrope'] font-normal text-3xl sm:text-4xl lg:text-[2.65rem] tracking-tight text-white leading-[1.12] uppercase"
          >
            Our Services
          </h2>

          <p className="font-['Manrope'] font-light text-[15px] sm:text-[17px] text-white/80 leading-[1.75]">
            From concept to completion, delivering comprehensive construction solutions with precision, quality and commitment.
          </p>
        </div>

        {/* 3 × 2 DESKTOP / 2 × 3 TABLET / 1 × 6 MOBILE SERVICE GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8 items-stretch">
          {SERVICES_LIST.map((service, index) => {
            const hasFailed = Boolean(failedImages[service.num]);
            const delayMap = ['delay-75', 'delay-150', 'delay-200', 'delay-100', 'delay-150', 'delay-200'];

            return (
              <article
                key={service.num}
                className={`group h-full flex flex-col bg-[#263F52]/45 border border-white/10 hover:border-[#C49A59]/55 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 ease-out overflow-hidden ${revealClass(
                  delayMap[index] || ''
                )}`}
              >
                {/* SERVICE IMAGE (CONSISTENT 4:3 ASPECT RATIO) */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0E1A24]">
                  {!hasFailed ? (
                    <img
                      src={service.image}
                      alt={service.alt}
                      loading="lazy"
                      onError={() => handleImageError(service.num)}
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-[#172B3A] text-[#C49A59] p-6 text-center space-y-2">
                      <Building2 size={30} strokeWidth={1.3} aria-hidden="true" />
                      <span className="font-['Manrope'] text-[11px] tracking-[0.22em] uppercase text-white/60">
                        {service.title}
                      </span>
                    </div>
                  )}

                  {/* Subtle bottom scrim to anchor edge cleanly */}
                  <div
                    className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#172B3A]/60 to-transparent pointer-events-none"
                    aria-hidden="true"
                  />
                </div>

                {/* SERVICE CONTENT BODY */}
                <div className="p-6 sm:p-7 flex flex-col flex-grow justify-between space-y-5 font-['Manrope']">
                  <div className="space-y-3">
                    <span className="block text-[11px] font-semibold tracking-[0.24em] text-[#C49A59] uppercase">
                      {service.num}
                    </span>

                    <h3 className="font-medium text-lg sm:text-xl text-white tracking-tight leading-snug group-hover:text-[#C49A59] transition-colors duration-300">
                      {service.title}
                    </h3>

                    <p className="font-light text-sm text-white/75 leading-[1.7]">
                      {service.description}
                    </p>
                  </div>

                  {/* MINIMAL LEARN MORE LINK */}
                  <div className="pt-4 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => setActiveService(service)}
                      className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-white/90 hover:text-[#C49A59] transition-colors duration-300 cursor-pointer focus:outline-none"
                    >
                      <span>Learn More</span>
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

      {/* LIGHTWEIGHT IN-PAGE SERVICE DETAIL MODAL (KEEPS USER ON HOMEPAGE WITHOUT BROKEN LINKS) */}
      {activeService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          onClick={() => setActiveService(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl bg-[#172B3A] border border-white/15 shadow-2xl overflow-hidden text-white font-['Manrope']"
          >
            <button
              type="button"
              onClick={() => setActiveService(null)}
              aria-label="Close service details"
              className="absolute top-4 right-4 z-20 p-2 bg-[#172B3A]/85 border border-white/15 text-white/80 hover:text-[#C49A59] transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>

            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0E1A24]">
              <img
                src={activeService.image}
                alt={activeService.alt}
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#172B3A] via-[#172B3A]/20 to-transparent" />
              <div className="absolute bottom-4 left-6 right-6">
                <span className="text-[11px] font-semibold tracking-[0.24em] text-[#C49A59] uppercase">
                  Service {activeService.num}
                </span>
                <h3
                  id="service-modal-title"
                  className="text-xl sm:text-2xl font-medium text-white tracking-tight mt-0.5"
                >
                  {activeService.title}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-7 space-y-5">
              <p className="text-sm sm:text-[15px] text-white/85 font-light leading-relaxed">
                {activeService.description}
              </p>

              <div className="space-y-2.5 pt-2 border-t border-white/10">
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C49A59] uppercase">
                  Key Focus Areas
                </p>
                <ul className="space-y-2 text-xs sm:text-sm text-white/80">
                  {activeService.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C49A59] mt-1.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveService(null)}
                  className="px-4 py-2.5 border border-white/20 hover:border-white text-xs font-medium tracking-wider uppercase text-white/85 hover:text-white transition-colors cursor-pointer"
                >
                  Close
                </button>
                {onOpenConsultation && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveService(null);
                      onOpenConsultation();
                    }}
                    className="px-5 py-2.5 bg-[#C49A59] hover:bg-[#b08746] text-[#0E1A24] text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer"
                  >
                    Request a Consultation
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
