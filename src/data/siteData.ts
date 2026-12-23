export type PropertyType = 'Home' | 'Office' | 'Shop';

export interface SolarPackage {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  capacityRange: string;
  batterySpec: string;
  propertyType: PropertyType;
  runsSummary: string;
  highlights: string[];
  featured?: boolean;
}

export interface ProcessStep {
  number: string;
  title: string;
  timeframe: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  location: string;
  category: 'Residential' | 'Commercial' | 'Inverter Rooms';
  systemSize: string;
  propertyType: PropertyType;
  image: string;
  alt: string;
  outcome: string;
  specs: {
    inverter: string;
    battery: string;
    panels: string;
    loadsCovered: string;
  };
}

export interface ComparisonRow {
  factor: string;
  generator: string;
  opssySolar: string;
}

export const COMPANY = {
  name: 'Opssy Solar Companies',
  shortName: 'OPSSY SOLAR',
  location: 'Oshodi, Lagos, Nigeria',
  serviceArea: 'Mainland & Island, Lagos',
  phoneDisplay: '0813 949 6263',
  phoneRaw: '08139496263',
  phoneHref: 'tel:+2348139496263',
  email: 'opssyenergies@gmail.com',
  emailHref: 'mailto:opssyenergies@gmail.com',
  whatsappBase: 'https://wa.me/2348139496263',
  whatsappHref:
    'https://wa.me/2348139496263?text=Hello%20Opssy%20Solar%2C%20I%20would%20like%20a%20quote%20for%20a%20solar%20installation%20in%20Lagos.',
  hours: 'Mon – Sat, 8:00 AM – 6:00 PM',
};

export const HERO_MEDIA = {
  house: '/src/assets/images/hero_lagos_solar_home_1797982085782.jpg',
  houseAlt: 'Modern two-story Lagos residence with rooftop monocrystalline solar panels at dusk',
  panelDetail: '/src/assets/images/hero_solar_array_detail_1797982087314.jpg',
  panelDetailAlt: 'Close-up of blue monocrystalline solar panels mounted on anodized aluminum rails',
};

