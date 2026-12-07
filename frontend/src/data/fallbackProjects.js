/**
 * Comprehensive Fallback & Seed Data for Featured Real Estate Projects.
 * Powers high-fidelity presentation for flagship projects:
 * 1. Conscient Parq (Sector 80, Gurgaon)
 * 2. Signature Global City 63A (Sector 63A, Golf Course Extension Road, Gurgaon)
 */

export const CONSCIENT_PARQ = {
  id: 'conscient-parq-sector-80-gurgaon',
  slug: 'conscient-parq-sector-80-gurgaon',
  name: 'Conscient Parq',
  builderName: 'Conscient Infrastructures',
  projectType: 'RESIDENTIAL',
  status: 'UNDER_CONSTRUCTION',
  isFeatured: true,
  reraNumber: 'GGM/818/550/2024/45',
  launchDate: 'May 2024',
  possessionDate: 'February 2030',
  projectArea: '5.6 Acres',
  totalTowers: '4 High-Rise Towers (40 Floors)',
  totalUnits: '448 Luxury Units',
  sizeRange: '1063 - 1537 sq.ft.',
  address: 'Naurangpur Rd, Sector 80, New Gurgaon',
  locality: 'Sector 80',
  city: 'Gurgaon',
  state: 'Haryana',
  pincode: '122001',
  minPrice: 34000000,
  maxPrice: 49100000,
  pricePerSqft: 31980,
  priceType: '₹3.40 Cr - ₹4.91 Cr',
  bookingAmount: '10% on Booking',
  maintenanceCharges: 'As per society handover norms',
  shortDescription: 'Conscient Parq in Sector 80, Gurgaon offers luxury 3 & 4 BHK apartments with 50,000 sq.ft. clubhouse and possession starting February 2030.',
  description: `Conscient Parq is a premier luxury residential development by Conscient Infrastructures located on Naurangpur Rd, Sector 80, New Gurgaon, Gurgaon.\n\nSpread across 5.6 Acres, the project features 4 high-rise residential towers (40 floors per tower) comprising a total of 448 meticulously crafted 3 BHK and 4 BHK luxury apartments with sizes ranging from 1063 to 1537 sq.ft.\n\nThe master layout incorporates a 2.2 Acre central green zone, surrounded by 300 acres of Karma Lake and 2700 acres of protected NSG green area with breathtaking views of the Aravalli Hills. The project features an iconic 50,000 sq.ft. clubhouse, elevated meandering walkways connecting residential towers directly to clubhouse lobbies, segregated pedestrian and vehicular movement, two levels of green spaces, and IGBC Platinum green building certification.`,
  coverImageUrl: '/uploads/projects/conscient-parq-cover.jpg',
  configurationNames: ['3 BHK', '4 BHK'],
  images: [
    { id: 1, imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80', caption: 'High-Rise Elevation' },
    { id: 2, imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80', caption: 'Ultra-Luxury Living Lounge' },
    { id: 3, imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80', caption: '50,000 sq.ft. Clubhouse & Pool' },
    { id: 4, imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80', caption: 'Master Bedroom with Balcony' }
  ],
  galleryImages: [
    { id: 1, imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80', caption: 'High-Rise Elevation' },
    { id: 2, imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80', caption: 'Ultra-Luxury Living Lounge' },
    { id: 3, imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80', caption: '50,000 sq.ft. Clubhouse & Pool' },
    { id: 4, imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80', caption: 'Master Bedroom with Balcony' }
  ],
  configurations: [
    {
      id: 'cfg-cp-3bhk-a',
      name: '3 BHK Apartment (Type A)',
      bedrooms: 3,
      bathrooms: 3,
      area: 1063.4,
      areaUnit: 'sq.ft.',
      price: 34000000,
      availabilityStatus: 'Available',
      description: '3 BHK luxury apartment with expansive living/dining, entrance foyer, utility and wrap-around balconies.'
    },
    {
      id: 'cfg-cp-3bhk-b',
      name: '3 BHK Apartment (Type B)',
      bedrooms: 3,
      bathrooms: 3,
      area: 1253.0,
      areaUnit: 'sq.ft.',
      price: 37500000,
      availabilityStatus: 'Available',
      description: '3 BHK premium layout with spacious master suite, walk-in dressing area, and green views.'
    },
    {
      id: 'cfg-cp-3bhk-c',
      name: '3 BHK Grand Corner Apartment',
      bedrooms: 3,
      bathrooms: 3,
      area: 1288.0,
      areaUnit: 'sq.ft.',
      price: 41200000,
      availabilityStatus: 'Available',
      description: '3 BHK grand corner apartment with large wrap-around balconies and panoramic Aravalli views.'
    },
    {
      id: 'cfg-cp-4bhk',
      name: '4 BHK Ultra-Luxury Residence',
      bedrooms: 4,
      bathrooms: 4,
      area: 1537.0,
      areaUnit: 'sq.ft.',
      price: 49100000,
      availabilityStatus: 'Limited Availability',
      description: '4 BHK ultra-luxury apartment with 4 en-suite bathrooms, grand living room, family lounge, and scenic lake views.'
    }
  ],
  floorPlans: [
    {
      id: 'fp-cp-3bhk',
      title: '3 BHK Architectural Layout',
      configurationName: '3 BHK Apartment',
      bedrooms: 3,
      area: 1063,
      areaUnit: 'sq.ft.',
      description: 'Entrance Foyer, Living/Dining, Kitchen, 3 Bedrooms with Attached Toilets, Utility & Balconies'
    },
    {
      id: 'fp-cp-4bhk',
      title: '4 BHK Architectural Layout',
      configurationName: '4 BHK Residence',
      bedrooms: 4,
      area: 1537,
      areaUnit: 'sq.ft.',
      description: 'Grand Foyer, Double-height Living/Dining, 4 Luxury Bedrooms, 4 Bathrooms, Powder Room, Servant Room & Large Balcony'
    }
  ],
  highlights: [
    { id: 1, title: 'Developed by Conscient (12,000+ Homes Delivered)', description: 'Proven track record of high-quality architectural delivery across NCR.' },
    { id: 2, title: 'Grand 50,000 sq.ft. Clubhouse', description: 'State-of-the-art recreation hub with indoor sports, gymnasium, and wellness spa.' },
    { id: 3, title: '2.2 Acre Central Landscape Park', description: 'Expansive open green podium with continuous elevated walking tracks.' },
    { id: 4, title: 'Surrounded by Karma Lake & NSG Greens', description: '300 acres lake surround and 2700 acres protected forest zone.' },
    { id: 5, title: 'Swift NH-48 & Expressway Access', description: 'Signal-free connectivity to Delhi-Jaipur highway, SPR, and Dwarka Expressway.' }
  ],
  amenities: [
    { id: 1, name: 'Clubhouse (50,000 sq.ft.)', category: 'COMMUNITY' },
    { id: 2, name: 'Olympic-style Swimming Pool', category: 'WELLNESS' },
    { id: 3, name: 'Modern Gymnasium & Yoga Deck', category: 'FITNESS' },
    { id: 4, name: 'Sauna & Spa Bath', category: 'WELLNESS' },
    { id: 5, name: 'Skating Rink & Padel Court', category: 'SPORTS' },
    { id: 6, name: 'Pet Park & Flower Garden', category: 'NATURE' },
    { id: 7, name: '3-Tier Multi-Layer Security', category: 'SECURITY' },
    { id: 8, name: '100% Power Backup', category: 'CONVENIENCE' }
  ],
  specifications: [
    { id: 1, title: 'Structure', category: 'STRUCTURAL', details: 'Seismic Zone compliant RCC shear-wall engineered structure.' },
    { id: 2, title: 'Flooring', category: 'INTERIORS', details: 'Italian marble in living/dining; premium engineered wood in bedrooms.' },
    { id: 3, title: 'Kitchen', category: 'KITCHEN', details: 'Full modular setup with quartz countertop, chimney and branded appliances.' },
    { id: 4, title: 'Bathrooms', category: 'SANITARY', details: 'Kohler / Grohe CP fittings, glass shower partitions, and vanity counters.' }
  ],
  connectivity: {
    address: 'Naurangpur Rd, Sector 80, New Gurgaon, Gurgaon, Haryana 122001',
    highways: [
      { name: 'NH-48 (Delhi-Jaipur Highway)', detail: 'Direct access within 3 minutes (~1.5 km)' },
      { name: 'Southern Peripheral Road (SPR)', detail: 'Within 10 minutes signal-free commute' },
      { name: 'Dwarka Expressway & Cloverleaf', detail: '12 km via NH-48' },
      { name: 'IGI Airport Terminal 3', detail: '32 km via expressway' }
    ],
    nearby: [
      {
        category: 'Schools & Education',
        items: ['Ompee Global School (3.5 km)', 'St. Xavier’s High School (4 km)', 'Delhi Public School (DPS) (5 km)', 'MatriKiran High School (6 km)']
      },
      {
        category: 'Hospitals & Healthcare',
        items: ['Miracle Apollo Cradle Hospital (4 km)', 'Artemis Hospital (12 km)', 'Silver Streak Hospital (5 km)', 'Aarvy Hospital (6 km)']
      },
      {
        category: 'Shopping & Malls',
        items: ['Sapphire 83 Mall (3 km)', 'Elan Miracle (5 km)', 'Vatika Town Square (4 km)', 'Iris Broadway (4.5 km)']
      },
      {
        category: 'Business Corridors',
        items: ['DLF Corporate Greens (4 km)', 'American Express Campus (8 km)', 'Manesar Industrial Hub (5 km)']
      }
    ]
  },
  developer: {
    name: 'Conscient Infrastructures',
    established: '1980s',
    deliveredUnits: '12,000+ Homes',
    description: 'Conscient Infrastructures is an acclaimed premium real-estate developer focused on creating architectural benchmarks with emphasis on class, comfort, convenience, and superior execution. With over 12,000+ homes delivered across prime locations in India, Conscient stands as a symbol of reliability.'
  }
};

export const SIGNATURE_GLOBAL_CITY_63A = {
  id: 'signature-global-city-63a-sector-63a-gurgaon',
  slug: 'signature-global-city-63a-sector-63a-gurgaon',
  name: 'Signature Global City 63A',
  builderName: 'Signatureglobal (India) Limited',
  projectType: 'RESIDENTIAL',
  status: 'READY_TO_MOVE',
  isFeatured: true,
  reraNumber: 'RC/REP/HARERA/GGM/619/351/2022/94 & RC/REP/HARERA/GGM/546/278/2022/21',
  launchDate: '2022',
  possessionDate: '1 Phase Ready • Feb 2025',
  projectArea: '5.0125 Acres (72 Plots)',
  totalTowers: 'Stilt + 4 Floors + Basement & Private Terrace (Tulip, Jasmine, Lotus & Rose Blocks)',
  totalUnits: '288 Independent Luxury Floors (72 Plots)',
  sizeRange: '1050 - 2114 sq.ft. (Plot: 106.65 - 149.74 sq.m.)',
  address: 'Sector 63A, Golf Course Extension Road',
  locality: 'Sector 63A',
  city: 'Gurgaon',
  state: 'Haryana',
  pincode: '122002',
  minPrice: 20000000,
  maxPrice: 40300000,
  pricePerSqft: 18400,
  priceType: '₹2.00 Cr - ₹4.03 Cr',
  bookingAmount: '10% on Booking',
  maintenanceCharges: 'As per society handover norms',
  shortDescription: 'Signature Global City 63A in Sector 63A, Gurugram offers EDGE-certified DDJAY Stilt + 4 independent luxury floors designed by Padma Bhushan Architect Hafeez Contractor & Interior Designer Sonali Bhagwati, alongside Signum Plaza 63A retail hub.',
  description: `Signature Global City 63A is a premium DDJAY (Deen Dayal Jan Awas Yojana) low-rise independent floors township spread across 5.0125 acres in Sector 63A, right off Golf Course Extension Road, Gurugram.\n\nMaster-planned by Padma Bhushan awardee Architect Hafeez Contractor with bespoke interior styling by Sonali Bhagwati, the gated community comprises 72 plots across 4 residential blocks (Tulip, Jasmine, Lotus, and Rose) in a Stilt + 4 Floors format with dedicated lift (1600x1800), basement areas, stilt parking, and private terrace spaces.\n\nCertified as an EDGE Green Building, every residence integrates operational energy savings, natural ventilation, reflective roofs, water-saving fixtures, and rainwater harvesting. Residents also benefit from Signum Plaza 63A ("The Retail Hub") within the township, smart home automation & FTTH readiness, a Virtual Concierge App, EV charging stations, and a sprawling central clubhouse with fine dining, VR zone, terrace lounge bar, salon, spa, resident doctor, e-library, and swimming pool.`,
  coverImageUrl: '/uploads/projects/signature-global-city-63a/aerial-master-plan.jpg',
  brochureUrl: '/uploads/projects/signature-global-city-63a/signature-global-city-63a-brochure.pdf',
  configurationNames: ['2 BHK', '3 BHK'],
  images: [
    { id: 1, imageUrl: '/uploads/projects/signature-global-city-63a/aerial-master-plan.jpg', caption: 'Aerial Township View & Signum Plaza 63A' },
    { id: 2, imageUrl: '/uploads/projects/signature-global-city-63a/grand-entrance-gate.jpg', caption: 'Grand Entry Portal with Smart Visitor Security' },
    { id: 3, imageUrl: '/uploads/projects/signature-global-city-63a/streetscape-independent-floors.jpg', caption: 'Stilt + 4 Low-Rise Independent Floors Streetscape' },
    { id: 4, imageUrl: '/uploads/projects/signature-global-city-63a/landscaped-greens-gazebo.jpg', caption: 'Fragrance & Butterfly Garden with Gazebo Seating' },
    { id: 5, imageUrl: '/uploads/projects/signature-global-city-63a/swimming-pool-timber-deck.jpg', caption: 'Swimming Pool, Bubbler Deck & Poolside Loungers' },
    { id: 6, imageUrl: '/uploads/projects/signature-global-city-63a/clubhouse-evening-view.jpg', caption: 'Opulent Clubhouse & Poolside Evening Elevation' },
    { id: 7, imageUrl: '/uploads/projects/signature-global-city-63a/kids-play-area-clubhouse.jpg', caption: 'Kids Play Area, Basketball Court & Clubhouse' },
    { id: 8, imageUrl: '/uploads/projects/signature-global-city-63a/site-plan-layout.jpg', caption: 'Official Site Plan (Tulip, Jasmine, Lotus & Rose Blocks)' }
  ],
  galleryImages: [
    { id: 1, imageUrl: '/uploads/projects/signature-global-city-63a/aerial-master-plan.jpg', caption: 'Aerial Township View & Signum Plaza 63A' },
    { id: 2, imageUrl: '/uploads/projects/signature-global-city-63a/grand-entrance-gate.jpg', caption: 'Grand Entry Portal with Smart Visitor Security' },
    { id: 3, imageUrl: '/uploads/projects/signature-global-city-63a/streetscape-independent-floors.jpg', caption: 'Stilt + 4 Low-Rise Independent Floors Streetscape' },
    { id: 4, imageUrl: '/uploads/projects/signature-global-city-63a/landscaped-greens-gazebo.jpg', caption: 'Fragrance & Butterfly Garden with Gazebo Seating' },
    { id: 5, imageUrl: '/uploads/projects/signature-global-city-63a/swimming-pool-timber-deck.jpg', caption: 'Swimming Pool, Bubbler Deck & Poolside Loungers' },
    { id: 6, imageUrl: '/uploads/projects/signature-global-city-63a/clubhouse-evening-view.jpg', caption: 'Opulent Clubhouse & Poolside Evening Elevation' },
    { id: 7, imageUrl: '/uploads/projects/signature-global-city-63a/kids-play-area-clubhouse.jpg', caption: 'Kids Play Area, Basketball Court & Clubhouse' },
    { id: 8, imageUrl: '/uploads/projects/signature-global-city-63a/site-plan-layout.jpg', caption: 'Official Site Plan (Tulip, Jasmine, Lotus & Rose Blocks)' }
  ],
  configurations: [
    {
      id: 'cfg-sg-3bhk-type-a',
      name: 'Type A — 3 BHK + 3 Toilets + Pooja Room',
      bedrooms: 3,
      bathrooms: 3,
      area: 1450,
      areaUnit: 'sq.ft.',
      price: 25500000,
      availabilityStatus: 'Available',
      description: 'Plot Size 149.741 sq.m. | Living/Dining (21\'0"x11\'4"), 3 Bedrooms, Dedicated Puja Room (3\'7"x6\'3"), Kitchen (13\'2"x6\'7"), 3 Toilets, 2 Balconies (5\'11" & 3\'11" wide), Lift, Stilt Parking (4 bays), Basement & Private Terrace.'
    },
    {
      id: 'cfg-sg-3bhk-type-b',
      name: 'Type B — 3 BHK + 3 Toilets',
      bedrooms: 3,
      bathrooms: 3,
      area: 1250,
      areaUnit: 'sq.ft.',
      price: 23500000,
      availabilityStatus: 'Available',
      description: 'Plot Size 131.06 sq.m. | Living/Dining (18\'5"x11\'0"), 3 Bedrooms, Kitchen (9\'7"x6\'2"), 3 Toilets, 2 Balconies (5\'6" & 4\'3" wide), Lift, Stilt with Security cum Waiting Lounge (4 bays), Basement & Private Terrace.'
    },
    {
      id: 'cfg-sg-2bhk-type-c',
      name: 'Type C — 2 BHK + 2 Toilets',
      bedrooms: 2,
      bathrooms: 2,
      area: 1050,
      areaUnit: 'sq.ft.',
      price: 20000000,
      availabilityStatus: 'Available',
      description: 'Plot Size 106.65 sq.m. | Living/Dining (17\'9"x10\'0"), 2 Bedrooms, Kitchen (9\'4"x6\'0"), 2 Toilets, 2 Balconies (5\'5" & 2\'11" wide), Lift, Stilt with Security cum Waiting Lounge (3 bays), Basement & Private Terrace.'
    }
  ],
  floorPlans: [
    {
      id: 'fp-sg-type-a',
      title: 'Type A (3 BHK + 3T + Pooja Room) — Plot 149.741 Sq.M.',
      configurationName: 'Type A — 3 BHK + 3 Toilets + Pooja Room',
      bedrooms: 3,
      area: 1450,
      areaUnit: 'sq.ft.',
      imageUrl: '/uploads/projects/signature-global-city-63a/floorplan-type-a-3bhk-pooja.jpg',
      description: 'Living/Dining 21\'0"x11\'4" (6400x3450), Kitchen 13\'2"x6\'7" (4005x2000), Bedrooms 15\'0"x11\'0", 12\'5"x11\'0" & 11\'9"x11\'0", Puja 3\'7"x6\'3", 3 Toilets, Balconies 5\'11" & 3\'11" wide, Lift 1600x1800, 4-Bay Stilt, Basement (Areas 1-3) & Private Terrace.'
    },
    {
      id: 'fp-sg-type-b',
      title: 'Type B (3 BHK + 3T) — Plot 131.06 Sq.M.',
      configurationName: 'Type B — 3 BHK + 3 Toilets',
      bedrooms: 3,
      area: 1250,
      areaUnit: 'sq.ft.',
      imageUrl: '/uploads/projects/signature-global-city-63a/floorplan-type-b-3bhk.jpg',
      description: 'Living/Dining 18\'5"x11\'0" (5600x3370), Kitchen 9\'7"x6\'2" (2925x1870), Bedrooms 12\'5"x11\'2", 11\'1"x11\'2" & 10\'8"x11\'2", 3 Toilets, Balconies 5\'6" & 4\'3" wide, Lift 1600x1800, Stilt Security/Waiting Lounge, Basement & Private Terrace.'
    },
    {
      id: 'fp-sg-type-c',
      title: 'Type C (2 BHK + 2T) — Plot 106.65 Sq.M.',
      configurationName: 'Type C — 2 BHK + 2 Toilets',
      bedrooms: 2,
      area: 1050,
      areaUnit: 'sq.ft.',
      imageUrl: '/uploads/projects/signature-global-city-63a/floorplan-type-c-2bhk.jpg',
      description: 'Living/Dining 17\'9"x10\'0" (5400x3050), Kitchen 9\'4"x6\'0" (2850x1830), Bedrooms 13\'0"x10\'0" & 10\'6"x10\'0", 2 Toilets, Balconies 5\'5" & 2\'11" wide, Lift 1600x1800, Stilt Security/Waiting Lounge (3 bays), Basement & Private Terrace.'
    }
  ],
  highlights: [
    { id: 1, title: 'DDJAY Low-Rise (Stilt + 4 + Basement + Terrace)', description: '5.0125 acres gated township with 72 plots across Tulip, Jasmine, Lotus & Rose blocks, served by 9m & 24m wide roads.' },
    { id: 2, title: 'Hafeez Contractor & Sonali Bhagwati', description: 'Architectural master-planning by Padma Bhushan awardee Hafeez Contractor with interiors styled by Sonali Bhagwati.' },
    { id: 3, title: 'EDGE Green Building Certified', description: 'Operational & embodied energy savings, natural ventilation, reflective roof, water-saving fixtures, and rainwater harvesting.' },
    { id: 4, title: 'Signum Plaza 63A Retail Hub', description: 'Dedicated on-site commercial retail hub integrated right at the township frontage for daily convenience and lifestyle.' },
    { id: 5, title: 'Smart Home & Virtual Concierge', description: 'Home automation provision, FTTH, Video Door Phone, Digital Door Lock, Smart Visitor Management, and EV Charging.' },
    { id: 6, title: 'Opulent Multi-Level Clubhouse', description: 'Fine Dining, VR Zone, Terrace Lounge Bar, Salon, Spa, Resident Doctor, E-Library, Gymnasium & Swimming Pool.' }
  ],
  amenities: [
    { id: 1, name: 'Clubhouse, Fine Dining & Terrace Lounge Bar', category: 'COMMUNITY' },
    { id: 2, name: 'Swimming Pool, Kids Pool & Bubbler Deck', category: 'WELLNESS' },
    { id: 3, name: 'Virtual Reality Zone & E-Library', category: 'COMMUNITY' },
    { id: 4, name: 'Gymnasium & Open-Air Gym', category: 'FITNESS' },
    { id: 5, name: 'Yoga, Aerobics & Wellness Zone', category: 'WELLNESS' },
    { id: 6, name: 'Spa, Salon & Resident Doctor', category: 'WELLNESS' },
    { id: 7, name: 'Basketball Play Court & Multi-Play Lawn', category: 'SPORTS' },
    { id: 8, name: 'Kids Play Area & Indoor Games', category: 'SPORTS' },
    { id: 9, name: 'Reflexology Garden & Fragrance Butterfly Garden', category: 'WELLNESS' },
    { id: 10, name: 'Amphitheater with Pergola & Seating Plaza', category: 'COMMUNITY' },
    { id: 11, name: 'Pets Park & Splash Pool', category: 'COMMUNITY' },
    { id: 12, name: 'Smart Visitor Management, Video Door Phone & Digital Lock', category: 'SECURITY' },
    { id: 13, name: 'EV Charging Stations, FTTH & Wi-Fi Zones', category: 'CONVENIENCE' },
    { id: 14, name: 'Cyber Lounge, Laundromat & Multi-Purpose Hall', category: 'CONVENIENCE' },
    { id: 15, name: 'Rainwater Harvesting & Waste Water Reuse', category: 'ECO_FRIENDLY' },
    { id: 16, name: 'Centralized Water Softener Plant', category: 'CONVENIENCE' }
  ],
  specifications: [
    { id: 1, title: 'Drawing & Dining', category: 'INTERIORS', details: 'Marble flooring; Acrylic Emulsion / Oil Bound Distemper ceiling & wall finish; HVAC VRV (Daikin/Voltas).' },
    { id: 2, title: 'Bedrooms', category: 'INTERIORS', details: 'Laminated wooden flooring in all bedrooms; Acrylic Emulsion walls; UPVC / Aluminium powder-coated glazing (Schüco/Technal, Saint-Gobain/AIS glass).' },
    { id: 3, title: 'Modular Kitchen', category: 'KITCHEN', details: 'Vitrified/ceramic floor tiles, Granite countertop, 600mm ceramic tile dado, ISI CP fittings, SS sink (Jayna/Carysil), Chimney & Hob (Elica/Faber).' },
    { id: 4, title: 'Toilets & Bath', category: 'SANITARY', details: 'Anti-skid ceramic tiles, wall dado up to 4\'/7\'0", grid false ceiling, WC & washbasin by Jaquar/Kohler/Hindware.' },
    { id: 5, title: 'Balconies & Terrace', category: 'STRUCTURAL', details: 'Anti-skid/matt finish ceramic tiles with glass railing on balconies; Brickbat Coba waterproofing treatment on private terrace.' },
    { id: 6, title: 'Doors, Electrical & Brands', category: 'ELECTRICAL', details: 'Hardwood/Red Meranti frames, Dorset/Ozone/Godrej locks, Legrand/Wipro switches, Finolex/Havells/Polycab wires, OTIS/Kone/Schindler lifts, Asian Paints/Dulux/Berger, Kajaria/Varmora/Orientbell tiles.' }
  ],
  connectivity: {
    address: 'Sector 63A, Golf Course Extension Road, Gurugram, Haryana 122002',
    highways: [
      { name: 'Golf Course Extension Road & SPR', detail: 'Direct connectivity via 24m sector road' },
      { name: 'Proposed Metro Station', detail: '1.5 km (~3-4 minutes)' },
      { name: 'HUDA City Centre Metro Station', detail: '8 km via Golf Course Ext. Road' },
      { name: 'Delhi Border & Sohna Road', detail: '20 km to Delhi; swift access to Sohna Road & NH-8' },
      { name: 'IGI Airport (T3)', detail: '25 km (~30 minutes via NH-8 / Golf Course Road)' }
    ],
    nearby: [
      {
        category: 'Schools & Education',
        items: ['Tagore Public School (800 m)', 'The Shriram Millennium School', 'DPS International', 'St. Xavier\'s High School', 'VIBGYOR High School', 'St. Johannes International School']
      },
      {
        category: 'Hospitals & Healthcare',
        items: ['Medanta - The Medicity', 'Artemis Hospital', 'Fortis Memorial Research Institute', 'Max Hospital', 'Paras Hospitals']
      },
      {
        category: 'Retail & Landmarks',
        items: ['Signum Plaza 63A (On-site Retail Hub)', 'Paras Trinity Mall (1.2 km)', 'Grand Hyatt Gurgaon (3.6 km)', 'Capital Cyberspace Sector-59', 'Kadarpur CRPF Camp']
      },
      {
        category: 'Business Corridors',
        items: ['Golf Course Road Financial Hub', 'Sohna Road Commercial Belt', 'Faridabad-Gurugram Road', 'Cyber City Gurugram']
      }
    ]
  },
  whyConsider: [
    'Well connected to Golf Course Ext. Road, SPR & NH-8',
    'EDGE Green Certified with environment-friendly, non-toxic materials',
    'Designed by Padma Bhushan Architect Hafeez Contractor & Sonali Bhagwati',
    'On-site Signum Plaza 63A retail hub & opulent multi-level clubhouse'
  ],
  phases: [
    {
      name: 'Phase 1 — Feb 2023',
      towers: '4 Towers | 2, 3 BHK Independent Floors',
      rera: 'GGM/619/351/2022/94',
      status: 'Ready To Move'
    },
    {
      name: 'Phase 2 — Feb 2025',
      towers: '1 Tower | 2, 3 BHK Independent Floors',
      rera: 'GGM/546/278/2022/21',
      status: 'Under Construction'
    }
  ],
  priceInsights: {
    avgRate: 18400,
    localityRate: 22000,
    localityName: 'Sector 63A Gurgaon',
    oneYearGrowth: '+46.6%',
    threeYearGrowth: '+62.8%',
    localityOneYear: '-2.2%',
    localityThreeYear: '+93.8%',
    startingPriceLabel: 'Starts from ₹2.00 Cr'
  },
  featureRatings: {
    overall: 3.6,
    totalReviews: 4,
    breakdown: [
      { label: 'Construction', score: 3.5 },
      { label: 'Amenities', score: 3.7 },
      { label: 'Management', score: 3.3 },
      { label: 'Connectivity', score: 3.6 },
      { label: 'Green Area', score: 3.5 }
    ]
  },
  developer: {
    name: 'Signatureglobal (India) Limited',
    established: '2014',
    deliveredUnits: '30,000+ Homes',
    description: 'Signatureglobal (India) Limited (CIN: U70100DL2000PLC104787) is a leading BSE & NSE listed real estate developer in Delhi NCR, renowned for DDJAY low-rise luxury floors, EDGE Green Building certifications, and integrated retail hubs like Signum Plaza.'
  }
};

export const SIGNATURE_GLOBAL_TITANIUM_SPR = {
  id: 'signature-global-titanium-spr-sector-71-gurgaon',
  slug: 'signature-global-titanium-spr-sector-71-gurgaon',
  name: 'Signature Global Titanium SPR',
  builderName: 'Signature Global India Limited',
  projectType: 'RESIDENTIAL',
  status: 'UNDER_CONSTRUCTION',
  isFeatured: true,
  reraNumber: 'RC/REP/HARERA/GGM/828/560/2024/55',
  launchDate: '2024',
  possessionDate: 'Mid 2029',
  projectArea: '14.3 Acres',
  totalTowers: '7 High-Rise Towers (40 Floors)',
  totalUnits: '600+ Luxury Condominiums',
  sizeRange: '2780 - 3780 sq.ft.',
  address: 'Sector 71, Southern Peripheral Road (SPR)',
  locality: 'Sector 71',
  city: 'Gurgaon',
  state: 'Haryana',
  pincode: '122004',
  minPrice: 42500000,
  maxPrice: 65000000,
  pricePerSqft: 15287,
  priceType: '₹4.25 Cr - ₹6.50 Cr',
  bookingAmount: '10% on Booking',
  maintenanceCharges: 'As per society handover norms',
  shortDescription: 'Signature Global Titanium SPR in Sector 71, Gurgaon offers ultra-luxury 3.5 & 4.5 BHK residences with 7-star club amenities and sky terraces on SPR.',
  description: 'Signature Global Titanium SPR is an ultra-luxury high-rise residential development located in Sector 71, right on the Southern Peripheral Road (SPR), Gurugram.\n\nSpread across 14.3 acres, this landmark community features iconic 40-storey residential towers designed by world-renowned Singapore-based landscape architects and master planners. Offering expansive 3.5 BHK and 4.5 BHK condominiums with private elevators, lagoon pools, sky recreation decks, and unobstructed views of the Aravallis.',
  coverImageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
  configurationNames: ['3.5 BHK', '4.5 BHK'],
  images: [
    { id: 1, imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80', caption: 'High-Rise Architectural Elevation' },
    { id: 2, imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80', caption: 'Sky Lounge & Grand Balcony' }
  ],
  galleryImages: [
    { id: 1, imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80', caption: 'High-Rise Architectural Elevation' },
    { id: 2, imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80', caption: 'Sky Lounge & Grand Balcony' }
  ],
  configurations: [
    {
      id: 'cfg-sg-titanium-35bhk',
      name: '3.5 BHK Luxury Residence',
      bedrooms: 3,
      bathrooms: 4,
      area: 2780,
      areaUnit: 'sq.ft.',
      price: 42500000,
      availabilityStatus: 'Available',
      description: '3.5 BHK ultra-luxury condominium with private lift lobby, servant quarter, and wrap-around viewing decks.'
    },
    {
      id: 'cfg-sg-titanium-45bhk',
      name: '4.5 BHK Sky Suite',
      bedrooms: 4,
      bathrooms: 5,
      area: 3780,
      areaUnit: 'sq.ft.',
      price: 65000000,
      availabilityStatus: 'Exclusive',
      description: '4.5 BHK palatial residence with double height living spaces, panoramic Aravalli views, and private plunge pool options.'
    }
  ],
  floorPlans: [
    {
      id: 'fp-sg-tit-35',
      title: '3.5 BHK Architectural Layout',
      configurationName: '3.5 BHK Luxury Residence',
      area: 2780,
      areaUnit: 'sq.ft.',
      imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      description: 'Private Foyer, Grand Living/Dining (16x28 ft), Master Suite (15x20 ft), 2 Guest Bedrooms, Study, 4 Baths, Kitchen, Utility, 3 Balconies'
    }
  ],
  highlights: [
    { id: 1, title: 'Iconic 40-Storey High-Rise', description: 'Architectural landmark soaring above SPR with panoramic horizon views.' },
    { id: 2, title: '7-Star Luxury Clubhouse', description: 'Over 100,000 sq.ft. of curated lifestyle, heated indoor pool, spa, and fine dining.' },
    { id: 3, title: 'Direct SPR Signal-Free Access', description: 'Zero traffic lights connecting directly to Cyber City and NH-48.' }
  ],
  amenities: [
    { id: 1, name: 'Lagoon Swimming Pool', category: 'RECREATION' },
    { id: 2, name: '100,000 sq.ft. Clubhouse', category: 'COMMUNITY' },
    { id: 3, name: 'Olympic Gym & Wellness Spa', category: 'FITNESS' },
    { id: 4, name: 'Sky Observatory Deck', category: 'RECREATION' },
    { id: 5, name: '5-Tier Security & Biometrics', category: 'SECURITY' }
  ],
  specifications: [
    { id: 1, title: 'Structure', category: 'STRUCTURAL', details: 'Earthquake resistant RCC framed structure certified for seismic zone safety.' },
    { id: 2, title: 'Flooring', category: 'INTERIORS', details: 'Imported Italian marble in living and dining; engineered wooden flooring in all suites.' }
  ],
  connectivity: {
    address: 'Sector 71, Southern Peripheral Road (SPR), Gurugram, Haryana',
    highways: [
      { name: 'Southern Peripheral Road (SPR)', detail: 'Direct access from project entrance' },
      { name: 'Sohna Elevated Highway / NH-48', detail: '3 minutes drive' }
    ],
    nearby: [
      { category: 'Schools', items: ['St. Xavier’s High School (4 km)', 'DPS International (5 km)'] },
      { category: 'Hospitals', items: ['Medanta The Medicity (6 km)', 'Artemis Hospital (8 km)'] }
    ]
  },
  developer: {
    name: 'Signature Global India Limited',
    established: '2014',
    deliveredUnits: '30,000+ Homes',
    description: 'Signature Global India Limited is a leading BSE & NSE listed real estate development company in India with a dominant market share in Delhi NCR.'
  }
};

export const FEATURED_PROJECTS = [
  CONSCIENT_PARQ,
  SIGNATURE_GLOBAL_CITY_63A,
  SIGNATURE_GLOBAL_TITANIUM_SPR,
];
