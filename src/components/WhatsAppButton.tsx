import { MessageSquare } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

export default function WhatsAppButton() {
  return (
    <aside aria-label="Quick WhatsApp Contact" className="fixed bottom-6 right-6 z-50">
      <a
        href={COMPANY_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Direct WhatsApp Contact with Manish Builders"
        className="group flex items-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white px-4 py-3 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2 focus:ring-offset-[#171A1C]"
      >
        <MessageSquare size={22} className="fill-white group-hover:rotate-6 transition-transform" />
        <span className="font-['D-DIN'] font-bold text-xs tracking-wider uppercase hidden sm:inline-block pr-1">
          WhatsApp Us
        </span>
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
        </span>
      </a>
    </aside>
  );
}
