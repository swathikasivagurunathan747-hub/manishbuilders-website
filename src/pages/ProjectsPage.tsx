import { useState } from 'react';
import { MapPin, ArrowRight, CheckCircle } from 'lucide-react';
import { FEATURED_PROJECTS, type ProjectItem } from '../data/companyData';

interface ProjectsPageProps {
  onSelectProject: (project: ProjectItem) => void;
  onOpenConsultation: () => void;
}

export default function ProjectsPage({ onSelectProject, onOpenConsultation }: ProjectsPageProps) {
  const [filter, setFilter] = useState<'all' | 'residential' | 'commercial' | 'ongoing' | 'completed'>('all');

  const filtered = FEATURED_PROJECTS.filter((proj) => {
    if (filter === 'all') return true;
    if (filter === 'residential') return proj.category === 'residential';
    if (filter === 'commercial') return proj.category === 'commercial';
    if (filter === 'ongoing') return proj.status === 'ongoing';
    if (filter === 'completed') return proj.status === 'completed';
    return true;
  });

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'residential', label: 'Residential' },
    { id: 'commercial', label: 'Commercial' },
    { id: 'ongoing', label: 'Ongoing' },
    { id: 'completed', label: 'Completed' },
  ];

  return (
    <div className="bg-[#171A1C] text-white font-['D-DIN'] pt-28 selection:bg-[#B18A56] selection:text-[#171A1C]">
      
      {/* -------------------------------------------------------------
          PORTFOLIO HEADER HERO BANNER
          ------------------------------------------------------------- */}
      <section className="py-20 bg-[#25292B] border-b border-white/10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#171A1C] border border-white/10">
              <span className="w-1.5 h-1.5 bg-[#B18A56] rounded-full" />
              <span className="text-xs font-bold tracking-[0.25em] text-[#B18A56] uppercase">
                Architectural Portfolio
              </span>
            </div>
            <h1 className="text-heading-xl uppercase font-bold text-white tracking-tight">
              Selected Works &amp; Landmark Builds
            </h1>
            <p className="text-lg text-[#A5A5A5] leading-relaxed">
              Showcasing over 30 years of engineering pedigree across Srivilliputtur, Rajapalayam, and Tamil Nadu.
            </p>

            {/* FILTER BUTTONS */}
            <div className="pt-6 flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setFilter(cat.id as any)}
                  className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                    filter === cat.id
                      ? 'bg-[#B18A56] text-[#171A1C]'
                      : 'bg-[#171A1C] text-[#A5A5A5] hover:text-white border border-white/10'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          PROJECTS GRID
          ------------------------------------------------------------- */}
      <section className="py-24 bg-[#171A1C]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          
          <div className="mb-8 flex items-center justify-between text-xs text-[#A5A5A5]">
            <p>
              Showing <strong className="text-white">{filtered.length}</strong> {filter === 'all' ? 'total' : filter} projects
            </p>
            <p className="uppercase tracking-wider text-[#B18A56] font-bold">
              Click any project to view architectural scope
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {filtered.map((project) => (
              <div
                key={project.id}
                onClick={() => onSelectProject(project)}
                className="group bg-[#25292B] border border-white/5 overflow-hidden cursor-pointer hover:border-[#B18A56]/60 transition-all duration-300 flex flex-col justify-between"
              >
                {/* PROJECT IMAGE */}
                <div className="relative h-72 sm:h-80 w-full overflow-hidden bg-[#171A1C]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover brightness-[0.7] contrast-[1.1] group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171A1C] via-[#171A1C]/30 to-transparent" />
                  
                  {/* CATEGORY & STATUS TAGS */}
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="px-3 py-1 bg-[#171A1C]/80 border border-white/10 text-white text-[10px] font-bold tracking-[0.2em] uppercase">
                      {project.category}
                    </span>
                    <span className="px-3 py-1 bg-[#B18A56] text-[#171A1C] text-[10px] font-bold tracking-[0.2em] uppercase">
                      {project.status}
                    </span>
                  </div>

                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="flex items-center gap-1.5 text-xs text-[#B18A56] font-bold tracking-widest uppercase mb-1">
                      <MapPin size={13} />
                      <span>{project.location}</span>
                    </div>
                    <h3 className="text-2xl font-bold uppercase text-white group-hover:text-[#B18A56] transition-colors leading-tight">
                      {project.title}
                    </h3>
                  </div>
                </div>

                {/* PROJECT BODY & SCOPE PREVIEW */}
                <div className="p-6 sm:p-8 space-y-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-white">
                    {project.subtitle}
                  </p>
                  <p className="text-xs sm:text-sm text-[#A5A5A5] leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  <div className="pt-2 border-t border-white/5 space-y-2">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#B18A56]">
                      Scope of Execution:
                    </p>
                    <div className="grid grid-cols-2 gap-1.5 text-xs text-white/80">
                      {project.scope.slice(0, 4).map((s, idx) => (
                        <div key={idx} className="flex items-center gap-1.5 truncate">
                          <CheckCircle size={12} className="text-[#B18A56] flex-shrink-0" />
                          <span className="truncate">{s}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                    <span className="text-[11px] text-[#A5A5A5] uppercase tracking-wider">
                      Area: <strong className="text-white">{project.builtUpArea || 'Custom Size'}</strong>
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#B18A56] group-hover:translate-x-1 transition-transform flex items-center gap-1">
                      <span>View Specifications</span>
                      <ArrowRight size={14} />
                    </span>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* -------------------------------------------------------------
          BOTTOM ACTION BANNER
          ------------------------------------------------------------- */}
      <section className="py-20 bg-[#25292B] text-center border-t border-white/10">
        <div className="max-w-4xl mx-auto px-6 space-y-6">
          <span className="text-xs font-bold tracking-[0.25em] text-[#B18A56] uppercase block">
            Custom Projects
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold uppercase text-white">
            Have a Specific Architectural Vision in Mind?
          </h2>
          <p className="text-sm text-[#A5A5A5] max-w-xl mx-auto">
            From plot survey and 3D architectural rendering to complete civil execution, we build your property with precision.
          </p>
          <button
            onClick={onOpenConsultation}
            className="px-8 py-4 bg-[#B18A56] hover:bg-[#9A7443] text-[#171A1C] font-bold text-xs tracking-[0.14em] uppercase transition-colors inline-flex items-center gap-2"
          >
            <span>Start Your Project Consultation</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </section>

    </div>
  );
}
