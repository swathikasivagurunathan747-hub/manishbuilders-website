export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'residential' | 'commercial';
  status: 'completed' | 'ongoing';
  location: string;
  year?: string;
  builtUpArea?: string;
  scope: string[];
  description: string;
  image: string;
  highlights: string[];
}

export interface ProcessStep {
  step: string;
  title: string;
  shortDesc: string;
  deliverables: string[];
  timeframe: string;
}

export interface ServiceDetail {
  id: string;
  title: string;
  category: 'residential' | 'commercial';
  tagline: string;
  description: string;
  features: string[];
  deliverables: string[];
}

export const COMPANY_INFO = {
  name: 'Manish Builders',
  founder: 'Sivagurunathan S',
  knownAs: 'Er. Kasi',
  experienceYears: '30+',
  completedProjects: '50+',
  location: 'Srivilliputtur, Tamil Nadu, India',
  phone: '+91 92455 6644',
  phoneClean: '91924556644',
  email: 'svprmanishbuilders@gmail.com',
  workingHours: 'Mon - Sat: 9:00 AM - 7:00 PM',
  slogan: 'Building Dreams. Creating Landmarks.',
  supportingText: 'Thoughtfully planned. Professionally executed. Built to last.',
  brandPhilosophy: 'Building with Precision. Delivering with Trust.',
  whatsappUrl: 'https://wa.me/91924556644?text=Hello%20Manish%20Builders%2C%20I%20would%20like%20to%20enquire%20about%20your%20construction%20services.',
};

export const VERIFIED_STATS = [
  { value: '30+', label: 'Years of Engineering Heritage', desc: 'Continuous construction leadership since 1994' },
  { value: '50+', label: 'Completed Landmark Projects', desc: 'Residential & commercial spaces across Tamil Nadu' },
  { value: '100%', label: 'Structural Compliance', desc: 'Zero compromise on IS building codes & safety' },
  { value: '2', label: 'Dedicated Sectors', desc: 'Bespoke Residential & High-Performance Commercial' },
];

export const RESIDENTIAL_SERVICES: ServiceDetail[] = [
  {
    id: 'res-individual',
    title: 'Individual House Construction',
    category: 'residential',
    tagline: 'Tailored living spaces built around family values & long-term stability',
    description: 'From soil testing and structural foundation to brickwork and fine finish, we engineer individual homes engineered to endure Tamil Nadu climatic conditions with natural ventilation and thermal comfort.',
    features: [
      'Comprehensive architectural layout & Vasthu alignment',
      'Engineered reinforced concrete structural foundations',
      'High-grade TMT steel & certified OPC/PPC cement sourcing',
      'Termite-proofing and multi-stage waterproofing systems'
    ],
    deliverables: ['Custom floor plans', 'Structural engineering drawings', 'Turnkey civil execution', 'Timely key handover']
  },
  {
    id: 'res-luxury-villas',
    title: 'Custom Dream Home & Villa Construction',
    category: 'residential',
    tagline: 'Uncompromising luxury, contemporary aesthetics, and master craftsmanship',
    description: 'We translate your dream home vision into reality with architectural elegance, premium materials, high-ceiling living halls, private terrace gardens, and smart space planning.',
    features: [
      'Bespoke modern & contemporary facade design',
      'Large-span column-free living areas',
      'Premium Italian marble / granites and imported sanitary fittings',
      'Acoustic insulation and energy-efficient lighting layouts'
    ],
    deliverables: ['3D architectural rendering', 'Detailed BOQ & transparent cost sheet', 'Milestone-based progress reporting', 'Premium finish warranty']
  },
  {
    id: 'res-expansion',
    title: 'Residential Building Execution & Expansion',
    category: 'residential',
    tagline: 'Structural vertical expansion, floor additions, and complete revamping',
    description: 'Expert structural load analysis and seamless vertical or horizontal extensions of existing residences without compromising the structural integrity of the base foundation.',
    features: [
      'Existing column & footing load-bearing audits',
      'Seamless structural tying with micro-concrete techniques',
      'Minimal disturbance to adjacent living zones',
      'Updated electrical, plumbing, and aesthetic modernization'
    ],
    deliverables: ['Structural safety certificate', 'Phased construction schedule', 'Seamless architectural blending']
  }
];

