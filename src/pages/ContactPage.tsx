import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, MessageSquare, ArrowRight, CheckCircle, AlertCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

export default function ContactPage() {
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [emailAddress, setEmailAddress] = useState('');
  const [constructionType, setConstructionType] = useState<'residential' | 'commercial'>('residential');
  const [projectLocation, setProjectLocation] = useState('');
  const [projectRequirements, setProjectRequirements] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};

    if (!fullName.trim()) {
      errs.fullName = 'Full Name is required.';
    } else if (fullName.trim().length < 2) {
      errs.fullName = 'Full Name must be at least 2 characters.';
    }

    const cleanPhone = phoneNumber.replace(/[\s-]/g, '');
    if (!phoneNumber.trim()) {
      errs.phoneNumber = 'Phone Number is required so Er. Kasi can reach you.';
    } else if (!/^[0-9+]{10,14}$/.test(cleanPhone)) {
      errs.phoneNumber = 'Please enter a valid 10-digit mobile number.';
    }

    if (emailAddress.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress)) {
      errs.emailAddress = 'Please enter a valid email format or leave blank.';
    }

    if (!projectLocation.trim()) {
      errs.projectLocation = 'Please mention your plot or project location.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 700);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFullName('');
    setPhoneNumber('');
    setEmailAddress('');
    setProjectLocation('');
    setProjectRequirements('');
    setErrors({});
  };

  const getWhatsAppHandoffUrl = () => {
    const text = encodeURIComponent(
      `Hello Er. Kasi & Manish Builders Team,\n\nI just submitted an enquiry on your website.\n*Name:* ${fullName}\n*Phone:* ${phoneNumber}\n*Category:* ${constructionType.toUpperCase()}\n*Location:* ${projectLocation}\n*Brief:* ${projectRequirements || 'Consultation requested.'}`
    );
    return `https://wa.me/${COMPANY_INFO.phoneClean}?text=${text}`;
  };

  const contactCards = [
    {
      icon: MapPin,
      title: 'Headquarters & Office',
      detail1: COMPANY_INFO.name,
      detail2: COMPANY_INFO.location,
      sub: 'Site consultations arranged across Virudhunagar district & South TN',
    },
    {
      icon: Phone,
      title: 'Telephone & WhatsApp',
      detail1: COMPANY_INFO.phone,
      detail2: 'Direct Civil Consultation: Er. Kasi',
      sub: 'Mon - Sat: 9:00 AM - 7:00 PM',
      isPhone: true,
    },
    {
      icon: Mail,
      title: 'Official Email',
      detail1: COMPANY_INFO.email,
      detail2: 'Estimates & Architectural Drawings',
      sub: 'Enquiries reviewed daily by our technical office',
      isEmail: true,
    },
    {
      icon: Clock,
      title: 'Working Hours',
      detail1: COMPANY_INFO.workingHours,
      detail2: 'Sunday: Prior Appointment Only',
      sub: 'Emergency site audits arranged on request',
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
                Contact &amp; Site Consultations
              </span>
            </div>
            <h1 className="text-heading-xl uppercase font-bold text-white tracking-tight">
              Let's Build Your Vision Together
            </h1>
            <p className="text-lg text-[#A5A5A5] leading-relaxed">
              Connect directly with Er. Kasi and our estimating department in Srivilliputtur, Tamil Nadu.
            </p>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          MAIN CONTACT & ENQUIRY GRID
          ------------------------------------------------------------- */}
      <section className="py-24 bg-[#171A1C] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* LEFT COLUMN: CONTACT DETAILS & WHATSAPP */}
            <div className="lg:col-span-5 space-y-8">
              
              <div className="space-y-3">
                <span className="text-xs font-bold tracking-[0.25em] text-[#B18A56] uppercase">
                  Verified Office Info
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold uppercase text-white">
                  Get in Touch
                </h2>
                <p className="text-sm text-[#A5A5A5] leading-relaxed">
                  Whether you are ready to start excavation or are looking for professional structural estimations, our team is ready to assist.
                </p>
              </div>

              {/* WHATSAPP HERO CALLOUT BOX */}
              <div className="p-6 bg-[#25292B] border-2 border-[#25D366]/40 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-[#25D366] text-white rounded-full">
                    <MessageSquare size={20} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold uppercase text-white">
                      Instant WhatsApp Chat
                    </h3>
                    <p className="text-xs text-[#A5A5A5]">Connect with Er. Kasi directly</p>
                  </div>
                </div>

                <p className="text-xs text-[#A5A5A5] leading-relaxed">
                  Send your plot location, photos, or project requirements directly to our verified business WhatsApp for immediate review.
                </p>

                <a
                  href={COMPANY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs tracking-wider uppercase transition-colors flex items-center justify-center gap-2"
                >
                  <MessageSquare size={16} />
                  <span>Open WhatsApp (+91 92455 6644)</span>
                </a>
              </div>

              {/* CONTACT DETAILS CARDS */}
              <div className="space-y-4">
                {contactCards.map((card, idx) => {
                  const Icon = card.icon;
                  return (
                    <div key={idx} className="p-5 bg-[#25292B] border border-white/5 flex gap-4">
                      <div className="p-2.5 bg-[#171A1C] border border-white/10 text-[#B18A56] flex-shrink-0 h-fit">
                        <Icon size={18} />
                      </div>
                      <div className="space-y-1 text-xs">
                        <p className="font-bold text-[#B18A56] uppercase tracking-wider">{card.title}</p>
                        {card.isPhone ? (
                          <a href={`tel:${COMPANY_INFO.phoneClean}`} className="text-white font-bold text-sm block hover:text-[#B18A56]">
                            {card.detail1}
                          </a>
                        ) : card.isEmail ? (
                          <a href={`mailto:${COMPANY_INFO.email}`} className="text-white font-bold text-sm block hover:text-[#B18A56] break-all">
                            {card.detail1}
                          </a>
                        ) : (
                          <p className="text-white font-bold text-sm">{card.detail1}</p>
                        )}
                        <p className="text-[#A5A5A5]">{card.detail2}</p>
                        <p className="text-[#A5A5A5]/70 text-[11px] pt-0.5">{card.sub}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>

            {/* RIGHT COLUMN: FULL ENQUIRY FORM */}
            <div className="lg:col-span-7 bg-[#25292B] border border-white/10 p-8 sm:p-10 shadow-2xl">
              
              {!isSubmitted ? (
                <div className="space-y-6">
                  <div>
                    <span className="text-xs font-bold tracking-[0.25em] text-[#B18A56] uppercase block">
                      Direct Estimation &amp; Site Visit
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-bold uppercase text-white mt-1">
                      Project Enquiry Form
                    </h2>
                    <p className="text-xs sm:text-sm text-[#A5A5A5] mt-1">
                      Fill out your requirements below. All submissions are reviewed directly by Er. Kasi.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    
                    {/* FULL NAME */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">
                        Full Name <span className="text-[#B18A56]">*</span>
                      </label>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Sivagurunathan / Rajesh Kumar"
                        className={`w-full px-4 py-3.5 bg-[#171A1C] border text-white text-sm focus:outline-none focus:border-[#B18A56] transition-colors ${
                          errors.fullName ? 'border-red-500' : 'border-white/10'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                          <AlertCircle size={12} /> {errors.fullName}
                        </p>
                      )}
                    </div>

                    {/* PHONE & EMAIL */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">
                          Phone Number <span className="text-[#B18A56]">*</span>
                        </label>
                        <input
                          type="tel"
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                          placeholder="+91 98765 43210"
                          className={`w-full px-4 py-3.5 bg-[#171A1C] border text-white text-sm focus:outline-none focus:border-[#B18A56] transition-colors ${
                            errors.phoneNumber ? 'border-red-500' : 'border-white/10'
                          }`}
                        />
                        {errors.phoneNumber && (
                          <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                            <AlertCircle size={12} /> {errors.phoneNumber}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">
                          Email Address <span className="text-xs text-[#A5A5A5] normal-case">(Optional)</span>
                        </label>
                        <input
                          type="email"
                          value={emailAddress}
                          onChange={(e) => setEmailAddress(e.target.value)}
                          placeholder="name@example.com"
                          className={`w-full px-4 py-3.5 bg-[#171A1C] border text-white text-sm focus:outline-none focus:border-[#B18A56] transition-colors ${
                            errors.emailAddress ? 'border-red-500' : 'border-white/10'
                          }`}
                        />
                        {errors.emailAddress && (
                          <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                            <AlertCircle size={12} /> {errors.emailAddress}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* CONSTRUCTION TYPE & PLOT LOCATION */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">
                          Construction Type <span className="text-[#B18A56]">*</span>
                        </label>
                        <select
                          value={constructionType}
                          onChange={(e) => setConstructionType(e.target.value as 'residential' | 'commercial')}
                          className="w-full px-4 py-3.5 bg-[#171A1C] border border-white/10 text-white text-sm focus:outline-none focus:border-[#B18A56] transition-colors"
                        >
                          <option value="residential">Residential Construction</option>
                          <option value="commercial">Commercial Construction</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">
                          Project Plot Location <span className="text-[#B18A56]">*</span>
                        </label>
                        <input
                          type="text"
                          value={projectLocation}
                          onChange={(e) => setProjectLocation(e.target.value)}
                          placeholder="e.g. Srivilliputtur, Rajapalayam, Madurai"
                          className={`w-full px-4 py-3.5 bg-[#171A1C] border text-white text-sm focus:outline-none focus:border-[#B18A56] transition-colors ${
                            errors.projectLocation ? 'border-red-500' : 'border-white/10'
                          }`}
                        />
                        {errors.projectLocation && (
                          <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                            <AlertCircle size={12} /> {errors.projectLocation}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* PROJECT REQUIREMENTS */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">
                        Project Requirements &amp; Dimensions <span className="text-xs text-[#A5A5A5] normal-case">(Optional)</span>
                      </label>
                      <textarea
                        rows={4}
                        value={projectRequirements}
                        onChange={(e) => setProjectRequirements(e.target.value)}
                        placeholder="Please describe your plot size, number of floors, planned timeline, or specific engineering requirements..."
                        className="w-full px-4 py-3.5 bg-[#171A1C] border border-white/10 text-white text-sm focus:outline-none focus:border-[#B18A56] transition-colors resize-none"
                      />
                    </div>

                    {/* SUBMIT BUTTON */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-4 bg-[#B18A56] hover:bg-[#9A7443] disabled:opacity-50 text-[#171A1C] font-bold text-xs tracking-[0.12em] uppercase transition-all duration-200 flex items-center justify-center gap-2 active:scale-98 shadow-xl"
                      >
                        {isSubmitting ? (
                          <span>Verifying &amp; Submitting...</span>
                        ) : (
                          <>
                            <span>Submit Enquiry to Er. Kasi</span>
                            <ArrowRight size={16} />
                          </>
                        )}
                      </button>
                    </div>

                    <p className="text-[11px] text-[#A5A5A5] text-center">
                      🔒 Privacy Conscious: Your phone number and plot details are handled with complete confidentiality and will never be shared.
                    </p>

                  </form>
                </div>
              ) : (
                <div className="py-12 text-center space-y-6 animate-fade-in-up">
                  <div className="w-16 h-16 bg-[#B18A56]/20 border border-[#B18A56] mx-auto flex items-center justify-center text-[#B18A56]">
                    <CheckCircle size={32} />
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs font-bold tracking-[0.25em] text-[#B18A56] uppercase">
                      Enquiry Registered
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold uppercase text-white">
                      Thank You, {fullName}!
                    </h3>
                    <p className="text-sm text-[#A5A5A5] max-w-md mx-auto leading-relaxed">
                      Your consultation request for your <strong className="text-white">{constructionType}</strong> project at <strong className="text-white">{projectLocation}</strong> has been received. Our team will contact you at <strong className="text-white">{phoneNumber}</strong>.
                    </p>
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                    <a
                      href={getWhatsAppHandoffUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3.5 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2"
                    >
                      <MessageSquare size={16} />
                      <span>Forward Directly to Er. Kasi on WhatsApp</span>
                    </a>

                    <button
                      onClick={handleReset}
                      className="px-6 py-3.5 border border-white/20 hover:border-white text-white font-bold text-xs tracking-wider uppercase"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              )}

            </div>

          </div>

        </div>
      </section>

      {/* -------------------------------------------------------------
          AUTHENTIC SRIVILLIPUTTUR GOOGLE MAP SECTION
          ------------------------------------------------------------- */}
      <section className="py-20 bg-[#171A1C]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold tracking-[0.25em] text-[#B18A56] uppercase block">
                Regional Location Map
              </span>
              <h2 className="text-2xl font-bold uppercase text-white">
                Srivilliputtur, Tamil Nadu
              </h2>
            </div>
            <p className="text-xs text-[#A5A5A5]">
              Convenient access for clients across Virudhunagar, Rajapalayam, Madurai, and Tenkasi.
            </p>
          </div>

          <div className="h-[420px] w-full border border-white/10 overflow-hidden relative shadow-2xl">
            <iframe
              title="Manish Builders Srivilliputtur Location Map"
              src="https://maps.google.com/maps?q=Srivilliputtur%2C%20Tamil%20Nadu&t=&z=14&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0 filter invert-[90%] hue-rotate-[180deg] contrast-[1.2]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

    </div>
  );
}
