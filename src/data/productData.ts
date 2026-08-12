export type CategoryId =
  | 'industrial-lockers'
  | 'filing-cabinets'
  | 'storage-racks'
  | 'stainless-steel-products'
  | 'industrial-furniture';

export interface Category {
  id: CategoryId;
  name: string;
  shortName: string;
  description: string;
  icon: string;
  image: string;
  applications: string[];
  faq: { question: string; answer: string }[];
}

export interface Product {
  slug: string;
  name: string;
  category: CategoryId;
  material: string;
  size: string;
  color?: string;
  finish?: string;
  price: string;
  description: string;
  features: string[];
  applications: string[];
  image: string;
  industries: string[];
  capacity?: string;
  doorCount?: number;
}

export const categories: Category[] = [
  {
    id: 'industrial-lockers',
    name: 'Industrial Lockers',
    shortName: 'Lockers',
    description:
      'Heavy-duty steel lockers for staff, employees, hostels and industrial facilities. Available in 4 to 56 door configurations.',
    icon: 'Lock',
    image: '/products/industrial-lockers.jpg',
    applications: ['Factories', 'Offices', 'Schools', 'Colleges', 'Hostels', 'Hospitals', 'Warehouses'],
    faq: [
      {
        question: 'What materials are used in your industrial lockers?',
        answer:
          'All our industrial lockers are manufactured from premium mild steel with powder-coated or painted finish for durability and corrosion resistance.',
      },
      {
        question: 'Can I order lockers in custom door configurations?',
        answer:
          'Yes. We offer 4, 6, 8, 12, 18, 24, 32 and 56 door configurations. Custom layouts can be manufactured on request for bulk orders.',
      },
      {
        question: 'Do the lockers come with locks?',
        answer:
          'Lockers are compatible with padlocks and built-in lock options. Contact us for locking solutions suited to your facility.',
      },
      {
        question: 'Are these suitable for outdoor use?',
        answer:
          'Our lockers are designed for indoor industrial and institutional use. For sheltered outdoor installations, we recommend the powder-coat finish.',
      },
    ],
  },
  {
    id: 'filing-cabinets',
    name: 'Filing Cabinets',
    shortName: 'Cabinets',
    description:
      'Mild steel filing cabinets in 2, 3 and 4 drawer configurations. Built for corporate, government and educational record storage.',
    icon: 'Archive',
    image: '/products/filing-cabinets.jpg',
    applications: ['Corporate Offices', 'Government Offices', 'Educational Institutions'],
    faq: [
      {
        question: 'What sizes are available for filing cabinets?',
        answer:
          'We manufacture 2 drawer (27"), 3 drawer (41") and 4 drawer (54") filing cabinets. All units are 18" deep and 27" high per drawer section.',
      },
      {
        question: 'Do filing cabinets come with anti-tilt mechanisms?',
        answer:
          'Yes. Our cabinets include anti-tilt safety mechanisms to prevent tipping when multiple drawers are opened simultaneously.',
      },
      {
        question: 'Can I get custom colors for my office?',
        answer:
          'Cabinets are available in TA Grey and Half White finishes. Custom colors are available for bulk orders.',
      },
    ],
  },
  {
    id: 'storage-racks',
    name: 'Storage Racks',
    shortName: 'Racks',
    description:
      'Slotted angle storage racks for warehouses, libraries, factories and stores. Heavy load capacity with adjustable shelving.',
    icon: 'Boxes',
    image: '/products/storage-racks.jpg',
    applications: ['Warehouses', 'Libraries', 'Factories', 'Stores'],
    faq: [
      {
        question: 'What load capacity do your storage racks support?',
        answer:
          'Our slotted angle racks are engineered for heavy-duty industrial loads. Exact capacity depends on dimensions and configuration — contact us for load ratings.',
      },
      {
        question: 'Are the shelves adjustable?',
        answer:
          'Yes. Slotted angle racks feature adjustable shelf heights to accommodate various product sizes.',
      },
      {
        question: 'Do you supply racks for cold storage?',
        answer:
          'Our racks are suitable for ambient storage. For cold storage applications, contact us for material recommendations.',
      },
    ],
  },
  {
    id: 'stainless-steel-products',
    name: 'Stainless Steel Products',
    shortName: 'Stainless Steel',
    description:
      'Stainless steel sinks and dining tables for hospitals, hostels, commercial kitchens and institutional facilities.',
    icon: 'Utensils',
    image: '/products/stainless-steel.jpg',
    applications: ['Hospitals', 'Hostels', 'Commercial Kitchens', 'Institutions'],
    faq: [
      {
        question: 'What grade of stainless steel do you use?',
        answer:
          'We use high-quality stainless steel suited for commercial and institutional environments, ensuring corrosion resistance and longevity.',
      },
      {
        question: 'Can sinks be customized for specific kitchen layouts?',
        answer:
          'Yes. We manufacture sinks in standard sizes and can produce custom dimensions for bulk institutional orders.',
      },
      {
        question: 'Are dining tables suitable for outdoor use?',
        answer:
          'Stainless steel dining tables are designed for indoor institutional dining. They can be used in covered outdoor areas.',
      },
    ],
  },
  {
    id: 'industrial-furniture',
    name: 'Industrial Furniture',
    shortName: 'Furniture',
    description:
      'Mild steel stools, mobile pedestals, tool cabinets, bunk cots and GI lab tables for factories, labs and workshops.',
    icon: 'Wrench',
    image: '/products/industrial-furniture.jpg',
    applications: ['Factories', 'Laboratories', 'Workshops', 'Educational Institutions'],
    faq: [
      {
        question: 'Can industrial furniture be customized?',
        answer:
          'Yes. We offer custom manufacturing for bulk orders including specific dimensions, colors and configurations.',
      },
      {
        question: 'What finish options are available?',
        answer:
          'Most industrial furniture is available in paint or powder-coat finish. Color options include Grey, Half White, TA Grey and custom colors.',
      },
      {
        question: 'Do you manufacture lab furniture?',
        answer:
          'Yes. Our GI Lab Table with Granite Top is designed for laboratory environments. Custom lab furniture is available on request.',
      },
    ],
  },
];

