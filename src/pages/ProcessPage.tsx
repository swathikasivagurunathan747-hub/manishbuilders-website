import { CheckCircle, Clock, ArrowRight, ShieldCheck } from 'lucide-react';
import { PROCESS_STEPS } from '../data/companyData';

interface ProcessPageProps {
  onOpenConsultation: () => void;
}

export default function ProcessPage({ onOpenConsultation }: ProcessPageProps) {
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
                Construction Methodology
              </span>
            </div>
            <h1 className="text-heading-xl uppercase font-bold text-white tracking-tight">
              Our 8-Stage Construction Journey
            </h1>
            <p className="text-lg text-[#A5A5A5] leading-relaxed">
              From soil testing and structural estimation to daily engineer oversight and key handover—a disciplined, transparent process with zero ambiguity.
            </p>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          8-STAGE DETAILED TIMELINE
          ------------------------------------------------------------- */}
      <section className="py-24 bg-[#171A1C] border-b border-white/10">
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          
          <div className="space-y-12 relative before:absolute before:inset-0 before:left-4 sm:before:left-1/2 before:w-[2px] before:bg-white/10 before:-translate-x-1/2 before:z-0">
            
            {PROCESS_STEPS.map((step, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={step.step}
                  className={`relative z-10 flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  } gap-6 sm:gap-12`}
                >
                  {/* TIMELINE CENTER BADGE */}
                  <div className="hidden sm:flex absolute left-1/2 -translate-x-1/2 w-10 h-10 bg-[#171A1C] border-2 border-[#B18A56] items-center justify-center text-xs font-bold text-[#B18A56] rounded-full shadow-lg z-20">
                    {step.step}
                  </div>

                  {/* CONTENT CARD */}
                  <div className="w-full sm:w-1/2 bg-[#25292B] border border-white/10 p-6 sm:p-8 space-y-4 hover:border-[#B18A56]/50 transition-colors">
                    <div className="flex items-center justify-between border-b border-white/5 pb-3">
                      <span className="text-xs font-bold tracking-widest text-[#B18A56] uppercase">
                        STAGE {step.step}
                      </span>
                      <span className="text-[11px] text-[#A5A5A5] flex items-center gap-1.5 bg-[#171A1C] px-2.5 py-1 border border-white/5">
                        <Clock size={12} className="text-[#B18A56]" />
                        <span>{step.timeframe}</span>
                      </span>
                    </div>

                    <h2 className="text-xl sm:text-2xl font-bold uppercase text-white tracking-tight">
                      {step.title}
                    </h2>

                    <p className="text-xs sm:text-sm text-[#A5A5A5] leading-relaxed">
                      {step.shortDesc}
                    </p>

                    <div className="pt-3 border-t border-white/5 space-y-2">
                      <p className="text-[11px] font-bold text-white uppercase tracking-wider flex items-center gap-1">
                        <ShieldCheck size={13} className="text-[#B18A56]" />
                        <span>Stage Deliverables:</span>
                      </p>
                      <ul className="space-y-1.5 text-xs text-[#A5A5A5]">
                        {step.deliverables.map((d, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle size={13} className="text-[#B18A56] flex-shrink-0 mt-0.5" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* EMPTY HALF FOR GRID ALIGNMENT */}
                  <div className="hidden sm:block w-1/2" />
                </div>
              );
            })}

          </div>

        </div>
      </section>

      {/* -------------------------------------------------------------
          BOTTOM ACTION BANNER
          ------------------------------------------------------------- */}
      <section className="py-24 bg-[#B18A56] text-[#171A1C] text-center">
        <div className="max-w-4xl mx-auto px-6 space-y-6">
          <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#171A1C]/80 block">
            Step 01 Begins Today
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold uppercase text-[#171A1C]">
            Ready to Begin Stage 01: Initial Consultation?
          </h2>
          <p className="text-base text-[#171A1C]/90 max-w-xl mx-auto">
            Directly connect with Er. Kasi to discuss your plot location, space requirements, and budget framework.
          </p>
          <div className="pt-2">
            <button
              onClick={onOpenConsultation}
              className="px-8 py-4 bg-[#171A1C] hover:bg-[#25292B] text-white font-bold text-xs tracking-[0.14em] uppercase transition-colors inline-flex items-center gap-2 active:scale-95 shadow-xl"
            >
              <span>Schedule Step 01 Consultation</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
