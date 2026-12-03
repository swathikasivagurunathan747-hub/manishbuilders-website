import { ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  onOpenConsultation: () => void;
  onNavigate: (page: string) => void;
}

export default function HeroSection({ onOpenConsultation, onNavigate }: HeroSectionProps) {
  const scrollToContent = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth',
    });
  };

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-between overflow-hidden bg-[#0A1118] text-white">
      
      {/* -------------------------------------------------------------
          1. FULL-SCREEN BACKGROUND VIDEO WITH TRANSLUCENT OVERLAY
          ------------------------------------------------------------- */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/assets/hero.jpg"
          className="w-full h-full object-cover brightness-[0.6] contrast-[1.1] scale-100"
        >
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
          <source src="/videos/background video.mp4" type="video/mp4" />
        </video>

        {/* Dark translucent cinematic overlay for crisp legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0E1A24]/85 via-[#0E1A24]/60 to-[#0E1A24]/75 pointer-events-none" />
      </div>

      {/* -------------------------------------------------------------
          2. EXACT ARCHITECTURAL GRID-LINE OVERLAY (TURNER SYSTEM)
          ------------------------------------------------------------- */}
      <div className="absolute inset-0 z-10 pointer-events-none" aria-hidden="true">
        {/* Desktop Vertical Column Lines */}
        <div className="w-full h-full flex justify-between">
          {/* Vertical line 1: Left boundary / intersects headline (~24% from left) */}
          <div className="w-[1px] h-full bg-white/20 ml-[6%] sm:ml-[20%] lg:ml-[24%]" />

          {/* Vertical line 2: Center-Right boundary (~68% from left) */}
          <div className="hidden md:block w-[1px] h-full bg-white/15 ml-auto mr-[26%]" />

          {/* Vertical line 3: Far right gutter boundary (~94% from left) */}
          <div className="w-[1px] h-full bg-white/20 mr-[4%] lg:mr-[6%]" />
        </div>
      </div>

      {/* -------------------------------------------------------------
          3. MAIN HERO CONTENT AREA (BOLD ARCHITECTURAL DISPLAY TYPOGRAPHY)
          ------------------------------------------------------------- */}
      <div className="relative z-20 w-full flex-grow flex flex-col justify-center pt-24 sm:pt-28 pb-20 px-6 sm:px-12 lg:px-16 xl:px-20">
        <div className="w-full">
          
          {/* Positioned on the left side with bold architectural display hierarchy */}
          <div className="max-w-3xl ml-0 sm:ml-2 lg:ml-6 space-y-6">
            
            {/* EYEBROW LABEL WITH HORIZONTAL RULE */}
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#C49A59]" />
              <span className="font-['Manrope'] font-bold text-xs sm:text-[13px] lg:text-[14px] tracking-[0.28em] text-[#C49A59] uppercase">
                Civil Engineering &amp; Construction
              </span>
            </div>

            {/* UNBOLDED STACKED UPPERCASE HEADLINE (ALL WHITE) */}
            <h1 className="font-['Manrope'] font-normal text-3xl sm:text-5xl lg:text-[3.5rem] xl:text-[4.15rem] tracking-normal text-white leading-[1.06] uppercase">
              <span className="block">BEYOND</span>
              <span className="block">CONSTRUCTION.</span>
            </h1>

            {/* SUPPORTING TEXT */}
            <p className="font-['Manrope'] font-normal text-[17px] sm:text-[19px] lg:text-[20px] text-white/90 max-w-2xl leading-relaxed">
              We create lasting spaces through experience, commitment and craftsmanship.
            </p>

            {/* SECONDARY CTA WITH GOLD ARROW */}
            <div className="pt-1 sm:pt-2">
              <button
                onClick={() => onNavigate('contact')}
                onDoubleClick={onOpenConsultation}
                className="group inline-flex items-center gap-2.5 text-white hover:text-[#C49A59] transition-all duration-300 focus:outline-none cursor-pointer"
              >
                <span className="font-['Manrope'] font-bold text-xs sm:text-[13px] tracking-[0.18em] uppercase text-white/95 group-hover:text-[#C49A59] transition-colors">
                  LET'S BUILD SOMETHING MEANINGFUL.
                </span>
                <span className="inline-flex items-center justify-center text-[#C49A59] group-hover:translate-x-1.5 transition-transform duration-300">
                  <ArrowRight size={15} strokeWidth={2.5} />
                </span>
              </button>
            </div>

            {/* CREDIBILITY & LOCATION STRIP */}
            <div className="pt-4 sm:pt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] sm:text-xs tracking-[0.14em] uppercase font-['Manrope'] text-white/55 border-t border-white/10">
              <span className="text-white/80 font-medium">30+ YEARS OF EXPERIENCE</span>
              <span className="text-[#C49A59]">•</span>
              <span className="text-white/80 font-medium">50+ COMPLETED PROJECTS</span>
              <span className="text-[#C49A59]">•</span>
              <span className="text-white/60">SRIVILLIPUTTUR, TAMIL NADU, INDIA</span>
            </div>

          </div>

        </div>
      </div>

      {/* -------------------------------------------------------------
          4. VERTICAL SCROLL INDICATOR (BOTTOM-LEFT CORNER)
          ------------------------------------------------------------- */}
      <div className="relative z-20 px-6 lg:px-12 pb-8 flex items-end justify-between">
        <button
          onClick={scrollToContent}
          className="flex items-center gap-3 text-white/70 hover:text-white transition-colors focus:outline-none group cursor-pointer"
          aria-label="Scroll down"
        >
          {/* Minimalist mouse / capsule icon */}
          <div className="w-5 h-8 border border-white/40 group-hover:border-[#C49A59] rounded-full flex justify-center p-1 transition-colors">
            <div className="w-1 h-2 bg-[#C49A59] rounded-full animate-scroll-wheel" />
          </div>

          {/* Vertical SCROLL label */}
          <span className="font-['Manrope'] text-[10px] tracking-[0.25em] uppercase font-bold text-white/60 group-hover:text-white transition-colors">
            Scroll
          </span>
        </button>

        {/* Small subtle status note */}
        <div className="hidden sm:block text-[10px] tracking-[0.2em] uppercase text-white/40 font-['Manrope']">
          SIVAGURUNATHAN S (ER. KASI) • FOUNDER
        </div>
      </div>

    </section>
  );
}