export const NAV_LINKS = [
  { label: 'Systems', href: '#systems' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const SOLAR_PACKAGES: SolarPackage[] = [
  {
    id: 'residential-backup',
    index: '01',
    title: 'Residential Home Backup',
    subtitle: 'Quiet day-and-night power for flats and family duplexes',
    capacityRange: '3.5 kVA – 10 kVA',
    batterySpec: '5 kWh – 15 kWh LiFePO4 Lithium',
    propertyType: 'Home',
    runsSummary:
      'Designed around real Lagos households so lighting, fans, TVs, Wi-Fi, fridge, freezer, pumping machine, and inverter ACs keep running when NEPA drops.',
    highlights: [
      'Pure sine-wave hybrid inverters with fast auto-changeover',
      'Lithium iron phosphate batteries rated for 8–10+ years of daily cycles',
      'Zero generator noise, exhaust fumes, or late-night fuel trips',
      'Sized after checking your actual peak and overnight appliance loads',
    ],
    featured: true,
  },
  {
    id: 'small-business-office',
    index: '02',
    title: 'Small Business & Office Power',
    subtitle: 'Keep staff productive without diesel downtime',
    capacityRange: '5 kVA – 20 kVA',
    batterySpec: '10 kWh – 30 kWh Rack Lithium',
    propertyType: 'Office',
    runsSummary:
      'Built for offices, clinics, pharmacies, salons, and retail shops that cannot lose POS terminals, lighting, computers, printers, or refrigeration during working hours.',
    highlights: [
      'Parallel inverter options that scale as your business grows',
      'Clean daytime solar generation directly lowers monthly PHCN and fuel spend',
      'Surge protection and dedicated DC/AC isolators for sensitive electronics',
      'Tidy conduit installation that fits cleanly inside small utility rooms',
    ],
  },
  {
    id: 'commercial-industrial',
    index: '03',
    title: 'Commercial & Industrial Arrays',
    subtitle: 'High-yield rooftop plants for warehouses and large facilities',
    capacityRange: '25 kVA – 100 kVA+',
    batterySpec: 'High-Voltage Modular Storage',
    propertyType: 'Office',
    runsSummary:
      'Three-phase solar installations engineered for workshops, cold rooms, schools, churches, and multi-floor commercial buildings across Lagos Mainland and Island.',
    highlights: [
      'Structural aluminum roof rails for long-span and concrete flat roofs',
      'Three-phase load balancing across machinery, lighting, and HVAC units',
      'Clear fuel-offset payback calculation before installation begins',
      'Scheduled panel cleaning and preventive maintenance plans',
    ],
  },
  {
    id: 'maintenance-upgrades',
    index: '04',
    title: 'System Maintenance & Upgrades',
    subtitle: 'Audit, repair, and battery upgrades for existing setups',
    capacityRange: 'Diagnostics & Retrofit',
    batterySpec: 'Lead-Acid to Lithium Upgrades',
    propertyType: 'Shop',
    runsSummary:
      'Already have panels or an inverter that no longer holds charge overnight? Our Oshodi team troubleshoots faulty wiring, undersized arrays, and worn-out tubular batteries.',
    highlights: [
      'Replace weak tubular batteries with long-life lithium storage packs',
      'Re-cable messy installations with proper PVC trunking and breaker panels',
      'Earthing, lightning arrestor, and roof-seal leak inspections',
      'Same-week site visits across Oshodi, Ikeja, Isolo, Surulere, and Lekki',
    ],
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    factor: 'Daily Running Cost',
    generator: 'Constant petrol or diesel purchases every week, rising with fuel prices.',
    opssySolar: 'Daytime sunlight charges your batteries free after installation.',
  },
  {
    factor: 'Noise & Air Quality',
    generator: 'Loud engine noise and harmful carbon monoxide fumes near living areas.',
    opssySolar: 'Completely silent indoor inverters with zero fumes or vibration.',
  },
  {
    factor: 'Maintenance',
    generator: 'Frequent oil changes, spark plugs, servicing, and mechanic call-outs.',
    opssySolar: 'Occasional panel rinsing and routine electrical check-ups only.',
  },
  {
    factor: 'Power Changeover',
    generator: 'Manual start, outdoor trips in the rain, or expensive ATS repairs.',
    opssySolar: 'Automatic millisecond transfer when grid power fails.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Site & Load Audit',
    timeframe: 'Day 1',
    description:
      'We inspect your property in Lagos, check roof orientation and shading, and list the exact appliances you need running day and night.',
  },
  {
    number: '02',
    title: 'System Design & Quote',
    timeframe: 'Day 2',
    description:
      'You receive a plain written quote breaking down panel count, inverter rating, lithium battery capacity, cables, breakers, and warranty terms.',
  },
  {
    number: '03',
    title: 'Clean Installation',
    timeframe: '2 – 4 Days',
    description:
      'Our technicians mount aluminum roof rails, pull properly sized cables in straight PVC trunking, fit surge protection, and test earthing.',
  },
  {
    number: '04',
    title: 'Handover & Ongoing Support',
    timeframe: 'Long-Term',
    description:
      'We test your live household or office loads together, show you how to check battery levels, and remain reachable from our Oshodi base.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'lekki-duplex',
    title: 'Contemporary 5-Bedroom Duplex',
    location: 'Lekki Phase 1, Lagos',
    category: 'Residential',
    systemSize: '10 kVA Hybrid',
    propertyType: 'Home',
    image: '/src/assets/images/project_residential_duplex_1797982087840.jpg',
    alt: 'Contemporary white residential duplex in Lagos with black-frame monocrystalline rooftop solar array',
    outcome: 'Runs two inverter ACs, double-door freezer, borehole pump, TVs, and compound lighting quietly overnight.',
    specs: {
      inverter: '10 kVA Pure Sine Hybrid Inverter',
      battery: '15 kWh LiFePO4 Lithium Wall Bank',
      panels: '16 × 550W Monocrystalline Panels',
      loadsCovered: '2 inverter ACs, freezer, pump, TVs, lighting, Wi-Fi',
    },
  },
  {
    id: 'isolo-inverter-wall',
    title: 'Clean Utility-Room Battery Wall',
    location: 'Isolo, Oshodi, Lagos',
    category: 'Inverter Rooms',
    systemSize: '5 kVA Lithium',
    propertyType: 'Home',
    image: '/src/assets/images/project_inverter_wall_lagos_1797982087604.jpg',
    alt: 'Clean indoor wall-mounted white hybrid inverter and stacked lithium battery packs with straight PVC trunking',
    outcome: 'Full lead-acid upgrade into a tidy wall-mounted lithium bank with labeled AC/DC breaker protection.',
    specs: {
      inverter: '5 kVA 48V Hybrid Inverter',
      battery: '10 kWh Stacked LiFePO4 Packs',
      panels: '8 × 550W Tier-1 Solar Panels',
      loadsCovered: 'Lighting, fans, fridge, TVs, laptops, water pump',
    },
  },
  {
    id: 'ikeja-office-room',
    title: 'Dual-Inverter Office Power Room',
    location: 'Ikeja, Lagos',
    category: 'Inverter Rooms',
    systemSize: '15 kVA Parallel',
    propertyType: 'Office',
    image: '/src/assets/images/project_office_solar_setup_1797982088649.jpg',
    alt: 'Office power room with two wall-mounted hybrid solar inverters, labeled isolators, and rack lithium battery cabinet',
    outcome: 'Eliminated daytime diesel generator shifts for a 22-person engineering and logistics office.',
    specs: {
      inverter: '2 × 7.5 kVA Parallel Hybrid Inverters',
      battery: '20 kWh Server-Rack Lithium Cabinet',
      panels: '20 × 550W Monocrystalline Array',
      loadsCovered: 'Workstations, server rack, printers, LED lighting, fans',
    },
  },
  {
    id: 'oshodi-commercial-roof',
    title: 'Warehouse & Office Rooftop Array',
    location: 'Oshodi Expressway, Lagos',
    category: 'Commercial',
    systemSize: '60 kVA 3-Phase',
    propertyType: 'Office',
    image: '/src/assets/images/project_commercial_rooftop_1797982088253.jpg',
    alt: 'Aerial view of expansive commercial warehouse rooftop fitted with rows of monocrystalline solar panels in Lagos',
    outcome: 'Covers peak daytime warehouse, cold-storage, and administrative loads while cutting diesel bills sharply.',
    specs: {
      inverter: '60 kVA Three-Phase Solar Plant',
      battery: '60 kWh Modular Lithium Storage',
      panels: '108 × 550W Monocrystalline Panels',
      loadsCovered: 'Cold storage, office floors, loading bay lighting, ICT',
    },
  },
];

export const LAGOS_AREAS = [
  'Oshodi',
  'Isolo',
  'Ikeja',
  'Maryland',
  'Gbagada',
  'Yaba',
  'Surulere',
  'Mushin',
  'Ogba',
  'Magodo',
  'Festac Town',
  'Amuwo Odofin',
  'Victoria Island',
  'Ikoyi',
  'Lekki Phase 1',
  'Ajah',
  'Ikorodu',
  'Egbeda',
];