export const products: Product[] = [
  // Industrial Lockers
  {
    slug: '4-door-staff-locker',
    name: '4 Door Staff Locker',
    category: 'industrial-lockers',
    material: 'Mild Steel',
    size: '78 x 36 x 18 Inches',
    color: 'TA Grey / Half White',
    finish: 'Paint / Powder Coat',
    price: 'Contact Us',
    description:
      'Spacious 4-door staff locker designed for industrial and institutional facilities. Each compartment provides secure personal storage with ventilation and nameplate slots.',
    features: [
      '4 individual compartments with separate locking',
      'Heavy-duty mild steel construction',
      'Ventilation slots for air circulation',
      'Nameplate holder on each door',
      'Powder-coated corrosion-resistant finish',
      'Reinforced frame for industrial use',
    ],
    applications: ['Factories', 'Offices', 'Schools', 'Hostels'],
    image: '/products/4doorlocker.png',
    industries: ['Manufacturing Industries', 'Schools', 'Hostels', 'Hospitals'],
    capacity: '4 users',
    doorCount: 4,
  },
  {
    slug: '6-door-hostel-locker',
    name: '6 Door Hostel Locker',
    category: 'industrial-lockers',
    material: 'Mild Steel',
    size: '78 x 36 x 18 Inches',
    color: 'TA Grey / Half White',
    finish: 'Paint / Powder Coat',
    price: 'Contact Us',
    description:
      '6-door hostel locker ideal for student hostels and staff accommodations. Compact compartments with secure locking for personal belongings.',
    features: [
      '6 individual compartments',
      'Space-efficient vertical design',
      'Padlock-compatible locking',
      'Ventilation for odor prevention',
      'Sturdy mild steel build',
      'Powder-coat or painted finish',
    ],
    applications: ['Hostels', 'Schools', 'Colleges', 'Staff Rooms'],
    image: '/products/6doorlocker.png',
    industries: ['Hostels', 'Schools', 'Colleges'],
    capacity: '6 users',
    doorCount: 6,
  },
  {
    slug: '8-door-industrial-locker',
    name: '8 Door Industrial Locker',
    category: 'industrial-lockers',
    material: 'Mild Steel',
    size: '78 x 36 x 18 Inches',
    color: 'TA Grey / Half White',
    finish: 'Paint / Powder Coat',
    price: 'Contact Us',
    description:
      '8-door industrial locker engineered for factory floors and industrial facilities. Provides secure storage for workforce personal effects.',
    features: [
      '8 secure compartments',
      'Industrial-grade mild steel',
      'Powder-coated finish for durability',
      'Wall-mountable or freestanding',
      'Individual ventilation per compartment',
      'Nameplate slot on each door',
    ],
    applications: ['Factories', 'Warehouses', 'Industrial Facilities'],
    image: '/products/8doorlocker.png',
    industries: ['Manufacturing Industries', 'Warehouses'],
    capacity: '8 users',
    doorCount: 8,
  },
  {
    slug: '12-door-employee-locker',
    name: '12 Door Employee Locker',
    category: 'industrial-lockers',
    material: 'Mild Steel',
    size: '78 x 36 x 18 Inches',
    color: 'TA Grey / Half White',
    finish: 'Paint / Powder Coat',
    price: 'Contact Us',
    description:
      '12-door employee locker for medium to large workforce facilities. Maximizes storage density while maintaining individual compartment security.',
    features: [
      '12 individual lockable compartments',
      'High-density storage design',
      'Mild steel with powder-coat finish',
      'Per-door ventilation slots',
      'Reinforced steel frame',
      'Suitable for factories and offices',
    ],
    applications: ['Factories', 'Offices', 'IT Companies'],
    image: '/products/12doorlocker.png',
    industries: ['Manufacturing Industries', 'IT Companies', 'Commercial Buildings'],
    capacity: '12 users',
    doorCount: 12,
  },
  {
    slug: '18-door-staff-locker',
    name: '18 Door Staff Locker',
    category: 'industrial-lockers',
    material: 'Mild Steel',
    size: '78 x 36 x 18 Inches',
    color: 'TA Grey / Half White',
    finish: 'Paint / Powder Coat',
    price: 'Contact Us',
    description:
      '18-door staff locker for large facilities requiring high-capacity personal storage. Ideal for factories, hospitals and educational institutions.',
    features: [
      '18 secure compartments',
      'High-capacity vertical storage',
      'Durable mild steel construction',
      'Powder-coated corrosion-resistant finish',
      'Individual door ventilation',
      'Compact footprint for space optimization',
    ],
    applications: ['Factories', 'Hospitals', 'Schools', 'Colleges'],
    image: '/products/18doorlocker.png',
    industries: ['Manufacturing Industries', 'Hospitals', 'Schools', 'Colleges'],
    capacity: '18 users',
    doorCount: 18,
  },
  {
    slug: '24-door-office-locker',
    name: '24 Door Office Locker',
    category: 'industrial-lockers',
    material: 'Mild Steel',
    size: '78 x 36 x 18 Inches',
    color: 'TA Grey / Half White',
    finish: 'Paint / Powder Coat',
    price: 'Contact Us',
    description:
      '24-door office locker designed for corporate and commercial facilities. Provides maximum storage density for large workforces.',
    features: [
      '24 individual compartments',
      'Maximum storage density',
      'Powder-coated professional finish',
      'Mild steel reinforced frame',
      'Ventilation per compartment',
      'Ideal for corporate offices',
    ],
    applications: ['Offices', 'IT Companies', 'Commercial Buildings'],
    image: '/products/24doorlocker.png',
    industries: ['IT Companies', 'Commercial Buildings', 'Government Organizations'],
    capacity: '24 users',
    doorCount: 24,
  },
  {
    slug: '32-door-mobile-locker',
    name: '32 Door Mobile Locker',
    category: 'industrial-lockers',
    material: 'Mild Steel',
    size: '78 x 36 x 18 Inches',
    color: 'TA Grey / Half White',
    finish: 'Paint / Powder Coat',
    price: 'Contact Us',
    description:
      '32-door mobile locker on wheels for flexible facility layouts. Enables reconfiguration of storage areas without disassembly.',
    features: [
      '32 lockable compartments',
      'Mobile castor wheels for mobility',
      'Heavy-duty mild steel construction',
      'Powder-coat finish',
      'Lockable wheels for stability',
      'Ideal for dynamic industrial environments',
    ],
    applications: ['Factories', 'Warehouses', 'Industrial Facilities'],
    image: '/products/32doorlocker.png',
    industries: ['Manufacturing Industries', 'Warehouses'],
    capacity: '32 users',
    doorCount: 32,
  },
  {
    slug: '56-door-mobile-phone-locker',
    name: '56 Door Mobile Phone Locker',
    category: 'industrial-lockers',
    material: 'Mild Steel',
    size: '78 x 36 x 18 Inches',
    color: 'TA Grey / Half White',
    finish: 'Paint / Powder Coat',
    price: 'Contact Us',
    description:
      '56-door mobile phone locker for secure mobile device storage in factories, offices and secure facilities. Charging-compatible compartments.',
    features: [
      '56 individual phone-sized compartments',
      'Mobile castor wheels',
      'Charging-compatible design',
      'Powder-coated mild steel',
      'Secure individual locking',
      'Ideal for phone-free workplace policies',
    ],
    applications: ['Factories', 'Offices', 'IT Companies', 'Secure Facilities'],
    image: '/products/56doormobilelocker.png',
    industries: ['Manufacturing Industries', 'IT Companies', 'Government Organizations'],
    capacity: '56 users',
    doorCount: 56,
  },
  // Filing Cabinets
  {
    slug: '2-drawer-file-cabinet',
    name: '2 Drawer File Cabinet',
    category: 'filing-cabinets',
    material: 'Mild Steel',
    size: '27 x 18 x 27 Inches',
    color: 'TA Grey / Half White',
    finish: 'Paint / Powder Coat',
    price: 'Contact Us',
    description:
      'Compact 2-drawer file cabinet for personal and small office document storage. Anti-tilt mechanism for safety.',
    features: [
      '2 spacious file drawers',
      'Anti-tilt safety mechanism',
      'Mild steel construction',
      'Powder-coated finish',
      'Central locking system',
      'Foolscap and A4 compatible',
    ],
    applications: ['Corporate Offices', 'Government Offices', 'Educational Institutions'],
    image: '/products/2drawerfilecabinet.png',
    industries: ['Commercial Buildings', 'Government Organizations', 'Schools'],
    capacity: '2 drawers',
  },
  {
    slug: '3-drawer-file-cabinet',
    name: '3 Drawer File Cabinet',
    category: 'filing-cabinets',
    material: 'Mild Steel',
    size: '41 x 18 x 27 Inches',
    color: 'TA Grey / Half White',
    finish: 'Paint / Powder Coat',
    price: 'Contact Us',
    description:
      '3-drawer file cabinet for medium-volume document storage. Ideal for departments and growing offices.',
    features: [
      '3 file storage drawers',
      'Anti-tilt safety mechanism',
      'Central locking',
      'Mild steel with powder-coat finish',
      'Smooth drawer runners',
      'Foolscap and A4 compatible',
    ],
    applications: ['Corporate Offices', 'Government Offices', 'Educational Institutions'],
    image: '/products/3drawerfilecabinet.png',
    industries: ['Commercial Buildings', 'Government Organizations', 'Colleges'],
    capacity: '3 drawers',
  },
  {
    slug: '4-drawer-file-cabinet',
    name: '4 Drawer File Cabinet',
    category: 'filing-cabinets',
    material: 'Mild Steel',
    size: '54 x 18 x 27 Inches',
    color: 'TA Grey / Half White',
    finish: 'Paint / Powder Coat',
    price: 'Contact Us',
    description:
      '4-drawer file cabinet for high-volume document storage. Designed for records rooms, government offices and large corporations.',
    features: [
      '4 high-capacity file drawers',
      'Anti-tilt safety mechanism',
      'Central locking system',
      'Heavy-duty mild steel',
      'Powder-coated corrosion-resistant finish',
      'Smooth ball-bearing drawer runners',
    ],
    applications: ['Corporate Offices', 'Government Offices', 'Educational Institutions'],
    image: '/products/4drawerfilecabinet.png',
    industries: ['Commercial Buildings', 'Government Organizations', 'Colleges'],
    capacity: '4 drawers',
  },
  // Storage Racks
  {
    slug: 'slotted-angle-rack-72x36x12',
    name: 'Slotted Angle Rack 72x36x12',
    category: 'storage-racks',
    material: 'Mild Steel',
    size: '72 x 36 x 12 Inches',
    color: 'Grey',
    finish: 'Paint',
    price: 'Contact Us',
    description:
      'Slotted angle rack (72x36x12) for warehouse and industrial storage. Adjustable shelves with heavy load capacity.',
    features: [
      'Adjustable shelf heights',
      'Heavy-duty slotted angle construction',
      'Painted mild steel finish',
      'Boltless assembly',
      'High load capacity',
      'Suitable for warehouses and stores',
    ],
    applications: ['Warehouses', 'Libraries', 'Factories', 'Stores'],
    image: '/products/slottedanglerack.png',
    industries: ['Warehouses', 'Manufacturing Industries', 'Commercial Buildings'],
    capacity: 'Medium duty',
  },
  {
    slug: 'slotted-angle-rack-72x48x12',
    name: 'Slotted Angle Rack 72x48x12',
    category: 'storage-racks',
    material: 'Mild Steel',
    size: '72 x 48 x 12 Inches',
    color: 'Grey',
    finish: 'Paint',
    price: 'Contact Us',
    description:
      'Slotted angle rack (72x48x12) with deeper shelves for bulky item storage. Ideal for warehouses and industrial stores.',
    features: [
      'Extra-deep adjustable shelves',
      'Heavy-duty slotted angle steel',
      'Painted grey finish',
      'Boltless assembly',
      'High load capacity for bulky items',
      'Ideal for warehouse bulk storage',
    ],
    applications: ['Warehouses', 'Libraries', 'Factories', 'Stores'],
    image: '/products/slottedanglerack.png',
    industries: ['Warehouses', 'Manufacturing Industries'],
    capacity: 'Heavy duty',
  },
  {
    slug: 'slotted-angle-rack-72x24x12',
    name: 'Slotted Angle Rack 72x24x12',
    category: 'storage-racks',
    material: 'Mild Steel',
    size: '72 x 24 x 12 Inches',
    color: 'Grey',
    finish: 'Paint',
    price: 'Contact Us',
    description:
      'Slotted angle rack (72x24x12) with compact footprint for stores and libraries. Adjustable shelves for versatile storage.',
    features: [
      'Compact space-saving design',
      'Adjustable shelf heights',
      'Slotted angle mild steel',
      'Painted grey finish',
      'Boltless assembly',
      'Ideal for stores and libraries',
    ],
    applications: ['Warehouses', 'Libraries', 'Factories', 'Stores'],
    image: '/products/slottedanglerack.png',
    industries: ['Warehouses', 'Schools', 'Colleges', 'Commercial Buildings'],
    capacity: 'Medium duty',
  },
  // Stainless Steel Products
  {
    slug: 'ss-hand-wash-sink-120x18x12',
    name: 'Stainless Steel Hand Wash Sink 120x18x12+6',
    category: 'stainless-steel-products',
    material: 'Stainless Steel',
    size: '120 x 18 x 12 + 6 Inches',
    price: 'Contact Us',
    description:
      'Large stainless steel hand wash sink (120") for hospitals, commercial kitchens and institutional facilities. Multi-user design with splashback.',
    features: [
      '120-inch multi-user sink',
      'High-quality stainless steel',
      'Built-in splashback (6")',
      'Corrosion-resistant construction',
      'Easy to clean and sanitize',
      'Ideal for hospitals and commercial kitchens',
    ],
    applications: ['Hospitals', 'Commercial Kitchens', 'Institutions', 'Hostels'],
    image: '/products/handwashsink.png',
    industries: ['Hospitals', 'Hostels', 'Commercial Buildings'],
    capacity: 'Multi-user',
  },
  {
    slug: 'ss-hand-wash-sink-72x18x12',
    name: 'Stainless Steel Hand Wash Sink 72x18x12+6',
    category: 'stainless-steel-products',
    material: 'Stainless Steel',
    size: '72 x 18 x 12 + 6 Inches',
    price: 'Contact Us',
    description:
      'Standard stainless steel hand wash sink (72") for institutional and commercial use. Compact design with splashback.',
    features: [
      '72-inch dual-user sink',
      'Stainless steel construction',
      'Built-in splashback (6")',
      'Corrosion and stain resistant',
      'Hygienic easy-clean surface',
      'Ideal for hostels and institutions',
    ],
    applications: ['Hospitals', 'Hostels', 'Commercial Kitchens', 'Institutions'],
    image: '/products/handwashsink.png',
    industries: ['Hospitals', 'Hostels', 'Schools'],
    capacity: 'Dual-user',
  },
  {
    slug: 'ss-6-seater-dining-table',
    name: 'Stainless Steel 6 Seater Dining Table',
    category: 'stainless-steel-products',
    material: 'Stainless Steel',
    size: '72 x 36 x 30 Inches',
    price: 'Contact Us',
    description:
      'Stainless steel 6-seater dining table for hostels, institutional canteens and commercial dining. Durable and easy to maintain.',
    features: [
      'Seating for 6 diners',
      'Stainless steel top and frame',
      '72 x 36 x 30 inch dimensions',
      'Corrosion-resistant for food service',
      'Easy to clean and sanitize',
      'Ideal for hostel and institutional dining',
    ],
    applications: ['Hostels', 'Institutions', 'Commercial Kitchens', 'Hospitals'],
    image: '/products/6seaterdiningtable.png',
    industries: ['Hostels', 'Schools', 'Colleges', 'Hospitals'],
    capacity: '6 seater',
  },
  {
    slug: 'ss-4-seater-dining-table',
    name: 'Stainless Steel 4 Seater Dining Table',
    category: 'stainless-steel-products',
    material: 'Stainless Steel',
    size: '48 x 36 x 30 Inches',
    price: 'Contact Us',
    description:
      'Compact stainless steel 4-seater dining table for small institutional dining areas. Space-efficient and durable.',
    features: [
      'Seating for 4 diners',
      'Stainless steel construction',
      '48 x 36 x 30 inch dimensions',
      'Food-service grade stainless steel',
      'Low maintenance hygienic surface',
      'Ideal for small dining areas',
    ],
    applications: ['Hostels', 'Institutions', 'Commercial Kitchens'],
    image: '/products/4seaterdiningtable.png',
    industries: ['Hostels', 'Schools', 'Colleges'],
    capacity: '4 seater',
  },
  // Industrial Furniture
  {
    slug: 'mild-steel-stool',
    name: 'Mild Steel Stool',
    category: 'industrial-furniture',
    material: 'Mild Steel',
    size: '24 x 12 Inches',
    color: 'Grey / Half White',
    finish: 'Paint / Powder Coat',
    price: 'Contact Us',
    description:
      'Heavy-duty mild steel stool for factories, workshops and industrial environments. Stackable and durable for daily use.',
    features: [
      'Heavy-duty mild steel construction',
      'Stackable for space saving',
      'Paint or powder-coat finish',
      'Non-slip seat surface',
      'Reinforced welds for industrial use',
      'Lightweight and portable',
    ],
    applications: ['Factories', 'Workshops', 'Laboratories', 'Educational Institutions'],
    image: '/products/stool.png',
    industries: ['Manufacturing Industries', 'Schools', 'Colleges'],
    capacity: 'Single seater',
  },
  {
    slug: 'mobile-pedestal',
    name: 'Mobile Pedestal',
    category: 'industrial-furniture',
    material: 'Mild Steel',
    size: '36 x 20 x 20 Inches',
    color: 'TA Grey / Half White',
    finish: 'Paint / Powder Coat',
    price: 'Contact Us',
    description:
      'Mobile pedestal with castor wheels for flexible office and industrial storage. Drawer-based design for documents and tools.',
    features: [
      'Castor wheels for mobility',
      'Multiple drawer configurations',
      'Central locking system',
      'Mild steel with powder-coat finish',
      'Compact under-desk design',
      'Ideal for offices and workshops',
    ],
    applications: ['Offices', 'Factories', 'IT Companies', 'Workshops'],
    image: '/products/mobilepedestal.png',
    industries: ['IT Companies', 'Commercial Buildings', 'Manufacturing Industries'],
    capacity: '3 drawers',
  },
  {
    slug: 'tools-cabinet',
    name: 'Tools Cabinet',
    category: 'industrial-furniture',
    material: 'Mild Steel',
    size: '36 x 24 x 20 Inches',
    color: 'TA Grey / Half White',
    finish: 'Paint / Powder Coat',
    price: 'Contact Us',
    description:
      'Industrial tools cabinet for organized tool storage in factories and workshops. Multiple drawers with secure locking.',
    features: [
      'Multiple tool storage drawers',
      'Heavy-duty mild steel construction',
      'Central locking system',
      'Powder-coated industrial finish',
      'Drawer dividers for organization',
      'Reinforced for heavy tool loads',
    ],
    applications: ['Factories', 'Workshops', 'Industrial Facilities'],
    image: '/products/mobilepedestal.png',
    industries: ['Manufacturing Industries', 'Laboratories'],
    capacity: 'Multi-drawer',
  },
  {
    slug: 'book-case',
    name: 'Book Case',
    category: 'industrial-furniture',
    material: 'Mild Steel',
    size: '72 x 36 x 12 Inches',
    color: 'Grey',
    finish: 'Powder Coated',
    price: 'Contact Us',
    description: 'Durable steel book case suitable for libraries, schools, colleges, and offices.',
    features: [
      'Adjustable shelves',
      'Heavy-duty steel construction',
      'Powder-coated finish',
      'Easy maintenance',
    ],
    applications: ['Libraries', 'Schools', 'Colleges', 'Offices'],
    image: '/products/bookcase.png',
    industries: ['Education', 'Corporate'],
    shelfCount: 4,
  },
  {
    slug: 'bunk-cot-2-tier',
    name: 'Bunk Cot 2 Tier',
    category: 'industrial-furniture',
    material: 'Mild Steel',
    size: '72 x 36 x 66 Inches',
    color: 'Any Color',
    finish: 'Paint / Powder Coat',
    price: 'Contact Us',
    description:
      '2-tier bunk cot for hostels, worker accommodations and institutional housing. Sturdy mild steel frame with safety railings.',
    features: [
      '2-tier sleeping configuration',
      'Heavy-duty mild steel frame',
      'Safety railing on upper tier',
      'Paint or powder-coat finish',
      'Custom color options available',
      'Ideal for hostels and worker accommodation',
    ],
    applications: ['Hostels', 'Worker Accommodations', 'Institutions'],
    image: '/products/BUNKCOT_.jpg',
    industries: ['Hostels', 'Schools', 'Colleges', 'Manufacturing Industries'],
    capacity: '2 tier',
  },
  {
    slug: 'gi-lab-table-granite-top',
    name: 'GI Lab Table With Granite Top',
    category: 'industrial-furniture',
    material: 'Galvanized Iron',
    size: '48 x 30 x 30 Inches',
    color: 'Any Color',
    finish: 'Paint / Powder Coat',
    price: 'Contact Us',
    description:
      'GI lab table with granite top for laboratories and educational institutions. Chemical-resistant work surface with sturdy GI frame.',
    features: [
      'Granite top work surface',
      'Galvanized iron frame',
      'Chemical and heat resistant',
      'Paint or powder-coat finish',
      'Custom color options',
      'Ideal for laboratories and institutions',
    ],
    applications: ['Laboratories', 'Educational Institutions', 'Workshops'],
    image: '/products/labtable.png',
    industries: ['Laboratories', 'Schools', 'Colleges'],
    capacity: 'Single table',
  },
];

export const getCategoryById = (id: CategoryId): Category | undefined =>
  categories.find((c) => c.id === id);

export const getProductBySlug = (slug: string): Product | undefined =>
  products.find((p) => p.slug === slug);

export const getProductsByCategory = (id: CategoryId): Product[] =>
  products.filter((p) => p.category === id);

export const getRelatedProducts = (product: Product, limit = 4): Product[] =>
  products
  .filter((p) => p.category === product.category && p.slug !== product.slug)
  .slice(0, limit);

export const searchProducts = (query: string): Product[] => {
  const q = query.toLowerCase().trim();
  if (!q) return products;
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.applications.some((a) => a.toLowerCase().includes(q)) ||
      p.industries.some((i) => i.toLowerCase().includes(q)) ||
      p.material.toLowerCase().includes(q)
  );
};
