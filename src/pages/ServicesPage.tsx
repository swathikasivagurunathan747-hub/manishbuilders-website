import { useState } from 'react';
import { Home, Building, ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { RESIDENTIAL_SERVICES, COMMERCIAL_SERVICES } from '../data/companyData';

interface ServicesPageProps {
  onOpenConsultation: () => void;
  onNavigate: (page: string) => void;
}

export default function ServicesPage({ onOpenConsultation, onNavigate }: ServicesPageProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'residential' | 'commercial'>('all');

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
                Construction Services
              </span>
            </div>
            <h1 className="text-heading-xl uppercase font-bold text-white tracking-tight">
              Civil Engineering &amp; Construction Specialisms
            </h1>
            <p className="text-lg text-[#A5A5A5] leading-relaxed">
              Comprehensive turnkey civil execution across bespoke residential and commercial sectors in Srivilliputtur and South Tamil Nadu.
            </p>

            {/* TAB SELECTOR */}
            <div className="pt-6 flex flex-wrap gap-2">
              <button
                onClick={() => setActiveTab('all')}
                className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                  activeTab === 'all'
                    ? 'bg-[#B18A56] text-[#171A1C]'
                    : 'bg-[#171A1C] text-[#A5A5A5] hover:text-white border border-white/10'
                }`}
              >
                All Services
              </button>
              <button
                onClick={() => setActiveTab('residential')}
                className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2 ${
                  activeTab === 'residential'
                    ? 'bg-[#B18A56] text-[#171A1C]'
                    : 'bg-[#171A1C] text-[#A5A5A5] hover:text-white border border-white/10'
                }`}
              >
                <Home size={14} />
                <span>Residential Construction</span>
              </button>
              <button
                onClick={() => setActiveTab('commercial')}
                className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2 ${
                  activeTab === 'commercial'
                    ? 'bg-[#B18A56] text-[#171A1C]'
                    : 'bg-[#171A1C] text-[#A5A5A5] hover:text-white border border-white/10'
                }`}
              >
                <Building size={14} />
                <span>Commercial Construction</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          SECTOR 1: RESIDENTIAL CONSTRUCTION
          ------------------------------------------------------------- */}
      {(activeTab === 'all' || activeTab === 'residential') && (
        <section className="py-24 bg-[#171A1C] border-b border-white/10">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            
            <div className="max-w-3xl mb-16 space-y-3">
              <div className="flex items-center gap-2">
                <Home size={18} className="text-[#B18A56]" />
                <span className="text-xs font-bold tracking-[0.25em] text-[#B18A56] uppercase">
                  Sector 01
                </span>
              </div>
              <h2 className="text-heading-xl uppercase font-bold text-white tracking-tight">
                Residential Construction
              </h2>
              <div className="w-16 h-[2px] bg-[#B18A56]" />
              <p className="text-[#A5A5A5] text-base leading-relaxed pt-1">
                We craft bespoke residential homes that integrate modern architectural aesthetics, Vasthu compliance, and structural fortitude engineered to stand for generations.
              </p>
            </div>

            <div className="space-y-12">
              {RESIDENTIAL_SERVICES.map((service, index) => (
                <div
                  key={service.id}
                  className="bg-[#25292B] border border-white/5 p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start hover:border-[#B18A56]/30 transition-all duration-300"
                >
                  <div className="lg:col-span-5 space-y-4">
                    <span className="text-xs font-bold text-[#B18A56] tracking-widest uppercase">
                      Residential Service 0{index + 1}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold uppercase text-white">
                      {service.title}
                    </h3>
                    <p className="text-xs font-bold text-[#B18A56] uppercase tracking-wider">
                      {service.tagline}
                    </p>
                    <p className="text-sm sm:text-base text-[#A5A5A5] leading-relaxed">
                      {service.description}
                    </p>
                    <div className="pt-2">
                      <button
                        onClick={onOpenConsultation}
                        className="px-6 py-3.5 bg-[#B18A56] hover:bg-[#9A7443] text-[#171A1C] font-bold text-xs tracking-wider uppercase flex items-center gap-2 transition-colors"
                      >
                        <span>Schedule Residential Site Audit</span>
                        <ArrowUpRight size={15} />
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-7 bg-[#171A1C] p-6 sm:p-8 border border-white/5 space-y-6">
                    <div>
                      <h4 className="text-xs font-bold tracking-[0.2em] text-[#B18A56] uppercase mb-3">
                        Engineering Features &amp; Standards
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {service.features.map((feat, i) => (
                          <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-white/90">
                            <ShieldCheck size={16} className="text-[#B18A56] flex-shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/5">
                      <h4 className="text-xs font-bold tracking-[0.2em] text-white uppercase mb-3">
                        Project Deliverables Included
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {service.deliverables.map((deliv, i) => (
                          <span
                            key={i}
                            className="px-3 py-1.5 bg-[#25292B] border border-white/10 text-xs text-[#A5A5A5]"
                          >
                            ✓ {deliv}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>
      )}

      {/* -------------------------------------------------------------
          SECTOR 2: COMMERCIAL CONSTRUCTION
          ------------------------------------------------------------- */}
      {(activeTab === 'all' || activeTab === 'commercial') && (
        <section className="py-24 bg-[#1F2224] border-b border-white/10">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            
            <div className="max-w-3xl mb-16 space-y-3">
              <div className="flex items-center gap-2">
                <Building size={18} className="text-[#B18A56]" />
                <span className="text-xs font-bold tracking-[0.25em] text-[#B18A56] uppercase">
                  Sector 02
                </span>
              </div>
              <h2 className="text-heading-xl uppercase font-bold text-white tracking-tight">
                Commercial Construction
              </h2>
              <div className="w-16 h-[2px] bg-[#B18A56]" />
              <p className="text-[#A5A5A5] text-base leading-relaxed pt-1">
                Engineering high-capacity commercial complexes, retail storefronts, and enterprise spaces built for commercial profitability, safety, and longevity.
              </p>
            </div>

            <div className="space-y-12">
              {COMMERCIAL_SERVICES.map((service, index) => (
                <div
                  key={service.id}
                  className="bg-[#25292B] border border-white/5 p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start hover:border-[#B18A56]/30 transition-all duration-300"
                >
                  <div className="lg:col-span-5 space-y-4">
                    <span className="text-xs font-bold text-[#B18A56] tracking-widest uppercase">
                      Commercial Service 0{index + 1}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold uppercase text-white">
                      {service.title}
                    </h3>
                    <p className="text-xs font-bold text-[#B18A56] uppercase tracking-wider">
                      {service.tagline}
                    </p>
                    <p className="text-sm sm:text-base text-[#A5A5A5] leading-relaxed">
                      {service.description}
                    </p>
                    <div className="pt-2">
                      <button
                        onClick={onOpenConsultation}
                        className="px-6 py-3.5 bg-[#B18A56] hover:bg-[#9A7443] text-[#171A1C] font-bold text-xs tracking-wider uppercase flex items-center gap-2 transition-colors"
                      >
                        <span>Request Commercial Project BOQ</span>
                        <ArrowUpRight size={15} />
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-7 bg-[#171A1C] p-6 sm:p-8 border border-white/5 space-y-6">
                    <div>
                      <h4 className="text-xs font-bold tracking-[0.2em] text-[#B18A56] uppercase mb-3">
                        Commercial Engineering Specifications
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {service.features.map((feat, i) => (
                          <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-white/90">
                            <ShieldCheck size={16} className="text-[#B18A56] flex-shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/5">
                      <h4 className="text-xs font-bold tracking-[0.2em] text-white uppercase mb-3">
                        Contractual Deliverables
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {service.deliverables.map((deliv, i) => (
                          <span
                            key={i}
                            className="px-3 py-1.5 bg-[#25292B] border border-white/10 text-xs text-[#A5A5A5]"
                          >
                            ✓ {deliv}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>
      )}

      {/* -------------------------------------------------------------
          BOTTOM ACTION BANNER
          ------------------------------------------------------------- */}
      <section className="py-20 bg-[#171A1C] text-center border-t border-white/10">
        <div className="max-w-4xl mx-auto px-6 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold uppercase text-white">
            Need Expert Civil Consultation for Your Site?
          </h2>
          <p className="text-sm text-[#A5A5A5] max-w-xl mx-auto">
            Discuss your residential dream or commercial property layout directly with Er. Kasi.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={onOpenConsultation}
              className="px-8 py-4 bg-[#B18A56] hover:bg-[#9A7443] text-[#171A1C] font-bold text-xs tracking-[0.14em] uppercase transition-colors inline-flex items-center gap-2"
            >
              <span>Book Site Consultation</span>
              <ArrowRight size={15} />
            </button>
            <button
              onClick={() => onNavigate('projects')}
              className="px-8 py-4 border border-white/20 hover:border-white text-white font-bold text-xs tracking-[0.14em] uppercase transition-colors"
            >
              View Our Completed Works
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
