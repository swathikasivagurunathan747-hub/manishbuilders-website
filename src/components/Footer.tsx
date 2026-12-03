import { ArrowUp, Phone, Mail, MapPin, MessageSquare, ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO, RESIDENTIAL_SERVICES, COMMERCIAL_SERVICES } from '../data/companyData';

interface FooterProps {
  onNavigate: (page: string) => void;
  onOpenConsultation: () => void;
}

export default function Footer({ onNavigate, onOpenConsultation }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Services' },
    { id: 'projects', label: 'Projects' },
    { id: 'process', label: 'Our Process' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <footer className="bg-[#121415] border-t border-white/10 pt-12 pb-12 relative text-white font-['D-DIN']">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* TOP CALLOUT BAR */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-16 border-b border-white/10 items-center">
          <div className="lg:col-span-8 space-y-2">
            <span className="text-xs font-bold tracking-[0.25em] text-[#B18A56] uppercase">
              Start Your Journey
            </span>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white uppercase">
              Planning your dream residence or commercial landmark?
            </h3>
            <p className="text-[#A5A5A5] text-base max-w-2xl">
              Consult directly with Er. Kasi and our seasoned civil engineering team in Srivilliputtur.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-wrap gap-4 lg:justify-end">
            <button
              onClick={onOpenConsultation}
              className="px-6 py-3.5 bg-[#B18A56] hover:bg-[#9A7443] text-[#171A1C] font-bold text-xs tracking-[0.1em] uppercase transition-all duration-200 flex items-center gap-2 active:scale-95"
            >
              <span>Consultation Enquiry</span>
              <ArrowUpRight size={16} />
            </button>
            <a
              href={COMPANY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 border border-[#B18A56]/40 hover:border-[#B18A56] text-[#B18A56] hover:bg-[#B18A56]/10 font-bold text-xs tracking-[0.1em] uppercase transition-all duration-200 flex items-center gap-2"
            >
              <MessageSquare size={16} />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        {/* MAIN FOUR-COLUMN FOOTER BODY */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 py-16 border-b border-white/10">
          
          {/* BRAND COLUMN */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex flex-col text-left">
              <div className="flex items-center gap-2">
                <span className="font-bold text-2xl tracking-[0.14em] text-white leading-none">
                  MANISH
                </span>
                <span className="inline-block w-1.5 h-1.5 bg-[#B18A56] rounded-full mb-1" />
              </div>
              <span className="font-bold text-[10px] tracking-[0.32em] text-[#B18A56] leading-none mt-1.5 uppercase">
                BUILDERS
              </span>
            </div>

            <p className="text-[#A5A5A5] text-sm leading-relaxed pr-4">
              {COMPANY_INFO.supportingText} Premier luxury residential and commercial civil engineering execution based in Srivilliputtur, Tamil Nadu.
            </p>

            <div className="pt-2 space-y-1.5 text-xs text-[#A5A5A5]">
              <p><strong className="text-white font-bold">Founder:</strong> Sivagurunathan S (Er. Kasi)</p>
              <p><strong className="text-white font-bold">Heritage:</strong> 30+ Years of Engineering Leadership</p>
              <p><strong className="text-white font-bold">Track Record:</strong> 50+ Completed Landmark Projects</p>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold tracking-[0.2em] text-[#B18A56] uppercase">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => {
                      onNavigate(link.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-[#A5A5A5] hover:text-white transition-colors duration-200 flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 bg-[#B18A56] opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* SERVICES DIRECTORY */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold tracking-[0.2em] text-[#B18A56] uppercase">
              Core Expertise
            </h4>
            <div className="space-y-4">
              <div>
                <p className="text-xs font-bold text-white uppercase tracking-wider mb-2">Residential</p>
                <ul className="space-y-1.5 text-xs text-[#A5A5A5]">
                  {RESIDENTIAL_SERVICES.map((s) => (
                    <li key={s.id}>
                      <button
                        onClick={() => {
                          onNavigate('services');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="hover:text-[#B18A56] text-left transition-colors"
                      >
                        {s.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-xs font-bold text-white uppercase tracking-wider mb-2">Commercial</p>
                <ul className="space-y-1.5 text-xs text-[#A5A5A5]">
                  {COMMERCIAL_SERVICES.map((s) => (
                    <li key={s.id}>
                      <button
                        onClick={() => {
                          onNavigate('services');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="hover:text-[#B18A56] text-left transition-colors"
                      >
                        {s.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* CONTACT & LOCATION */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold tracking-[0.2em] text-[#B18A56] uppercase">
              Direct Contact
            </h4>
            <ul className="space-y-3.5 text-xs text-[#A5A5A5]">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-[#B18A56] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-bold">Office Location</p>
                  <p>{COMPANY_INFO.location}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-[#B18A56] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-bold">Call / WhatsApp</p>
                  <a href={`tel:${COMPANY_INFO.phoneClean}`} className="hover:text-[#B18A56]">
                    {COMPANY_INFO.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} className="text-[#B18A56] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-bold">Official Email</p>
                  <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-[#B18A56] break-all">
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </li>
            </ul>

            <div className="pt-2">
              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold text-[#B18A56] hover:text-white uppercase tracking-wider"
              >
                <MessageSquare size={14} />
                <span>Chat on WhatsApp</span>
                <ArrowUpRight size={12} />
              </a>
            </div>
          </div>
        </div>

        {/* BOTTOM COPYRIGHT & BACK TO TOP */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A5A5A5]">
          <p>
            © {new Date().getFullYear()} <strong className="text-white">Manish Builders</strong>. All Rights Reserved. Built with engineering precision in Srivilliputtur, Tamil Nadu.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#B18A56] hover:text-white transition-colors"
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <div className="p-1.5 border border-[#B18A56]/40 hover:border-[#B18A56] transition-colors">
              <ArrowUp size={14} />
            </div>
          </button>
        </div>

      </div>
    </footer>
  );
}
