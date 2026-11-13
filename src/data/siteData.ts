export interface Industry {
  name: string;
  description: string;
  icon: string;
  products: string[];
}

export const industries: Industry[] = [
  {
    name: 'Manufacturing Industries',
    description:
      'Industrial lockers, storage racks and tool cabinets for factory floors and production facilities.',
    icon: 'Factory',
    products: ['4-door-staff-locker', '8-door-industrial-locker', 'tools-cabinet', 'mild-steel-stool'],
  },
  {
    name: 'Warehouses',
    description:
      'Heavy-duty slotted angle racks and mobile lockers for warehouse storage and inventory management.',
    icon: 'Warehouse',
    products: ['slotted-angle-rack-72x48x12', 'slotted-angle-rack-72x36x12', '32-door-mobile-locker'],
  },
  {
    name: 'Schools',
    description:
      'Student lockers, filing cabinets and dining tables for educational institutions.',
    icon: 'GraduationCap',
    products: ['6-door-hostel-locker', '4-door-staff-locker', 'ss-6-seater-dining-table'],
  },
  {
    name: 'Colleges',
    description:
      'High-capacity lockers, lab tables and dining furniture for college campuses.',
    icon: 'BookOpen',
    products: ['18-door-staff-locker', 'gi-lab-table-granite-top', 'ss-6-seater-dining-table'],
  },
  {
    name: 'Hospitals',
    description:
      'Stainless steel sinks, staff lockers and dining tables for healthcare facilities.',
    icon: 'HeartPulse',
    products: ['ss-hand-wash-sink-120x18x12', '18-door-staff-locker', 'ss-4-seater-dining-table'],
  },
  {
    name: 'Hostels',
    description:
      'Bunk cots, hostel lockers and stainless steel dining tables for accommodation facilities.',
    icon: 'BedDouble',
    products: ['bunk-cot-2-tier', '6-door-hostel-locker', 'ss-6-seater-dining-table'],
  },
  {
    name: 'Government Organizations',
    description:
      'Filing cabinets and secure lockers for government offices and public institutions.',
    icon: 'Building2',
    products: ['4-drawer-file-cabinet', '24-door-office-locker', '3-drawer-file-cabinet'],
  },
  {
    name: 'IT Companies',
    description:
      'Office lockers, mobile pedestals and filing cabinets for corporate IT facilities.',
    icon: 'Monitor',
    products: ['24-door-office-locker', 'mobile-pedestal', '2-drawer-file-cabinet'],
  },
  {
    name: 'Laboratories',
    description:
      'GI lab tables with granite tops and tool cabinets for research and testing laboratories.',
    icon: 'FlaskConical',
    products: ['gi-lab-table-granite-top', 'tools-cabinet', 'mild-steel-stool'],
  },
  {
    name: 'Commercial Buildings',
    description:
      'Filing cabinets, storage racks and mobile pedestals for commercial office spaces.',
    icon: 'Briefcase',
    products: ['3-drawer-file-cabinet', 'mobile-pedestal', 'slotted-angle-rack-72x24x12'],
  },
];

export interface Client {
  name: string;
}

export const clients: Client[] = [
  { name: 'Cooper Turner Beck Green Energy India Private Limited' },
  { name: 'Ensileta Interiors & Modular Solutions' },
  { name: 'FPL Nippon Molymer India Private Limited' },
  { name: 'Theryco Healthcare Solutions Private Limited' },
  { name: 'G - POWER Energy & Technology Pvt. Ltd.' },
  { name: 'JAYAM HOSPITALITY' },
  { name: 'Magneto Dynamics (P) Ltd.' },
  { name: 'SHREE DHIVYA ENTERPRISESS' },
  { name: 'UTHAIYAMS AGRO FOODS PVT. LTD.' },
  { name: 'WALLMAX ENTERPRISESS' },
  { name: 'Geor Roots Supply Chain Solutions' },
  { name: 'Hyundai Steel Manufacturing Pvt. Ltd.' },
  { name: 'i-PRO Visuals' },
  { name: 'Kryolan Cosmetics India Pvt. Ltd.' },
  { name: 'Mahindra World City Developers Limited' },
  { name: 'Rajaraman Constructions Private Limited' },
  { name: 'Vel Hi Tech Engineering' },
];

export interface Project {
  slug: string;
  name: string;
  industry: string;
  productsUsed: string[];
  description: string;
  completionYear: string;
}

