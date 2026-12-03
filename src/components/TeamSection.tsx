import { useEffect, useRef, useState } from 'react';
import { User } from 'lucide-react';
import sivagurunathanImg from '../assets/team-sivagurunathan.jpg';
import rathnaDeviImg from '../assets/team-rathna-devi.jpg';

interface TeamMember {
  id: string;
  name: string;
  designation: string;
  description: string;
  initials: string;
  imageSrc?: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'sivagurunathan-s',
    name: 'Sivagurunathan S',
    designation: 'Founder & Owner | Civil Engineer',
    description:
      'Leading Manish Builders with a vision for quality construction, customer satisfaction and lasting excellence.',
    initials: 'SS',
    imageSrc: sivagurunathanImg,
  },
  {
    id: 'rathna-devi-s',
    name: 'Rathna Devi S',
    designation: 'Administrative & Accounts Manager',
    description:
      'Overseeing accounts, financial management, administration and day-to-day business operations.',
    initials: 'RD',
    imageSrc: rathnaDeviImg,
  },
];

interface PortraitFrameProps {
  member: TeamMember;
}

function PortraitFrame({ member }: PortraitFrameProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(member.imageSrc) && !imgFailed;

  return (
    <div className="relative aspect-square w-36 h-36 sm:w-40 sm:h-40 overflow-hidden bg-white border border-[#172B3A]/10 group-hover:border-[#C49A59]/50 transition-all duration-500">
      {showImage ? (
        <img
          src={member.imageSrc}
          alt={`${member.name} — ${member.designation}, Manish Builders`}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover object-[center_12%] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      ) : (
        <div className="relative w-full h-full bg-[#172B3A] flex flex-col items-center justify-center p-5 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
          <div
            className="absolute inset-3.5 border border-[#C49A59]/25 pointer-events-none"
            aria-hidden="true"
          />
          <div className="relative z-10 flex flex-col items-center text-center space-y-2.5">
            <div className="w-14 h-14 rounded-full border border-[#C49A59]/40 bg-[#263F52]/50 flex items-center justify-center text-[#C49A59]">
              <User size={26} strokeWidth={1.25} aria-hidden="true" />
            </div>
            <div className="space-y-0.5 font-['Manrope']">
              <span className="block text-[11px] tracking-[0.24em] uppercase text-[#C49A59] font-semibold">
                {member.initials}
              </span>
              <span className="block text-[9px] tracking-[0.15em] uppercase text-white/45">
                Portrait Pending
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Subtle bottom accent line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C49A59]/0 group-hover:bg-[#C49A59] transition-colors duration-500 pointer-events-none"
        aria-hidden="true"
      />
    </div>
  );
}

export default function TeamSection() {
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
      id="team"
      ref={sectionRef}
      aria-labelledby="team-heading"
      className="relative bg-[#F5F4F0] text-[#172B3A] overflow-hidden border-t border-[#172B3A]/10"
    >
      {/* Subtle architectural grid lines aligned with Hero and About sections */}
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <div className="w-full h-full flex justify-between">
          <div className="w-[1px] h-full bg-[#172B3A]/[0.06] ml-[6%] sm:ml-[20%] lg:ml-[24%]" />
          <div className="hidden md:block w-[1px] h-full bg-[#172B3A]/[0.05] ml-auto mr-[26%]" />
          <div className="w-[1px] h-full bg-[#172B3A]/[0.06] mr-[4%] lg:mr-[6%]" />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 py-10 sm:py-12 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">

          {/* LEFT 4 COLUMNS: SECTION HEADER */}
          <div className={`lg:col-span-4 space-y-2.5 ${revealClass()}`}>
            <div className="flex items-center gap-2.5">
              <span className="h-[1px] w-6 bg-[#C49A59]" />
              <span className="font-['Manrope'] font-semibold text-[10px] tracking-[0.26em] text-[#C49A59] uppercase">
                Leadership
              </span>
            </div>

            <h2
              id="team-heading"
              className="font-['Manrope'] font-normal text-xl sm:text-2xl lg:text-[1.75rem] tracking-tight text-[#172B3A] leading-[1.18] uppercase"
            >
              Meet Our Team
            </h2>

            <p className="font-['Manrope'] font-normal text-xs sm:text-[13px] lg:text-sm text-[#263F52]/90 leading-[1.65] max-w-sm">
              The people behind our vision, committed to building trust, quality and lasting relationships.
            </p>
          </div>

          {/* RIGHT 8 COLUMNS: TWO EQUAL TEAM CARDS FILLING REMAINING WIDTH */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            {TEAM_MEMBERS.map((member, index) => (
              <article
                key={member.id}
                className={`group bg-white border border-[#172B3A]/10 hover:border-[#C49A59]/50 p-5 sm:p-6 shadow-sm hover:shadow-md transition-all duration-500 ease-out hover:-translate-y-0.5 flex flex-col items-start ${revealClass(
                  index === 0 ? 'delay-100' : 'delay-200'
                )}`}
              >
                {/* COMPACT SQUARE PORTRAIT */}
                <PortraitFrame member={member} />

                {/* SMALLER REFINED PROFILE DETAILS */}
                <div className="pt-3.5 space-y-1 font-['Manrope']">
                  <h3 className="font-semibold text-[15px] sm:text-base text-[#172B3A] tracking-tight">
                    {member.name}
                  </h3>
                  <p className="font-medium text-[11px] tracking-[0.04em] text-[#C49A59]">
                    {member.designation}
                  </p>
                  <p className="font-normal text-xs text-[#263F52]/85 leading-relaxed pt-1">
                    {member.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
