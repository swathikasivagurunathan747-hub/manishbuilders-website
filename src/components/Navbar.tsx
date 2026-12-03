import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  onOpenConsultation: () => void;
}

export default function Navbar({ currentPage, onNavigate, onOpenConsultation }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Services' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact Us' },
  ];

  const handleNavClick = (pageId: string) => {
    onNavigate(pageId);
    setIsOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b ${isScrolled
        ? 'bg-[#0E1A24]/95 backdrop-blur-md py-2.5 border-white/20 shadow-2xl'
        : 'bg-transparent py-3.5 border-white/15'
        }`}
    >
      <div className="w-full px-6 sm:px-10 lg:px-14 flex items-center justify-end">

        {/* RIGHT-ALIGNED DESKTOP NAVIGATION & CTA (PRESERVING FULL NAVBAR SIZE & SPACING) */}
        <nav className="hidden lg:flex items-center gap-10 xl:gap-12" aria-label="Main Navigation">
          <ul className="flex items-center gap-9 xl:gap-12">
            {navLinks.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className={`font-['Manrope'] text-[15px] tracking-[0.02em] font-normal transition-colors duration-200 relative py-1.5 cursor-pointer focus:outline-none ${isActive
                      ? 'text-white after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#C49A59]'
                      : 'text-white/90 hover:text-[#C49A59]'
                      }`}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* GET A QUOTE CTA BUTTON */}
          <button
            onClick={onOpenConsultation}
            className="flex items-center gap-2 px-5 py-2.5 bg-[#C49A59] hover:bg-[#b08746] text-[#0E1A24] font-['Manrope'] font-medium text-[13px] tracking-wide rounded-sm transition-all duration-200 shadow-md hover:shadow-lg active:scale-95 cursor-pointer whitespace-nowrap"
          >
            <span>Get a Quote</span>
            <ArrowUpRight size={15} strokeWidth={2} />
          </button>
        </nav>

        {/* MOBILE MENU TOGGLE */}
        <div className="flex items-center justify-end w-full lg:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-white hover:text-[#C49A59] transition-colors border border-white/20 bg-white/5"
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

      </div>

      {/* MOBILE OVERLAY DRAWER */}
      <div
        className={`fixed inset-0 top-[61px] bg-[#0E1A24]/98 backdrop-blur-xl z-40 transition-all duration-300 lg:hidden flex flex-col justify-between p-6 border-t border-white/10 ${isOpen ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none -translate-y-4'
          }`}
      >
        <div className="space-y-6 pt-4">
          <p className="text-[11px] tracking-[0.25em] text-[#C49A59] font-bold uppercase">
            Manish Builders Navigation
          </p>
          <ul className="space-y-3 font-['Manrope']">
            {navLinks.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left py-3 px-4 text-lg font-medium tracking-wide flex items-center justify-between border-l-2 transition-colors ${currentPage === item.id
                    ? 'border-[#C49A59] bg-white/5 text-[#C49A59]'
                    : 'border-transparent text-white/90 hover:text-white'
                    }`}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={16} className={currentPage === item.id ? 'text-[#C49A59]' : 'text-white/30'} />
                </button>
              </li>
            ))}
          </ul>

          <div className="pt-4">
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenConsultation();
              }}
              className="w-full py-4 bg-[#C49A59] text-[#0E1A24] font-['Manrope'] font-bold text-xs tracking-widest uppercase flex items-center justify-center gap-2"
            >
              <span>Get a Quote</span>
              <ArrowUpRight size={15} />
            </button>
          </div>
        </div>

        <div className="pt-6 border-t border-white/10 text-xs text-white/60 space-y-1">
          <p className="font-bold text-white">{COMPANY_INFO.location}</p>
          <p>Founder: {COMPANY_INFO.founder} ({COMPANY_INFO.knownAs})</p>
          <p>Phone: {COMPANY_INFO.phone}</p>
        </div>
      </div>
    </header>
  );
}