export const projects: Project[] = [
  {
    slug: 'hyundai-steel-facility-lockers',
    name: 'Hyundai Steel Manufacturing Facility',
    industry: 'Manufacturing Industries',
    productsUsed: ['8-door-industrial-locker', '12-door-employee-locker', 'tools-cabinet'],
    description:
      'Supplied and installed industrial lockers and tool cabinets across the Hyundai Steel manufacturing facility, providing secure storage for 500+ workers.',
    completionYear: '2023',
  },
  {
    slug: 'mahindra-world-city-office-fitout',
    name: 'Mahindra World City Office Fit-Out',
    industry: 'Commercial Buildings',
    productsUsed: ['24-door-office-locker', 'mobile-pedestal', '4-drawer-file-cabinet'],
    description:
      'Complete office storage solution for Mahindra World City commercial complex including office lockers, pedestals and filing cabinets.',
    completionYear: '2022',
  },
  {
    slug: 'kryolan-cosmetics-warehouse-racking',
    name: 'Kryolan Cosmetics Warehouse Racking',
    industry: 'Warehouses',
    productsUsed: ['slotted-angle-rack-72x48x12', 'slotted-angle-rack-72x36x12'],
    description:
      'Installed heavy-duty slotted angle racking systems across Kryolan Cosmetics distribution warehouse for organized inventory storage.',
    completionYear: '2023',
  },
  {
    slug: 'geor-roots-staff-lockers',
    name: 'Geor Roots Supply Chain Staff Storage',
    industry: 'Warehouses',
    productsUsed: ['18-door-staff-locker', '32-door-mobile-locker'],
    description:
      'Deployed high-capacity staff lockers and mobile phone lockers for Geor Roots supply chain facility workforce.',
    completionYear: '2024',
  },
];

export interface ManufacturingStep {
  title: string;
  description: string;
  icon: string;
}

export const manufacturingSteps: ManufacturingStep[] = [
  {
    title: 'Manufacturing Excellence',
    description:
      'State-of-the-art facility with 15+ years of manufacturing expertise in industrial steel furniture.',
    icon: 'Award',
  },
  {
    title: 'Precision Fabrication',
    description:
      'Accurate cutting, bending and welding using advanced machinery for consistent product quality.',
    icon: 'Ruler',
  },
  {
    title: 'Quality Control',
    description:
      'Rigorous quality checks at every stage — from raw material inspection to final finish.',
    icon: 'ShieldCheck',
  },
  {
    title: 'Powder Coating Process',
    description:
      'Advanced powder coating facility ensuring durable, corrosion-resistant and uniform surface finish.',
    icon: 'PaintRoller',
  },
  {
    title: 'Material Selection',
    description:
      'Premium mild steel, stainless steel and galvanized iron sourced from trusted suppliers.',
    icon: 'Layers',
  },
  {
    title: 'Skilled Workforce',
    description:
      'Experienced fabricators and quality technicians delivering craftsmanship on every product.',
    icon: 'HardHat',
  },
];

export interface WhyChooseUs {
  title: string;
  description: string;
  icon: string;
}

export const whyChooseUs: WhyChooseUs[] = [
  {
    title: '15+ Years Experience',
    description: 'Three decades of manufacturing excellence serving industries across India.',
    icon: 'CalendarClock',
  },
  {
    title: 'Custom Manufacturing',
    description: 'Tailored solutions to meet specific industrial and institutional requirements.',
    icon: 'Settings',
  },
  {
    title: 'Quality Materials',
    description: 'Premium mild steel, stainless steel and galvanized iron from trusted suppliers.',
    icon: 'Gem',
  },
  {
    title: 'Industrial Expertise',
    description: 'Deep understanding of industrial storage and furniture requirements.',
    icon: 'Factory',
  },
  {
    title: 'Timely Delivery',
    description: 'Reliable production schedules ensuring on-time project completion.',
    icon: 'Truck',
  },
  {
    title: 'Bulk Order Capability',
    description: 'Manufacturing capacity to fulfill large institutional and industrial orders.',
    icon: 'PackageCheck',
  },
  {
    title: 'Reliable Support',
    description: 'Dedicated customer support from inquiry through post-delivery.',
    icon: 'Headphones',
  },
  {
    title: 'Trusted By Leading Industries',
    description: 'Preferred supplier for major corporations and institutions.',
    icon: 'Handshake',
  },
];

export interface Stat {
  value: string;
  label: string;
}

export const stats: Stat[] = [
  { value: '15', label: 'Years Experience' },
  { value: '100+', label: 'Products' },
  { value: '200+', label: 'Projects Completed' },
  { value: '100+', label: 'Industrial Clients' },
];
