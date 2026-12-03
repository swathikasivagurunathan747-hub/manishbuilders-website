import { useState, useId } from 'react';
import { X, CheckCircle, ArrowRight, Phone, MessageSquare, AlertCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultCategory?: 'residential' | 'commercial';
}

export default function ConsultationModal({ isOpen, onClose, defaultCategory = 'residential' }: ConsultationModalProps) {
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [emailAddress, setEmailAddress] = useState('');
  const [constructionType, setConstructionType] = useState(defaultCategory);
  const [projectLocation, setProjectLocation] = useState('');
  const [projectRequirements, setProjectRequirements] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const fullNameId = useId();
  const phoneNumberId = useId();
  const emailAddressId = useId();
  const constructionTypeId = useId();
  const projectLocationId = useId();
  const projectRequirementsId = useId();

  if (!isOpen) return null;

  const validate = () => {
    const errs: Record<string, string> = {};

    if (!fullName.trim()) {
      errs.fullName = 'Please enter your full name.';
    } else if (fullName.trim().length < 2) {
      errs.fullName = 'Full name must be at least 2 characters.';
    }

    const cleanPhone = phoneNumber.replace(/[\s-]/g, '');
    if (!phoneNumber.trim()) {
      errs.phoneNumber = 'Phone number is required for consultation.';
    } else if (!/^[0-9+]{10,14}$/.test(cleanPhone)) {
      errs.phoneNumber = 'Please enter a valid 10-digit mobile number.';
    }

    if (emailAddress.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress)) {
      errs.emailAddress = 'Please enter a valid email format or leave blank.';
    }

    if (!projectLocation.trim()) {
      errs.projectLocation = 'Please provide the project plot location (e.g. Srivilliputtur).';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Realistic API submission simulation
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 800);
  };

  const handleResetAndClose = () => {
    setIsSubmitted(false);
    setFullName('');
    setPhoneNumber('');
    setEmailAddress('');
    setProjectLocation('');
    setProjectRequirements('');
    setErrors({});
    onClose();
  };

  const getWhatsAppHandoffUrl = () => {
    const text = encodeURIComponent(
      `Hello Er. Kasi & Manish Builders Team,\n\nI just submitted an enquiry for a *${constructionType.toUpperCase()}* project.\nName: ${fullName}\nPhone: ${phoneNumber}\nLocation: ${projectLocation}\nRequirements: ${projectRequirements || 'Consultation requested.'}`
    );
    return `https://wa.me/${COMPANY_INFO.phoneClean}?text=${text}`;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto"
    >
      <div className="relative w-full max-w-xl bg-[#171A1C] border border-white/10 shadow-2xl p-6 sm:p-8 my-8 text-white font-['D-DIN']">
        
        {/* CLOSE BUTTON */}
        <button
          onClick={handleResetAndClose}
          className="absolute top-5 right-5 p-2 text-[#A5A5A5] hover:text-white transition-colors border border-white/10 bg-[#25292B]"
          aria-label="Close consultation modal"
        >
          <X size={20} />
        </button>

        {!isSubmitted ? (
          <div>
            <div className="space-y-2 pr-8 mb-6">
              <span className="text-xs font-bold tracking-[0.25em] text-[#B18A56] uppercase">
                Direct Engineering Consultation
              </span>
              <h2 id="consultation-modal-title" className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white">
                Request a Consultation
              </h2>
              <p className="text-sm text-[#A5A5A5]">
                Share your requirements to schedule a direct site assessment with Er. Kasi in Srivilliputtur or nearby regions.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              
              {/* FULL NAME */}
              <div>
                <label htmlFor={fullNameId} className="block text-xs font-bold uppercase tracking-wider text-white mb-1.5">
                  Full Name <span className="text-[#B18A56]">*</span>
                </label>
                <input
                  id={fullNameId}
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Sivagurunathan / Rajesh Kumar"
                  className={`w-full px-4 py-3 bg-[#25292B] border text-white text-sm focus:outline-none focus:border-[#B18A56] transition-colors ${
                    errors.fullName ? 'border-red-500' : 'border-white/10'
                  }`}
                />
                {errors.fullName && (
                  <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                    <AlertCircle size={12} /> {errors.fullName}
                  </p>
                )}
              </div>

              {/* PHONE NUMBER & EMAIL */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor={phoneNumberId} className="block text-xs font-bold uppercase tracking-wider text-white mb-1.5">
                    Phone Number <span className="text-[#B18A56]">*</span>
                  </label>
                  <input
                    id={phoneNumberId}
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="+91 98765 43210"
                    className={`w-full px-4 py-3 bg-[#25292B] border text-white text-sm focus:outline-none focus:border-[#B18A56] transition-colors ${
                      errors.phoneNumber ? 'border-red-500' : 'border-white/10'
                    }`}
                  />
                  {errors.phoneNumber && (
                    <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle size={12} /> {errors.phoneNumber}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor={emailAddressId} className="block text-xs font-bold uppercase tracking-wider text-white mb-1.5">
                    Email Address <span className="text-xs text-[#A5A5A5] normal-case">(Optional)</span>
                  </label>
                  <input
                    id={emailAddressId}
                    type="email"
                    value={emailAddress}
                    onChange={(e) => setEmailAddress(e.target.value)}
                    placeholder="name@example.com"
                    className={`w-full px-4 py-3 bg-[#25292B] border text-white text-sm focus:outline-none focus:border-[#B18A56] transition-colors ${
                      errors.emailAddress ? 'border-red-500' : 'border-white/10'
                    }`}
                  />
                  {errors.emailAddress && (
                    <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle size={12} /> {errors.emailAddress}
                    </p>
                  )}
                </div>
              </div>

              {/* CONSTRUCTION TYPE & PLOT LOCATION */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor={constructionTypeId} className="block text-xs font-bold uppercase tracking-wider text-white mb-1.5">
                    Construction Category <span className="text-[#B18A56]">*</span>
                  </label>
                  <select
                    id={constructionTypeId}
                    value={constructionType}
                    onChange={(e) => setConstructionType(e.target.value as 'residential' | 'commercial')}
                    className="w-full px-4 py-3 bg-[#25292B] border border-white/10 text-white text-sm focus:outline-none focus:border-[#B18A56] transition-colors"
                  >
                    <option value="residential">Residential Construction</option>
                    <option value="commercial">Commercial Construction</option>
                  </select>
                </div>

                <div>
                  <label htmlFor={projectLocationId} className="block text-xs font-bold uppercase tracking-wider text-white mb-1.5">
                    Project Plot Location <span className="text-[#B18A56]">*</span>
                  </label>
                  <input
                    id={projectLocationId}
                    type="text"
                    value={projectLocation}
                    onChange={(e) => setProjectLocation(e.target.value)}
                    placeholder="e.g. Srivilliputtur, Rajapalayam"
                    className={`w-full px-4 py-3 bg-[#25292B] border text-white text-sm focus:outline-none focus:border-[#B18A56] transition-colors ${
                      errors.projectLocation ? 'border-red-500' : 'border-white/10'
                    }`}
                  />
                  {errors.projectLocation && (
                    <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle size={12} /> {errors.projectLocation}
                    </p>
                  )}
                </div>
              </div>

              {/* PROJECT REQUIREMENTS */}
              <div>
                <label htmlFor={projectRequirementsId} className="block text-xs font-bold uppercase tracking-wider text-white mb-1.5">
                  Project Brief &amp; Dimensions <span className="text-xs text-[#A5A5A5] normal-case">(Optional)</span>
                </label>
                <textarea
                  id={projectRequirementsId}
                  rows={3}
                  value={projectRequirements}
                  onChange={(e) => setProjectRequirements(e.target.value)}
                  placeholder="Describe your plot size, floors planned, or key construction requirements..."
                  className="w-full px-4 py-3 bg-[#25292B] border border-white/10 text-white text-sm focus:outline-none focus:border-[#B18A56] transition-colors resize-none"
                />
              </div>

              {/* SUBMIT BUTTON */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-[#B18A56] hover:bg-[#9A7443] disabled:opacity-50 text-[#171A1C] font-bold text-sm tracking-[0.1em] uppercase transition-all duration-200 flex items-center justify-center gap-2 active:scale-98"
                >
                  {isSubmitting ? (
                    <span>Registering Consultation...</span>
                  ) : (
                    <>
                      <span>Submit Consultation Request</span>
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 pt-2 text-[11px] text-[#A5A5A5]">
                <Phone size={12} className="text-[#B18A56]" />
                <span>Or connect immediately via phone: {COMPANY_INFO.phone}</span>
              </div>
            </form>
          </div>
        ) : (
          <div className="py-8 text-center space-y-5 animate-fade-in-up">
            <div className="w-16 h-16 bg-[#B18A56]/20 border border-[#B18A56] mx-auto flex items-center justify-center text-[#B18A56]">
              <CheckCircle size={32} />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold tracking-[0.25em] text-[#B18A56] uppercase">
                Request Confirmed
              </span>
              <h3 className="text-2xl font-bold uppercase text-white">
                Thank You, {fullName}!
              </h3>
              <p className="text-sm text-[#A5A5A5] max-w-md mx-auto leading-relaxed">
                Your consultation request for <strong className="text-white">{projectLocation}</strong> has been logged. Er. Kasi and our technical estimating team will contact you at <strong className="text-white">{phoneNumber}</strong>.
              </p>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={getWhatsAppHandoffUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2"
              >
                <MessageSquare size={16} />
                <span>Forward to Er. Kasi on WhatsApp</span>
              </a>

              <button
                onClick={handleResetAndClose}
                className="px-6 py-3 border border-white/20 hover:border-white text-white font-bold text-xs tracking-wider uppercase"
              >
                Close Window
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
