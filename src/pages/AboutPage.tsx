import { ShieldCheck, Target, Compass, Award, CheckCircle, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

interface AboutPageProps {
  onOpenConsultation: () => void;
  onNavigate: (page: string) => void;
}

export default function AboutPage({ onOpenConsultation, onNavigate }: AboutPageProps) {
  const coreValues = [
    {
      title: 'Structural Integrity',
      desc: 'Zero compromise on BIS / IS building standards, reinforced foundations, and certified raw materials tested for decades of load durability.',
    },
    {
      title: 'Uncompromised Transparency',
      desc: 'Detailed itemized bill of quantities (BOQ) with transparent milestone-based billing and no hidden escalations.',
    },
    {
      title: 'Engineering Rigor',
      desc: 'Direct, hands-on supervision by qualified civil engineers at every stage: soil excavation, bar bending, concrete pouring, curing, and finishing.',
    },
    {
      title: 'Punctual Handover',
      desc: 'Rigorous schedule tracking ensuring projects are completed on committed dates, respecting family plans and business launch schedules.',
    },
  ];

  return (
    <div className="bg-[#171A1C] text-white font-['D-DIN'] pt-28 selection:bg-[#B18A56] selection:text-[#171A1C]">
      
      {/* -------------------------------------------------------------
          HEADER HERO BANNER
          ------------------------------------------------------------- */}
      <section className="py-20 bg-[#25292B] border-b border-white/10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#171A1C] border border-white/10">
              <span className="w-1.5 h-1.5 bg-[#B18A56] rounded-full" />
              <span className="text-xs font-bold tracking-[0.25em] text-[#B18A56] uppercase">
                About Manish Builders
              </span>
            </div>
            <h1 className="text-heading-xl uppercase font-bold text-white tracking-tight">
              Engineering Spaces. Building Legacies.
            </h1>
            <p className="text-lg text-[#A5A5A5] leading-relaxed">
              Three decades of premier civil engineering and construction excellence in Srivilliputtur, Tamil Nadu.
            </p>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          COMPANY INTRODUCTION & FOUNDER PROFILE
          ------------------------------------------------------------- */}
      <section className="py-24 bg-[#171A1C] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold tracking-[0.25em] text-[#B18A56] uppercase block">
                Heritage &amp; Origin
              </span>
              <h2 className="text-heading-lg uppercase font-bold text-white tracking-tight">
                Established on Engineering Discipline and Deep Client Trust
              </h2>
              <div className="w-16 h-[2px] bg-[#B18A56]" />

              <div className="space-y-4 text-base text-[#A5A5A5] leading-relaxed">
                <p>
                  <strong className="text-white">Manish Builders</strong> was established with a singular mission: to provide world-class civil engineering, architectural planning, and turnkey construction services to families and businesses across Srivilliputtur and South Tamil Nadu.
                </p>
                <p>
                  Spearheaded by <strong className="text-white">Sivagurunathan S</strong>, known widely and affectionately in the region as <strong className="text-[#B18A56]">Er. Kasi</strong>, the firm brings together over 30 years of hands-on civil engineering mastery. Er. Kasi's foundational philosophy has always been that a building is an enduring legacy—it must be architecturally intelligent, climatically responsive, and structurally impervious to time.
                </p>
                <p>
                  Having successfully completed over 50 landmark residential and commercial projects, Manish Builders has earned a trusted reputation for uncompromising material specifications, strict compliance with national building codes, and punctual key handovers.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap gap-4">
                <button
                  onClick={onOpenConsultation}
                  className="px-6 py-3.5 bg-[#B18A56] hover:bg-[#9A7443] text-[#171A1C] font-bold text-xs tracking-[0.1em] uppercase transition-colors"
                >
                  Schedule Founder Consultation
                </button>
                <button
                  onClick={() => onNavigate('projects')}
                  className="px-6 py-3.5 border border-white/20 hover:border-[#B18A56] text-white hover:text-[#B18A56] font-bold text-xs tracking-[0.1em] uppercase transition-colors"
                >
                  View Completed Works
                </button>
              </div>
            </div>

            {/* FOUNDER HIGHLIGHT CARD */}
            <div className="lg:col-span-5">
              <div className="p-8 sm:p-10 bg-[#25292B] border border-white/10 shadow-2xl space-y-6">
                <div className="border-b border-white/10 pb-6">
                  <div className="inline-block p-2 bg-[#B18A56]/20 text-[#B18A56] mb-3">
                    <Award size={28} />
                  </div>
                  <h3 className="text-2xl font-bold uppercase text-white">Sivagurunathan S</h3>
                  <p className="text-sm font-bold text-[#B18A56] tracking-wider uppercase mt-1">Er. Kasi</p>
                  <p className="text-xs text-[#A5A5A5] mt-1">Founder &amp; Principal Civil Engineer</p>
                </div>

                <div className="space-y-4 text-xs sm:text-sm text-[#A5A5A5]">
                  <div className="flex items-start gap-3">
                    <CheckCircle size={16} className="text-[#B18A56] flex-shrink-0 mt-0.5" />
                    <span><strong className="text-white">30+ Years in Practice:</strong> Comprehensive civil and structural engineering execution across Tamil Nadu.</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle size={16} className="text-[#B18A56] flex-shrink-0 mt-0.5" />
                    <span><strong className="text-white">50+ Projects Handed Over:</strong> Individual luxury residences, multi-story commercial buildings, and institutional spaces.</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle size={16} className="text-[#B18A56] flex-shrink-0 mt-0.5" />
                    <span><strong className="text-white">Direct Site Presence:</strong> Er. Kasi personally conducts critical foundation, casting, and finishing audits.</span>
                  </div>
                </div>

                <div className="p-4 bg-[#171A1C] border border-white/5 text-xs text-[#A5A5A5]">
                  <p className="text-white font-bold uppercase tracking-wider mb-1">Regional Headquarters</p>
                  <p>Srivilliputtur, Tamil Nadu, India</p>
                  <p className="mt-1 text-[#B18A56] font-bold">Tel: {COMPANY_INFO.phone}</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          VISION & MISSION (Warm Ivory Contrast Section)
          ------------------------------------------------------------- */}
      <section className="py-24 bg-[#F3F0E9] text-[#171A1C]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* VISION */}
            <div className="p-8 sm:p-10 bg-white border border-[#171A1C]/10 shadow-lg space-y-4">
              <div className="w-12 h-12 bg-[#B18A56]/20 border border-[#B18A56] flex items-center justify-center text-[#B18A56]">
                <Compass size={24} />
              </div>
              <span className="text-xs font-bold tracking-[0.2em] text-[#B18A56] uppercase block">
                Our Vision
              </span>
              <h3 className="text-2xl font-bold uppercase text-[#171A1C]">
                Pinnacle of Construction Trust in Tamil Nadu
              </h3>
              <p className="text-base text-[#171A1C]/80 leading-relaxed">
                To be the most trusted, engineering-driven construction company in South Tamil Nadu, renowned for delivering architecturally distinguished landmarks that combine lasting structural fortitude with timeless aesthetic appeal.
              </p>
            </div>

            {/* MISSION */}
            <div className="p-8 sm:p-10 bg-white border border-[#171A1C]/10 shadow-lg space-y-4">
              <div className="w-12 h-12 bg-[#B18A56]/20 border border-[#B18A56] flex items-center justify-center text-[#B18A56]">
                <Target size={24} />
              </div>
              <span className="text-xs font-bold tracking-[0.2em] text-[#B18A56] uppercase block">
                Our Mission
              </span>
              <h3 className="text-2xl font-bold uppercase text-[#171A1C]">
                Excellence Through Personal Supervision
              </h3>
              <p className="text-base text-[#171A1C]/80 leading-relaxed">
                To translate our clients' dreams into physical reality through meticulous planning, transparent pricing, superior material selection, and rigorous engineering supervision—ensuring every project is delivered on schedule with zero compromises.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* -------------------------------------------------------------
          CORE VALUES
          ------------------------------------------------------------- */}
      <section className="py-24 bg-[#171A1C] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          
          <div className="max-w-3xl mb-16 space-y-3">
            <span className="text-xs font-bold tracking-[0.25em] text-[#B18A56] uppercase">
              Guiding Principles
            </span>
            <h2 className="text-heading-lg uppercase font-bold text-white tracking-tight">
              Our Core Values
            </h2>
            <p className="text-[#A5A5A5] text-base">
              The foundational pillars that guide every site inspection, material procurement, and client interaction.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((val, idx) => (
              <div key={idx} className="p-6 bg-[#25292B] border border-white/5 space-y-3">
                <span className="text-xs font-bold text-[#B18A56] tracking-widest uppercase">
                  VALUE 0{idx + 1}
                </span>
                <h3 className="text-lg font-bold uppercase text-white">{val.title}</h3>
                <p className="text-xs sm:text-sm text-[#A5A5A5] leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* -------------------------------------------------------------
          CONSTRUCTION APPROACH & ENGINEERING PHILOSOPHY
          ------------------------------------------------------------- */}
      <section className="py-24 bg-[#1F2224] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold tracking-[0.25em] text-[#B18A56] uppercase block">
                Technical Execution
              </span>
              <h2 className="text-heading-lg uppercase font-bold text-white tracking-tight">
                Our Construction Approach
              </h2>
              <div className="w-16 h-[2px] bg-[#B18A56]" />

              <div className="space-y-4 text-sm sm:text-base text-[#A5A5A5] leading-relaxed">
                <p>
                  Every construction begins with an exhaustive site and geotechnical evaluation. We analyse soil load-bearing capacities, water tables, and micro-climatic patterns in Srivilliputtur to engineer foundations that withstand regional seismic and seasonal weather fluctuations.
                </p>
                <p>
                  During structural execution, our site teams employ certified 550D TMT reinforcement steel, high-durability OPC/PPC cement, and precision-tested aggregate mixes. Concrete compressive strengths are verified with standard cube compression tests before each subsequent floor is cast.
                </p>
                <p>
                  Finishing stages receive equal engineering scrutiny: multi-layered polymer waterproofing across sunken slabs, concealed conduit testing for zero electrical leakage, and precision levelling for all vitrified and natural stone surfaces.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="p-6 bg-[#25292B] border border-white/5 flex items-start gap-4">
                <ShieldCheck size={24} className="text-[#B18A56] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-base font-bold uppercase text-white">Geotechnical &amp; Soil Audits</h3>
                  <p className="text-xs sm:text-sm text-[#A5A5A5] mt-1">Foundation depth and footing size engineered specifically for local soil conditions.</p>
                </div>
              </div>

              <div className="p-6 bg-[#25292B] border border-white/5 flex items-start gap-4">
                <ShieldCheck size={24} className="text-[#B18A56] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-base font-bold uppercase text-white">Concrete Cube Strength Testing</h3>
                  <p className="text-xs sm:text-sm text-[#A5A5A5] mt-1">7-day and 28-day curing load verification before load transfer.</p>
                </div>
              </div>

              <div className="p-6 bg-[#25292B] border border-white/5 flex items-start gap-4">
                <ShieldCheck size={24} className="text-[#B18A56] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-base font-bold uppercase text-white">Multi-Layer Waterproofing</h3>
                  <p className="text-xs sm:text-sm text-[#A5A5A5] mt-1">Sunken bathroom slabs and rooftop terraces sealed against tropical monsoons.</p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* -------------------------------------------------------------
          BOTTOM ACTION BANNER
          ------------------------------------------------------------- */}
      <section className="py-20 bg-[#171A1C] text-center border-t border-white/10">
        <div className="max-w-4xl mx-auto px-6 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold uppercase text-white">
            Meet Er. Kasi to Discuss Your Next Construction
          </h2>
          <p className="text-sm text-[#A5A5A5] max-w-xl mx-auto">
            Book an obligation-free consultation at our Srivilliputtur office or arrange a site visit.
          </p>
          <button
            onClick={onOpenConsultation}
            className="px-8 py-4 bg-[#B18A56] hover:bg-[#9A7443] text-[#171A1C] font-bold text-xs tracking-[0.14em] uppercase transition-colors inline-flex items-center gap-2"
          >
            <span>Request Site Consultation</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </section>

    </div>
  );
}