export const COMMERCIAL_SERVICES: ServiceDetail[] = [
  {
    id: 'comm-complex',
    title: 'Commercial Building Construction',
    category: 'commercial',
    tagline: 'High-footfall commercial complexes built for enterprise efficiency',
    description: 'Engineered commercial buildings designed for retail hubs, shopping plazas, and multi-tenant facilities requiring heavy floor load capacity, generous parking basements, and swift pedestrian movement.',
    features: [
      'Heavy-load RCC framed structure engineering',
      'Integrated fire safety and emergency egress compliance',
      'Basement water-retention systems and vehicle ramps',
      'High-durability exterior cladding and structural glazing'
    ],
    deliverables: ['Local body compliance drawings', 'Industrial-grade MEP execution', 'Occupancy-ready infrastructure']
  },
  {
    id: 'comm-offices',
    title: 'Office Buildings & Corporate Spaces',
    category: 'commercial',
    tagline: 'Productivity-driven environments with modern corporate identity',
    description: 'Contemporary corporate office spaces built with flexible floor plates, robust electrical conduits for IT networks, centralized air conditioning duct provisions, and executive aesthetic finishes.',
    features: [
      'Open-plan flexible structural grid layouts',
      'Advanced acoustic ceilings and thermal insulation',
      'Dedicated server room and UPS power infrastructure provisions',
      'Professional entrance lobby and visitor reception architecture'
    ],
    deliverables: ['Space utilization blueprints', 'Power & data trunking coordination', 'Corporate facade installation']
  },
  {
    id: 'comm-retail-business',
    title: 'Retail & Business Building Execution',
    category: 'commercial',
    tagline: 'Customer-attracting frontage, showroom clarity, and durable build',
    description: 'Specialized commercial retail execution with expansive glass display facades, high clear ceiling heights, and durable heavy-traffic flooring designed to elevate brand prestige.',
    features: [
      'Maximum road-facing visibility design',
      'Structural steel / composite framing for fast execution',
      'Heavy-duty floor loading for warehousing/storage upper tiers',
      'Architectural exterior illumination coordination'
    ],
    deliverables: ['Turnkey civil & facade handover', 'Utility load testing', 'Comprehensive as-built drawings']
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Initial Consultation',
    shortDesc: 'Understanding your aspirations, plot specifics, budget framework, and architectural vision.',
    deliverables: ['Direct discussion with Er. Kasi', 'Plot boundary & site feasibility review', 'Preliminary budget guidance'],
    timeframe: 'Day 1 - 3'
  },
  {
    step: '02',
    title: 'Requirement Understanding & Site Survey',
    shortDesc: 'Comprehensive soil condition assessment, sunlight/wind orientation, and family or business needs.',
    deliverables: ['Topographic survey & soil testing', 'Vasthu & zoning analysis', 'Detailed functional space brief'],
    timeframe: 'Day 4 - 7'
  },
  {
    step: '03',
    title: 'Planning & Architectural Design',
    shortDesc: 'Transforming requirements into meticulous floor plans, structural layouts, and 3D elevations.',
    deliverables: ['Architectural 2D floor layouts', '3D exterior facade perspectives', 'Structural framing drawings'],
    timeframe: 'Week 2 - 3'
  },
  {
    step: '04',
    title: 'Estimation & Transparent Budgeting',
    shortDesc: 'Itemized Bill of Quantities (BOQ) with clear material grades, stage timelines, and no hidden costs.',
    deliverables: ['Detailed material specification sheet', 'Stage-wise cash-flow schedule', 'Fixed commercial quotation'],
    timeframe: 'Week 3 - 4'
  },
  {
    step: '05',
    title: 'Agreement & Preparation',
    shortDesc: 'Clear legal contract execution, statutory approvals, site fencing, and initial resource mobilization.',
    deliverables: ['Formal construction agreement', 'Municipal approval facilitation', 'Material & machinery mobilization'],
    timeframe: 'Week 4 - 5'
  },
  {
    step: '06',
    title: 'Construction Execution',
    shortDesc: 'On-site execution managed under daily engineer supervision with strict quality benchmark checks.',
    deliverables: ['Foundation, RCC frame, brickwork, MEP', 'Weekly photo & milestone updates', 'Certified grade testing (cube tests)'],
    timeframe: 'Active Execution'
  },
  {
    step: '07',
    title: 'Quality Inspection & Finishing',
    shortDesc: 'Rigorous multi-point quality audit covering waterproofing, electrical load tests, and fine finishes.',
    deliverables: ['120-point quality audit checklist', 'Pressure testing of plumbing lines', 'Snag-list rectification'],
    timeframe: 'Final Month'
  },
  {
    step: '08',
    title: 'Project Handover & Documentation',
    shortDesc: 'Pristine deep cleaning, ceremonial key handover, and complete delivery of as-built drawings.',
    deliverables: ['Ceremonial key handover', 'As-built electrical & plumbing maps', 'Post-handover warranty guidance'],
    timeframe: 'Handover Day'
  }
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'proj-srivilliputtur-villa',
    title: 'The Srivilliputtur Heritage Residence',
    subtitle: 'Bespoke 4,200 sq.ft. Luxury Contemporary Residence',
    category: 'residential',
    status: 'completed',
    location: 'Srivilliputtur, Tamil Nadu',
    year: '2024',
    builtUpArea: '4,200 sq.ft.',
    scope: ['Full Turnkey Construction', 'Structural Engineering', 'Natural Stone Cladding', 'Custom Teakwood Joinery'],
    description: 'An architectural contemporary residence combining climate-responsive design with classical elegance. Featuring a double-height living hall, private courtyard for passive cooling, and engineered earthquake-resistant RCC foundation.',
    image: '/assets/hero.jpg',
    highlights: ['Double-height central living', 'Passive thermal insulation', 'Zero structural snags at handover']
  },
  {
    id: 'proj-commercial-plaza',
    title: 'Manish Commercial Arcade',
    subtitle: 'G+3 Multi-Tenant Retail & Commercial Complex',
    category: 'commercial',
    status: 'completed',
    location: 'Srivilliputtur High Road, Tamil Nadu',
    year: '2023',
    builtUpArea: '12,500 sq.ft.',
    scope: ['Commercial RCC Frame', 'Full Glass Facade', 'Basement Parking', 'Fire Safety Infrastructure'],
    description: 'A landmark commercial complex designed for high-density retail on ground floors and modern professional office suites above. Engineered with high-strength concrete for wide column spans and maximum floor utilization.',
    image: '/assets/hero.jpg',
    highlights: ['Wide 8m column-free spans', 'Dedicated 20-car basement parking', 'Energy-efficient low-e facade']
  },
  {
    id: 'proj-custom-home-rajapalayam',
    title: 'The Courtyard Villa',
    subtitle: 'Traditional-Modern Fusion Custom Villa',
    category: 'residential',
    status: 'completed',
    location: 'Rajapalayam Region, Tamil Nadu',
    year: '2024',
    builtUpArea: '3,800 sq.ft.',
    scope: ['Architectural Execution', 'Civil Works', 'Rooftop Solar Integration', 'Rainwater Harvesting'],
    description: 'A custom home crafted for a joint family, integrating a central courtyard that brings natural southern daylight into all bedrooms. Handcrafted granite detailing and durable coastal-tested exterior plastering.',
    image: '/assets/hero.jpg',
    highlights: ['100% Vasthu aligned', 'Rainwater aquifer recharge system', 'Bespoke skylight courtyard']
  },
  {
    id: 'proj-commercial-hub-ongoing',
    title: 'Apex Business Center',
    subtitle: 'State-of-the-Art Commercial Business Facility',
    category: 'commercial',
    status: 'ongoing',
    location: 'Srivilliputtur Junction, Tamil Nadu',
    year: '2026',
    builtUpArea: '16,000 sq.ft.',
    scope: ['Foundation & Frame Execution', 'Industrial Concrete Flooring', 'High-Speed Lift Cores'],
    description: 'Currently under active execution under Er. Kasi’s direct supervision. Deep pile foundation successfully completed; super-structure currently progressing ahead of schedule.',
    image: '/assets/hero.jpg',
    highlights: ['Heavy commercial floor loading (5.0 kN/m²)', 'Scheduled on-time handover', 'Multi-tier safety protocol']
  }
];

export const TESTIMONIALS = [
  {
    quote: 'Er. Kasi sir brought 30 years of deep civil engineering insight to our home construction. Every column, every brick alignment was inspected personally. Our home was handed over right on schedule with zero compromises.',
    author: 'R. Ramakrishnan',
    role: 'Homeowner, 4,200 sq.ft. Residence',
    location: 'Srivilliputtur'
  },
  {
    quote: 'When planning our commercial showroom, transparency in billing and structural strength were our two biggest priorities. Manish Builders delivered an exceptional commercial building with flawless finishes and total cost honesty.',
    author: 'K. Sundaramurthy',
    role: 'Managing Director, Commercial Plaza',
    location: 'Virudhunagar District'
  },
  {
    quote: 'In an industry where delays and cost overruns are common, Manish Builders stands in a class of their own. Trust, punctuality, and true engineering discipline define everything they do.',
    author: 'Dr. M. Senthil Nathan',
    role: 'Custom Villa Client',
    location: 'Rajapalayam / Srivilliputtur'
  }
];
