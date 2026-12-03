import { useEffect, useRef, useState } from 'react';
import { Target, Eye } from 'lucide-react';
import aboutImg from '../assets/about-construction.jpg';

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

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
      { threshold: 0.12 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const revealClass = (delayClass = '') =>
    `transition-all duration-700 ease-out ${delayClass} ${
      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
    }`;

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative bg-[#F5F4F0] text-[#172B3A] overflow-hidden border-t border-[#172B3A]/10"
    >
      {/* Subtle architectural grid lines aligned with Hero proportions */}
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <div className="w-full h-full flex justify-between">
          <div className="w-[1px] h-full bg-[#172B3A]/[0.06] ml-[6%] sm:ml-[20%] lg:ml-[24%]" />
          <div className="hidden md:block w-[1px] h-full bg-[#172B3A]/[0.05] ml-auto mr-[26%]" />
          <div className="w-[1px] h-full bg-[#172B3A]/[0.06] mr-[4%] lg:mr-[6%]" />
        </div>
      </div>

      {/* -------------------------------------------------------------
          PART 1: TWO-COLUMN EDITORIAL COMPANY INTRODUCTION
          ------------------------------------------------------------- */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 pt-16 sm:pt-20 lg:pt-24 pb-10 sm:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT SIDE: ARCHITECTURAL PHOTOGRAPH */}
          <div className={`lg:col-span-6 ${revealClass()}`}>
            <div className="relative group">
              {/* Architectural frame accent */}
              <div
                className="hidden sm:block absolute -top-4 -left-4 w-24 h-24 border-t border-l border-[#C49A59]/70 pointer-events-none transition-transform duration-500 group-hover:-translate-x-1 group-hover:-translate-y-1"
                aria-hidden="true"
              />

              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#172B3A] border border-[#172B3A]/15">
                <img
                  src={aboutImg}
                  alt="Authentic building construction site by Manish Builders in Srivilliputtur, Tamil Nadu"
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                {/* Subtle gradient scrim for caption readability */}
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#172B3A]/85 via-[#172B3A]/35 to-transparent pointer-events-none" />

                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white font-['Manrope']">
                  <span className="text-[11px] tracking-[0.22em] uppercase text-white/90">
                    Srivilliputtur, Tamil Nadu
                  </span>
                  <span className="text-[11px] tracking-[0.2em] uppercase text-[#C49A59] font-medium">
                    Residential &amp; Commercial
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: EDITORIAL CONTENT & COMPANY INTRODUCTION */}
          <div className={`lg:col-span-6 space-y-7 ${revealClass('delay-150')}`}>
            
            {/* EYEBROW LABEL */}
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#C49A59]" />
              <span className="font-['Manrope'] font-semibold text-xs tracking-[0.26em] text-[#C49A59] uppercase">
                ABOUT MANISH BUILDERS
              </span>
            </div>

            {/* MAIN SECTION HEADING */}
            <h2
              id="about-heading"
              className="font-['Manrope'] font-normal text-3xl sm:text-4xl lg:text-[2.85rem] tracking-tight text-[#172B3A] leading-[1.12] uppercase"
            >
              <span className="block">BEYOND BUILDING.</span>
              <span className="block text-[#263F52]">BUILDING TRUST.</span>
            </h2>

            {/* INTRODUCTION PARAGRAPHS */}
            <div className="space-y-5 font-['Manrope'] font-normal text-[16px] sm:text-[17px] text-[#263F52]/90 leading-[1.75]">
              <p>
                At Manish Builders, we believe every structure begins with a vision and becomes meaningful through experience, dedication and craftsmanship.
              </p>
              <p>
                Based in Srivilliputtur, Tamil Nadu, we specialise in residential and commercial construction, bringing over 30 years of experience and a portfolio of more than 50 completed projects.
              </p>
              <p>
                Led by <span className="text-[#172B3A] font-medium">Sivagurunathan S</span>, popularly known as <span className="text-[#172B3A] font-medium">Er. Kasi</span>, our commitment is to create lasting spaces through quality workmanship, thoughtful execution and trusted relationships.
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* -------------------------------------------------------------
          PART 3: OUR MISSION & OUR VISION (CONTRASTING ARCHITECTURAL BLOCKS)
          ------------------------------------------------------------- */}
      <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-2">
        
        {/* OUR MISSION — DEEP NAVY */}
        <article className="bg-[#172B3A] text-white px-6 sm:px-10 lg:px-14 xl:px-16 py-8 sm:py-10 lg:py-11 border-t border-white/10 lg:border-r lg:border-white/10">
          <div className={`max-w-lg ml-auto lg:mx-0 space-y-3.5 ${revealClass('delay-150')}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-7 bg-[#C49A59]" />
                <span className="font-['Manrope'] font-semibold text-[11px] tracking-[0.26em] text-[#C49A59] uppercase">
                  OUR MISSION
                </span>
              </div>
              <div className="w-8 h-8 border border-white/15 flex items-center justify-center text-[#C49A59]">
                <Target size={15} strokeWidth={1.5} aria-hidden="true" />
              </div>
            </div>

            <h3 className="font-['Manrope'] font-normal text-xl sm:text-2xl lg:text-[1.65rem] tracking-tight text-white uppercase leading-snug">
              BUILDING WITH PURPOSE.
            </h3>

            <p className="font-['Manrope'] font-light text-sm sm:text-[15px] text-white/85 leading-[1.65]">
              To deliver dependable residential and commercial construction solutions through quality workmanship, thoughtful planning and a commitment to understanding and fulfilling our clients' needs.
            </p>
          </div>
        </article>

        {/* OUR VISION — STEEL BLUE */}
        <article className="bg-[#263F52] text-white px-6 sm:px-10 lg:px-14 xl:px-16 py-8 sm:py-10 lg:py-11 border-t border-white/10">
          <div className={`max-w-lg ml-auto lg:mx-0 space-y-3.5 ${revealClass('delay-300')}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-7 bg-[#C49A59]" />
                <span className="font-['Manrope'] font-semibold text-[11px] tracking-[0.26em] text-[#C49A59] uppercase">
                  OUR VISION
                </span>
              </div>
              <div className="w-8 h-8 border border-white/15 flex items-center justify-center text-[#C49A59]">
                <Eye size={15} strokeWidth={1.5} aria-hidden="true" />
              </div>
            </div>

            <h3 className="font-['Manrope'] font-normal text-xl sm:text-2xl lg:text-[1.65rem] tracking-tight text-white uppercase leading-snug">
              CREATING A LASTING IMPACT.
            </h3>

            <p className="font-['Manrope'] font-light text-sm sm:text-[15px] text-white/85 leading-[1.65]">
              To become a trusted name in construction by creating enduring spaces that enrich the way people live and work, guided by experience, integrity and a commitment to excellence.
            </p>
          </div>
        </article>

      </div>
    </section>
  );
}
