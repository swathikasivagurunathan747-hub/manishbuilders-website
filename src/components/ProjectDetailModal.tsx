import { X, MapPin, CheckCircle, ArrowRight } from 'lucide-react';
import type { ProjectItem } from '../data/companyData';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onOpenConsultation: () => void;
}

export default function ProjectDetailModal({ project, onClose, onOpenConsultation }: ProjectDetailModalProps) {
  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm overflow-y-auto"
    >
      <div className="relative w-full max-w-3xl bg-[#171A1C] border border-white/10 shadow-2xl my-8 text-white font-['D-DIN'] overflow-hidden">
        
        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 text-white bg-[#171A1C]/80 hover:bg-[#B18A56] hover:text-[#171A1C] transition-colors border border-white/10"
          aria-label="Close project modal"
        >
          <X size={20} />
        </button>

        {/* PROJECT IMAGE HEADER */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-[#25292B]">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover brightness-[0.75] contrast-[1.1]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#171A1C] via-[#171A1C]/40 to-transparent" />
          
          <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-block px-3 py-1 bg-[#B18A56] text-[#171A1C] text-[11px] font-bold tracking-[0.2em] uppercase mb-2">
                {project.category} • {project.status}
              </span>
              <h2 id="project-modal-title" className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white">
                {project.title}
              </h2>
            </div>
            
            <div className="flex items-center gap-2 text-xs text-[#A5A5A5] bg-[#171A1C]/80 px-3 py-1.5 border border-white/10">
              <MapPin size={14} className="text-[#B18A56]" />
              <span>{project.location}</span>
            </div>
          </div>
        </div>

        {/* PROJECT DETAILS BODY */}
        <div className="p-6 sm:p-8 space-y-6">
          
          {/* QUICK SPECS ROW */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 p-4 bg-[#25292B] border border-white/5 text-xs">
            <div>
              <p className="text-[#A5A5A5] uppercase tracking-wider font-bold">Category</p>
              <p className="text-white font-bold text-sm capitalize">{project.category} Construction</p>
            </div>
            {project.builtUpArea && (
              <div>
                <p className="text-[#A5A5A5] uppercase tracking-wider font-bold">Built-up Area</p>
                <p className="text-[#B18A56] font-bold text-sm">{project.builtUpArea}</p>
              </div>
            )}
            {project.year && (
              <div>
                <p className="text-[#A5A5A5] uppercase tracking-wider font-bold">Handover Year</p>
                <p className="text-white font-bold text-sm">{project.year}</p>
              </div>
            )}
          </div>

          {/* DESCRIPTION */}
          <div>
            <h3 className="text-xs font-bold tracking-[0.2em] text-[#B18A56] uppercase mb-2">
              Architectural &amp; Structural Overview
            </h3>
            <p className="text-sm sm:text-base text-[#A5A5A5] leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* SCOPE OF WORK */}
          <div>
            <h3 className="text-xs font-bold tracking-[0.2em] text-[#B18A56] uppercase mb-3">
              Scope of Execution
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.scope.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-white/90">
                  <CheckCircle size={15} className="text-[#B18A56] flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* KEY HIGHLIGHTS */}
          {project.highlights && project.highlights.length > 0 && (
            <div>
              <h3 className="text-xs font-bold tracking-[0.2em] text-[#B18A56] uppercase mb-3">
                Key Engineering Highlights
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.highlights.map((h, i) => (
                  <span key={i} className="px-3 py-1 bg-[#25292B] border border-[#B18A56]/30 text-xs text-white">
                    {h}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* ACTION BUTTONS */}
          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-3 justify-end">
            <button
              onClick={onClose}
              className="px-6 py-3 border border-white/20 hover:border-white text-white font-bold text-xs tracking-wider uppercase transition-colors"
            >
              Back to Portfolio
            </button>
            <button
              onClick={() => {
                onClose();
                onOpenConsultation();
              }}
              className="px-6 py-3 bg-[#B18A56] hover:bg-[#9A7443] text-[#171A1C] font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-colors"
            >
              <span>Enquire Similar Project</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
