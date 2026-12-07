/**
 * Comprehensive Developer & Builder Portfolios Dataset
 * Modeled after institutional real estate portal standards (e.g. 99acres Builder Profiles).
 * Captures corporate profiles, track records, RERA credentials, awards, and complete project portfolios.
 */

export const DEVELOPERS_DATA = [
  {
    id: 'signature',
    slug: 'signature-global-india-limited',
    aliases: ['signature-global', 'signature', 'signature-global-developers'],
    name: 'Signature Global India Limited',
    shortName: 'Signature Global',
    logo: '/developers/signature.svg',
    tagline: 'BSE & NSE Listed | India’s Leading Edge-Certified Real Estate Developer',
    established: '2014',
    headquarters: 'Gurugram, Haryana',
    stockTicker: 'NSE: SIGNATURE | BSE: 543990',
    stats: {
      totalProjects: '40+',
      deliveredHomes: '30,000+',
      deliveredArea: '19+ Million sq.ft.',
      happyCustomers: '45,000+',
      ongoingProjects: '15+',
      citiesCount: '4 Cities (Gurugram, Sohna, Karnal, Delhi NCR)'
    },
    highlights: [
      'BSE & NSE Publicly Listed Real Estate Enterprise with Strong Corporate Governance',
      'Dominant Market Share in Gurugram & Delhi NCR Affordable, Mid-Housing & Luxury Floors',
      'Pioneered Haryana Government’s Deen Dayal Jan Awas Yojana (DDJAY) Low-Rise Formats',
      'EDGE (Excellence in Design for Greater Efficiencies) Green Building Certified Homes',
      'World-Class Master Planning in collaboration with Padma Bhushan Architect Hafeez Contractor',
      'Fast-Paced High Quality Execution with Advanced Aluform / Mivan Shuttering Technology'
    ],
    about: [
      'Signature Global India Limited is one of India’s fastest-growing and largest real estate development companies, holding a commanding market share in Delhi NCR. Listed on both the Bombay Stock Exchange (BSE) and National Stock Exchange (NSE), the brand has redefined urban living by delivering value-accredited homes backed by world-class infrastructure.',
      'Founded in 2014, Signature Global commenced its journey with affordable housing and rapidly expanded into mid-housing, independent luxury floors under DDJAY, and landmark high-rise luxury developments across Golf Course Extension Road, Southern Peripheral Road (SPR), and Dwarka Expressway.',
      'Signature Global places immense focus on sustainable development. Every residential community is an EDGE-certified Green Building, optimizing energy conservation, solar harvesting, and rainwater management. With over 30,000 homes delivered and 19+ million sq.ft. developed, Signature Global represents a hallmark of punctuality, construction quality, and customer satisfaction.'
    ],
    awards: [
      'Best Developer of the Year – Affordable & Mid Housing (National Real Estate Awards)',
      'Green Building Developer of the Year (EDGE Certification Council)',
      'Most Trusted Real Estate Brand (Delhi NCR Realty Summit)',
      'Fastest Execution Milestone Award for Housing Delivery'
    ],
    operatingCorridors: [
      'Golf Course Extension Road (Sector 63A, 62)',
      'Southern Peripheral Road - SPR (Sector 71, 79B)',
      'Dwarka Expressway Corridor (Sector 37D, 88A)',
      'New Gurugram Corridor (Sector 92, 93, 95)',
      'Sohna Elevated Corridor / South of Gurgaon (Sector 36)'
    ],
    faqs: [
      {
        q: 'Is Signature Global India Limited a publicly listed company?',
        a: 'Yes, Signature Global India Limited is publicly listed on both the National Stock Exchange (NSE: SIGNATURE) and the Bombay Stock Exchange (BSE: 543990), adhering to stringent statutory reporting, transparent disclosures, and SEBI compliance.'
      },
      {
        q: 'Are all Signature Global projects registered under Haryana RERA?',
        a: 'Yes, 100% of Signature Global residential and commercial developments are formally registered under the Haryana Real Estate Regulatory Authority (HARERA). Clear RERA numbers, approved layout sanction plans, and escrow bank accounts are provided for every project.'
      },
      {
        q: 'What types of projects does Signature Global develop?',
        a: 'Signature Global develops premium Stilt + 4 independent low-rise floors (under DDJAY), high-rise luxury apartments, high-street retail shopping complexes (Signum brand), and integrated plotted townships.'
      },
      {
        q: 'Who are the chief architects and designers for Signature Global projects?',
        a: 'Signature Global frequently collaborates with India’s foremost master planners, including Padma Bhushan awardee Hafeez Contractor, alongside interior design maestro Sonali Bhagwati and renowned landscape consultants.'
      },
      {
        q: 'How can I schedule a site visit or consult on Signature Global projects?',
        a: 'You can connect directly with Keystone Realty Advisor’s dedicated desk at +91 11 4563 6766 or WhatsApp at +91 9911956274 to book an accompanied VIP site tour, inspect show apartments, and receive developer-direct pricing.'
      }
    ],
    projects: [
      {
        id: 'signature-global-city-63a-sector-63a-gurgaon',
        slug: 'signature-global-city-63a-sector-63a-gurgaon',
        name: 'Signature Global City 63A',
        locality: 'Sector 63A, Golf Course Extension Road',
        city: 'Gurgaon',
        status: 'READY_TO_MOVE',
        statusLabel: 'Ready to Move',
        projectType: 'RESIDENTIAL',
        propertyTypeLabel: 'Luxury Independent Floors',
        priceType: '₹2.00 Cr - ₹2.55 Cr',
        minPrice: 20000000,
        maxPrice: 25500000,
        configurations: ['Type C: 2 BHK + 2T', 'Type B: 3 BHK + 3T', 'Type A: 3 BHK + 3T + Pooja'],
        coverImageUrl: '/uploads/projects/signature-global-city-63a/aerial-master-plan.jpg',
        reraNumber: 'RC/REP/HARERA/GGM/619/351/2022/94 & RC/REP/HARERA/GGM/546/278/2022/21',
        possessionDate: 'Ready to Move',
        highlights: ['5.0125 Acres DDJAY Stilt+4 Floors', 'Hafeez Contractor & Sonali Bhagwati', 'EDGE Certified Green Building', 'Signum Plaza 63A Retail Hub']
      },
      {
        id: 'signature-global-titanium-spr-sector-71-gurgaon',
        slug: 'signature-global-titanium-spr-sector-71-gurgaon',
        name: 'Signature Global Titanium SPR',
        locality: 'Sector 71, Southern Peripheral Road (SPR)',
        city: 'Gurgaon',
        status: 'UNDER_CONSTRUCTION',
        statusLabel: 'Under Construction',
        projectType: 'RESIDENTIAL',
        propertyTypeLabel: 'Ultra-Luxury High-Rise',
        priceType: '₹4.25 Cr - ₹6.50 Cr',
        minPrice: 42500000,
        maxPrice: 65000000,
        configurations: ['3.5 BHK Luxury Residences', '4.5 BHK Sky Penthouses'],
        coverImageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
        reraNumber: 'RC/REP/HARERA/GGM/828/560/2024/55',
        possessionDate: 'Mid 2029',
        highlights: ['Iconic 40-Storey towers', 'Sky terrace observatory', '7-Star luxury club', 'Direct SPR signal-free access']
      },
      {
        id: 'signature-global-deluxe-dxp-sector-37d-gurgaon',
        slug: 'signature-global-deluxe-dxp-sector-37d-gurgaon',
        name: 'Signature Global De Luxe DXP',
        locality: 'Sector 37D, Gurgaon',
        city: 'Gurgaon',
        status: 'UNDER_CONSTRUCTION',
        statusLabel: 'Ongoing',
        projectType: 'RESIDENTIAL',
        propertyTypeLabel: '3, 4 BHK Apartment',
        priceType: '₹ 4.07 - 7.43 Cr',
        minPrice: 40700000,
        maxPrice: 74300000,
        configurations: ['3, 4 BHK Apartment in Sector 37D, Gurgaon'],
        coverImageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
        reraNumber: 'RC/REP/HARERA/GGM/796/528/2024/23',
        possessionDate: 'Possession from Mar 2031',
        highlights: ['Bang on Dwarka Expressway', '80,000 sq.ft. mega clubhouse', 'Triple height grand entrance lobbies', 'IGBC Gold rated']
      },
      {
        id: 'signature-global-city-93-sector-93-gurgaon',
        slug: 'signature-global-city-93-sector-93-gurgaon',
        name: 'Signature Global City 93',
        locality: 'Sector 93, Gurgaon',
        city: 'Gurgaon',
        status: 'UNDER_CONSTRUCTION',
        statusLabel: 'Ongoing',
        projectType: 'RESIDENTIAL',
        propertyTypeLabel: '2, 3 BHK Independent Floor',
        priceType: '₹ 1.32 - 2.06 Cr',
        minPrice: 13200000,
        maxPrice: 20600000,
        configurations: ['2, 3 BHK Independent Floor in Sector 93, Gurgaon'],
        coverImageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
        reraNumber: 'RC/REP/HARERA/GGM/690/422/2023/34',
        possessionDate: 'Possession from Nov 2027',
        highlights: ['Gated DDJAY township', 'Dedicated basement storage', 'Private stilt parking', '5 mins from NH-48']
      },
      {
        id: 'signature-global-infinity-sector-36-sohna',
        slug: 'signature-global-infinity-sector-36-sohna',
        name: 'Signature Global Infinity',
        locality: 'Sector 36 Sohna, Gurgaon',
        city: 'Gurgaon',
        status: 'UNDER_CONSTRUCTION',
        statusLabel: 'Ongoing',
        projectType: 'COMMERCIAL',
        propertyTypeLabel: 'Shop',
        priceType: '₹ 37.2 L - 2.11 Cr',
        minPrice: 3720000,
        maxPrice: 21100000,
        configurations: ['Shop in Sector 36 Sohna, Gurgaon'],
        coverImageUrl: 'https://images.unsplash.com/photo-1541888946425-d0fbb186156a?auto=format&fit=crop&w=1200&q=80',
        reraNumber: 'RC/REP/HARERA/GGM/722/454/2023/66',
        possessionDate: 'Possession from Feb 2027',
        highlights: ['Prime frontage on Sohna Elevated Road', 'Adjoining Signature Global Park', 'Modern glass facade', 'High rental yield potential']
      },
      {
        id: 'signature-global-the-millennia-4-sector-37d-gurgaon',
        slug: 'signature-global-the-millennia-4-sector-37d-gurgaon',
        name: 'Signature Global The Millennia 4',
        locality: 'Sector 37D, Gurgaon',
        city: 'Gurgaon',
        status: 'UNDER_CONSTRUCTION',
        statusLabel: 'Ongoing',
        projectType: 'RESIDENTIAL',
        propertyTypeLabel: '2 BHK Apartment',
        priceType: '₹ 71.45 - 73.57 L',
        minPrice: 7145000,
        maxPrice: 7357000,
        configurations: ['2 BHK Apartment in Sector 37D, Gurgaon'],
        coverImageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
        reraNumber: 'RC/REP/HARERA/GGM/550/282/2022/25',
        possessionDate: 'Under Construction',
        highlights: ['Strategically located off Dwarka Expressway', 'State-of-the-art clubhouse', 'EDGE Green Building certification', 'Near upcoming metro corridor']
      },
      {
        id: 'signature-global-park-sector-36-sohna',
        slug: 'signature-global-park-sector-36-sohna',
        name: 'Signature Global Park 4 & 5',
        locality: 'Sector 36, Sohna',
        city: 'Gurgaon',
        status: 'READY_TO_MOVE',
        statusLabel: 'Delivered',
        projectType: 'RESIDENTIAL',
        propertyTypeLabel: '2, 3 BHK Independent Floor',
        priceType: '₹ 85 L - 1.25 Cr',
        minPrice: 8500000,
        maxPrice: 12500000,
        configurations: ['2 BHK Independent Floors', '3 BHK Independent Floors'],
        coverImageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
        reraNumber: 'RC/REP/HARERA/GGM/382/114/2019/76',
        possessionDate: 'Ready to Move',
        highlights: ['Aravalli hill views', '25+ open-air amenities', '15 mins via Sohna Elevated Expressway', 'Family-ready community']
      },
      {
        id: 'signature-global-signum-63a-sector-63a-gurgaon',
        slug: 'signature-global-signum-63a-sector-63a-gurgaon',
        name: 'Signature Global Signum 63A',
        locality: 'Sector 63A, Golf Course Extension Road',
        city: 'Gurgaon',
        status: 'READY_TO_MOVE',
        statusLabel: 'Ready for Fitouts',
        projectType: 'COMMERCIAL',
        propertyTypeLabel: 'High Street Retail & SCO',
        priceType: '₹65 Lakh - ₹1.80 Cr',
        minPrice: 6500000,
        maxPrice: 18000000,
        configurations: ['Retail Ground Shops', 'Double Height First Floor Units'],
        coverImageUrl: 'https://images.unsplash.com/photo-1541888946425-d0fbb186156a?auto=format&fit=crop&w=1200&q=80',
        reraNumber: 'RC/REP/HARERA/GGM/620/352/2022/95',
        possessionDate: 'Ready for Possession',
        highlights: ['High footfall catchment of 10,000+ families', 'Zero maintenance open format', 'Double height storefronts', 'High rental yields']
      }
    ]
  },
  {
    id: 'conscient',
    slug: 'conscient-infrastructures',
    aliases: ['conscient', 'conscient-infrastructure', 'conscient-parq'],
    name: 'Conscient Infrastructures',
    shortName: 'Conscient',
    logo: '/developers/conscient.svg',
    tagline: '4 Decades of Architectural Excellence | 12,000+ Homes Delivered',
    established: '1980s',
    headquarters: 'Gurugram, Haryana',
    stockTicker: 'Privately Held Institutional Developer',
    stats: {
      totalProjects: '25+',
      deliveredHomes: '12,000+',
      deliveredArea: '15+ Million sq.ft.',
      happyCustomers: '15,000+',
      ongoingProjects: '6+',
      citiesCount: 'Delhi NCR, Dehradun, Goa'
    },
    highlights: [
      'Over 40 Years of Unblemished Delivery History in Luxury Real Estate',
      'Pioneer of Joint Venture Luxury Developments with Global Real Estate Giant Hines',
      'Ultra Low-Density Master Planning with Emphasis on Open Greens & Protected Forests',
      'IGBC Platinum Green Certified Living with Cutting-Edge Thermal & Acoustic Insulation',
      'Institutional Governance Standards with Zero Compromise on Structural Safety'
    ],
    about: [
      'At Conscient, we believe that real estate development is not just about brick and mortar — it is an art of designing sustainable lifestyles that elevate everyday living.',
      'Over four decades, Conscient Infrastructures has earned an unimpeachable reputation for engineering excellence, design finesse, and timely handover. Having delivered more than 12,000 homes across Delhi NCR, Haryana, and beyond, Conscient continues to set benchmarks in luxury residential condominiums and commercial landmarks.',
      'Flagship collaborations like Elevate in Sector 59 with Hines (USA) and the newly launched Conscient Parq in Sector 80 exemplify the group’s focus on nature-infused luxury, low density, and high capital appreciation.'
    ],
    awards: [
      'Luxury Project of the Year for Conscient Hines Elevate',
      'Excellence in Construction Quality (National Realty Awards)',
      'Best Thematic Living Environment Award'
    ],
    operatingCorridors: [
      'New Gurugram Corridor (Sector 80)',
      'Golf Course Extension Road (Sector 59)',
      'Dwarka Expressway Corridor (Sector 102, 109)'
    ],
    faqs: [
      {
        q: 'What is Conscient Infrastructures’ delivery track record?',
        a: 'Conscient has successfully delivered over 12,000 luxury homes and commercial spaces across more than 4 decades, establishing itself as one of North India’s most trusted private real estate developers.'
      },
      {
        q: 'What are the standout luxury projects developed by Conscient in Gurgaon?',
        a: 'Major landmarks include Conscient Parq (Sector 80), Elevate in partnership with Hines (Sector 59), Heritage Max (Sector 102), and Conscient One (Sector 109).'
      },
      {
        q: 'Is Conscient Parq RERA registered?',
        a: 'Yes, Conscient Parq holds full RERA clearance under Haryana RERA registration number GGM/818/550/2024/45.'
      }
    ],
    projects: [
      {
        id: 'conscient-parq-sector-80-gurgaon',
        slug: 'conscient-parq-sector-80-gurgaon',
        name: 'Conscient Parq',
        locality: 'Sector 80, New Gurgaon',
        city: 'Gurgaon',
        status: 'UNDER_CONSTRUCTION',
        statusLabel: 'Under Construction',
        projectType: 'RESIDENTIAL',
        propertyTypeLabel: 'Luxury High-Rise Condominiums',
        priceType: '₹3.40 Cr - ₹4.91 Cr',
        minPrice: 34000000,
        maxPrice: 49100000,
        configurations: ['3 BHK Luxury Apartments', '4 BHK Ultra-Luxury Penthouses'],
        coverImageUrl: '/uploads/projects/conscient-parq-cover.jpg',
        reraNumber: 'GGM/818/550/2024/45',
        possessionDate: 'February 2030',
        highlights: ['50,000 sq.ft. Clubhouse', '5.6 Acres total land', 'Karma Lake & Aravalli views', '4 Towers, 40 Floors']
      },
      {
        id: 'conscient-elevate-sector-59-gurgaon',
        slug: 'conscient-elevate-sector-59-gurgaon',
        name: 'Conscient Hines Elevate',
        locality: 'Sector 59, Golf Course Extension Road',
        city: 'Gurgaon',
        status: 'READY_TO_MOVE',
        statusLabel: 'Ready to Move',
        projectType: 'RESIDENTIAL',
        propertyTypeLabel: 'Ultra-Luxury High-Rise',
        priceType: '₹4.50 Cr - ₹7.20 Cr',
        minPrice: 45000000,
        maxPrice: 72000000,
        configurations: ['3 BHK Luxury Residences', '4 BHK Grand Residences'],
        coverImageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
        reraNumber: 'RC/REP/HARERA/GGM/323/55/2019/17',
        possessionDate: 'Ready to Move',
        highlights: ['Joint venture with Hines USA', 'Vehicular-free surface', 'Private elevators', 'Lush central water spine']
      },
      {
        id: 'conscient-heritage-max-sector-102-gurgaon',
        slug: 'conscient-heritage-max-sector-102-gurgaon',
        name: 'Conscient Heritage Max',
        locality: 'Sector 102, Dwarka Expressway',
        city: 'Gurgaon',
        status: 'READY_TO_MOVE',
        statusLabel: 'Ready to Move',
        projectType: 'RESIDENTIAL',
        propertyTypeLabel: 'Sports-Themed Living',
        priceType: '₹2.20 Cr - ₹3.50 Cr',
        minPrice: 22000000,
        maxPrice: 35000000,
        configurations: ['3 BHK + Servant', '4 BHK + Servant'],
        coverImageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
        reraNumber: 'HRERA Registered',
        possessionDate: 'Ready to Move',
        highlights: ['Sports-centric amenities', 'Floodlit tennis & football', 'Double height lobbies', 'Quick access to IGI Airport']
      }
    ]
  },
  {
    id: 'dlf',
    slug: 'dlf-limited',
    aliases: ['dlf'],
    name: 'DLF Limited',
    shortName: 'DLF',
    logo: '/developers/dlf.svg',
    tagline: '75+ Years of Nation Building | India’s Largest Real Estate Developer',
    established: '1946',
    headquarters: 'Gurugram, Haryana',
    stockTicker: 'NSE: DLF | BSE: 532868',
    stats: {
      totalProjects: '150+',
      deliveredHomes: '150,000+',
      deliveredArea: '330+ Million sq.ft.',
      happyCustomers: '200,000+',
      ongoingProjects: '20+',
      citiesCount: '15+ Cities across India'
    },
    highlights: [
      'Over 7 Decades of Legacy Shaping modern Gurugram and Cyber City',
      'Creators of Super-Luxury Benchmarks: The Camellias, The Magnolias & The Aralias',
      'Publicly Traded Pioneer with World-Renowned Financial Discipline'
    ],
    about: [
      'DLF has over 75 years of track record in sustained customer delight and urban planning. From residential communities to world-famous IT SEZs like DLF Cyber City, DLF is the architectural backbone of Gurugram.'
    ],
    awards: ['Lifetime Achievement in Real Estate Development', 'Best Super-Luxury Development in Asia'],
    operatingCorridors: ['Golf Course Road (DLF5)', 'Cyber City', 'Southern Peripheral Road (Sector 76/77)'],
    faqs: [
      {
        q: 'What are DLF’s most celebrated residential projects in Gurgaon?',
        a: 'DLF5 on Golf Course Road hosts India’s most elite luxury residential communities, including The Camellias, The Magnolias, The Aralias, and the recent DLF Privana on SPR.'
      }
    ],
    projects: [
      {
        id: 'dlf-privana-sector-76-gurgaon',
        slug: 'dlf-privana-sector-76-gurgaon',
        name: 'DLF Privana',
        locality: 'Sector 76-77, SPR',
        city: 'Gurgaon',
        status: 'UNDER_CONSTRUCTION',
        statusLabel: 'Under Construction',
        projectType: 'RESIDENTIAL',
        propertyTypeLabel: 'Ultra-Luxury High-Rise',
        priceType: '₹6.50 Cr - ₹11.00 Cr',
        minPrice: 65000000,
        maxPrice: 110000000,
        configurations: ['4 BHK Luxury Residences', 'Penthouses'],
        coverImageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
        reraNumber: 'RC/REP/HARERA/GGM/772/504/2023/116',
        possessionDate: '2028',
        highlights: ['115 Acres integrated ecosystem', 'Aravalli green views', 'World-class clubhouse']
      }
    ]
  },
  {
    id: 'godrej',
    slug: 'godrej-properties',
    aliases: ['godrej'],
    name: 'Godrej Properties Limited',
    shortName: 'Godrej Properties',
    logo: '/developers/godrej.svg',
    tagline: '127-Year Legacy of Trust & Excellence | Godrej Group',
    established: '1990',
    headquarters: 'Mumbai / Delhi NCR',
    stockTicker: 'NSE: GODREJPROP | BSE: 533150',
    stats: {
      totalProjects: '90+',
      deliveredHomes: '40,000+',
      deliveredArea: '200+ Million sq.ft.',
      happyCustomers: '50,000+',
      ongoingProjects: '30+',
      citiesCount: '12 Key Metros'
    },
    highlights: [
      'Backed by 127-year Godrej Group heritage of integrity, trust and customer faith',
      'National leader in IGBC/GRIHA green building designs'
    ],
    about: [
      'Godrej Properties brings the Godrej Group philosophy of innovation, sustainability, and excellence to the real estate industry, consistently delivering landmark developments in Delhi NCR.'
    ],
    awards: ['Most Reliable Real Estate Brand', 'Green Developer of the Year'],
    operatingCorridors: ['Golf Course Extension Road', 'Dwarka Expressway', 'New Gurugram'],
    faqs: [
      {
        q: 'What are top Godrej projects in Gurugram?',
        a: 'Godrej Aristocrat in Sector 49, Godrej Zenith in Sector 89, and Godrej Miraya in Sector 43 are among the top recent developments.'
      }
    ],
    projects: [
      {
        id: 'godrej-aristocrat-sector-49-gurgaon',
        slug: 'godrej-aristocrat-sector-49-gurgaon',
        name: 'Godrej Aristocrat',
        locality: 'Sector 49, Golf Course Extension Road',
        city: 'Gurgaon',
        status: 'UNDER_CONSTRUCTION',
        statusLabel: 'Under Construction',
        projectType: 'RESIDENTIAL',
        propertyTypeLabel: 'Luxury Forest-Themed Residences',
        priceType: '₹4.00 Cr - ₹6.20 Cr',
        minPrice: 40000000,
        maxPrice: 62000000,
        configurations: ['3 & 4 BHK Luxury Apartments'],
        coverImageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
        reraNumber: 'RC/REP/HARERA/GGM/767/499/2023/111',
        possessionDate: '2028',
        highlights: ['Forest trail living', 'Private clubhouse', 'Near St. Xavier’s School']
      }
    ]
  },
  {
    id: 'elan',
    slug: 'elan-group',
    aliases: ['elan'],
    name: 'Elan Group',
    shortName: 'Elan',
    logo: '/developers/elan.svg',
    tagline: 'Building the Future of Luxury Living & High Street Retail',
    established: '2013',
    headquarters: 'Gurugram, Haryana',
    stockTicker: 'Privately Held Growth Enterprise',
    stats: {
      totalProjects: '12+',
      deliveredHomes: '5,000+',
      deliveredArea: '10+ Million sq.ft.',
      happyCustomers: '10,000+',
      ongoingProjects: '5+',
      citiesCount: 'Gurugram'
    },
    highlights: [
      'Known for creating experiential commercial retail landmarks across Gurgaon',
      'Pioneered ultra-luxury residential with Elan The Presidential in Sector 106'
    ],
    about: [
      'Elan Group is a marquee developer known for revolutionizing retail spaces with concepts like Elan Mercado, Elan Town Centre, and entering super-luxury residences with Elan The Presidential.'
    ],
    awards: ['Fastest Growing Realty Brand', 'Retail Landmark of the Year'],
    operatingCorridors: ['Dwarka Expressway', 'Golf Course Extension Road'],
    faqs: [
      {
        q: 'What is Elan Group known for?',
        a: 'Elan is renowned for state-of-the-art commercial malls, high-street retail, and luxury residential projects like The Presidential on Dwarka Expressway.'
      }
    ],
    projects: [
      {
        id: 'elan-the-presidential-sector-106-gurgaon',
        slug: 'elan-the-presidential-sector-106-gurgaon',
        name: 'Elan The Presidential',
        locality: 'Sector 106, Dwarka Expressway',
        city: 'Gurgaon',
        status: 'UNDER_CONSTRUCTION',
        statusLabel: 'Under Construction',
        projectType: 'RESIDENTIAL',
        propertyTypeLabel: 'Ultra-Luxury High-Rise',
        priceType: '₹4.50 Cr - ₹8.50 Cr',
        minPrice: 45000000,
        maxPrice: 85000000,
        configurations: ['3, 4 & 5 BHK Presidential Suites'],
        coverImageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
        reraNumber: 'RC/REP/HARERA/GGM/641/373/2022/116',
        possessionDate: '2028',
        highlights: ['Horseshoe master plan', 'Olympic length pool', 'Direct Delhi border connectivity']
      }
    ]
  },
  {
    id: 'm3m',
    slug: 'm3m-india',
    aliases: ['m3m'],
    name: 'M3M India Private Limited',
    shortName: 'M3M India',
    logo: '/developers/m3m.svg',
    tagline: 'Magnificence in the Trinity of Men, Material & Money',
    established: '2010',
    headquarters: 'Gurugram, Haryana',
    stockTicker: 'Privately Held Realty Conglomerate',
    stats: {
      totalProjects: '50+',
      deliveredHomes: '20,000+',
      deliveredArea: '30+ Million sq.ft.',
      happyCustomers: '30,000+',
      ongoingProjects: '18+',
      citiesCount: 'Gurugram, Noida, Panipat'
    },
    highlights: [
      'Dominant land bank and landmark projects along Golf Course Ext Road & SPR',
      'Developers of iconic M3M Golfestate, M3M Urbana, and Trump Tower Delhi NCR'
    ],
    about: [
      'M3M India is synonymous with speed, scale, and luxury. Renowned for transformative commercial corridors and lavish golf-living projects.'
    ],
    awards: ['Developer of the Year (Commercial & Residential)'],
    operatingCorridors: ['Golf Course Extension Road', 'Southern Peripheral Road', 'Dwarka Expressway'],
    faqs: [
      {
        q: 'What are popular M3M projects in Gurgaon?',
        a: 'M3M Golfestate (Sector 65), M3M Crown (Sector 111), and M3M Altitude (Sector 65) are top residential benchmarks.'
      }
    ],
    projects: [
      {
        id: 'm3m-golfestate-sector-65-gurgaon',
        slug: 'm3m-golfestate-sector-65-gurgaon',
        name: 'M3M Golfestate',
        locality: 'Sector 65, Golf Course Extension Road',
        city: 'Gurgaon',
        status: 'READY_TO_MOVE',
        statusLabel: 'Ready to Move',
        projectType: 'RESIDENTIAL',
        propertyTypeLabel: 'Luxury Golf Residences',
        priceType: '₹5.50 Cr - ₹12.00 Cr',
        minPrice: 55000000,
        maxPrice: 120000000,
        configurations: ['3, 4 & 5 BHK Golf Suites'],
        coverImageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
        reraNumber: 'HARERA Registered',
        possessionDate: 'Ready to Move',
        highlights: ['9-Hole reversible golf course', 'Concierge services', 'Sector 65 prime hub']
      }
    ]
  },
  {
    id: 'smartworld',
    slug: 'smart-world-developers',
    aliases: ['smartworld', 'smart-world'],
    name: 'Smart World Developers',
    shortName: 'Smart World',
    logo: '/developers/smartworld.svg',
    tagline: 'Next-Gen Living | Customer Centricity & Modern Urban Architecture',
    established: '2021',
    headquarters: 'Gurugram, Haryana',
    stockTicker: 'Next-Gen Institutional Developer',
    stats: {
      totalProjects: '8+',
      deliveredHomes: '4,000+',
      deliveredArea: '8+ Million sq.ft.',
      happyCustomers: '7,000+',
      ongoingProjects: '5+',
      citiesCount: 'Gurugram, Delhi NCR'
    },
    highlights: [
      'Tech-enabled smart living spaces designed for modern millennial homebuyers',
      'Rapid construction and prompt milestones across prime sectors'
    ],
    about: [
      'Smart World Developers focuses on creating future-ready communities with world-class amenities, digitised living, and transparent consumer value.'
    ],
    awards: ['Emerging Developer of the Year'],
    operatingCorridors: ['Golf Course Extension Road', 'Dwarka Expressway'],
    faqs: [
      {
        q: 'What are key projects by Smart World in Gurgaon?',
        a: 'Smart World The Edition (Sector 66) and Smart World One DXP (Sector 113) on Dwarka Expressway.'
      }
    ],
    projects: [
      {
        id: 'smart-world-the-edition-sector-66-gurgaon',
        slug: 'smart-world-the-edition-sector-66-gurgaon',
        name: 'Smart World The Edition',
        locality: 'Sector 66, Golf Course Extension Road',
        city: 'Gurgaon',
        status: 'UNDER_CONSTRUCTION',
        statusLabel: 'Under Construction',
        projectType: 'RESIDENTIAL',
        propertyTypeLabel: 'Luxury Residences',
        priceType: '₹3.80 Cr - ₹6.50 Cr',
        minPrice: 38000000,
        maxPrice: 65000000,
        configurations: ['3.5 & 4.5 BHK Luxury Apartments'],
        coverImageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
        reraNumber: 'RC/REP/HARERA/GGM/783/515/2024/10',
        possessionDate: '2028',
        highlights: ['Marina bay inspired rooftop pool', 'Private decks', 'Opposite Golf Course Ext Rd']
      }
    ]
  },
  {
    id: 'emaar',
    slug: 'emaar-india',
    aliases: ['emaar', 'emaar-properties', 'emaar-mfg', 'emaar-group'],
    name: 'Emaar India',
    shortName: 'Emaar',
    logo: '/developers/emaar.svg',
    tagline: 'Global Luxury Icon | Master Developer of World-Class Master Communities',
    established: '1997',
    headquarters: 'Gurugram, Haryana & Dubai, UAE',
    stockTicker: 'Dubai DFM: EMAAR (Parent Group)',
    stats: {
      totalProjects: '25+',
      deliveredHomes: '14,000+',
      deliveredArea: '12+ Million sq.ft.',
      happyCustomers: '22,000+',
      ongoingProjects: '6+',
      citiesCount: 'Delhi NCR, Mohali, Lucknow, Indore, Jaipur'
    },
    highlights: [
      'Pioneer of integrated master-planned communities across Gurugram prime corridors',
      'Global standards of construction with iconic Burj Khalifa heritage pedigree',
      'Benchmark developments along Golf Course Extension Road and Southern Peripheral Road',
      'Expansive landscaped clubhouses and sustainable low-density master planning'
    ],
    about: [
      'Emaar India carries forward the global heritage of Emaar Properties PJSC, one of the world’s most admired real estate developers. Known globally for shaping the skyline of Dubai with marvels like Burj Khalifa and Dubai Mall, Emaar has developed iconic luxury addresses in India since 2005.',
      'In Gurugram, Emaar communities along Golf Course Extension Road and Sector 62/65 represent the gold standard of luxury high-rise living with world-class security, manicured gardens, and bespoke clubhouses.'
    ],
    awards: [
      'Iconic Master Developer of the Year (Global Luxury Realty Awards)',
      'Best Luxury Community Architecture (Realty Plus Conclave)'
    ],
    operatingCorridors: ['Golf Course Extension Road (Sector 62, 65, 66)', 'Southern Peripheral Road (Sector 77)'],
    faqs: [
      {
        q: 'What are key projects by Emaar India in Gurgaon?',
        a: 'Emaar Urban Oasis (Sector 62), Emaar Palm Heights (Sector 77), and The Palm Springs (Golf Course Road).'
      }
    ],
    projects: [
      {
        id: 'emaar-urban-oasis-sector-62-gurgaon',
        slug: 'emaar-urban-oasis-sector-62-gurgaon',
        name: 'Emaar Urban Oasis',
        locality: 'Sector 62, Golf Course Extension Road',
        city: 'Gurgaon',
        status: 'UNDER_CONSTRUCTION',
        statusLabel: 'Under Construction',
        projectType: 'RESIDENTIAL',
        propertyTypeLabel: 'Luxury High-Rise',
        priceType: '₹4.20 Cr - ₹7.50 Cr',
        minPrice: 42000000,
        maxPrice: 75000000,
        configurations: ['3 & 4 BHK Luxury Residences'],
        coverImageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
        reraNumber: 'RC/REP/HARERA/GGM/703/435/2023/47',
        possessionDate: '2028',
        highlights: ['Ultra-luxury infinity pool', 'Low-density 3 side open apartments', 'Near Rapid Metro']
      }
    ]
  },
  {
    id: 'sobha',
    slug: 'sobha-limited',
    aliases: ['sobha', 'sobha-developers', 'sobha-realty'],
    name: 'Sobha Limited',
    shortName: 'Sobha',
    logo: '/developers/sobha.svg',
    tagline: 'NSE & BSE Listed | India’s Only Backward-Integrated Luxury Construction Group',
    established: '1995',
    headquarters: 'Bengaluru & Gurugram, India',
    stockTicker: 'NSE: SOBHA | BSE: 532784',
    stats: {
      totalProjects: '130+',
      deliveredHomes: '35,000+',
      deliveredArea: '65+ Million sq.ft.',
      happyCustomers: '50,000+',
      ongoingProjects: '20+',
      citiesCount: '14 Cities across India'
    },
    highlights: [
      'India’s only fully backward-integrated developer with in-house German joinery, glazing, and precast plants',
      'Uncompromising German engineering tolerances and zero-defect handover track record',
      'Landmark 39-acre master township Sobha City along Dwarka Expressway Corridor'
    ],
    about: [
      'Sobha Limited is synonymous with unmatched engineering precision and craftsmanship. Founded by PNC Menon in 1995, Sobha manufactures its own doors, windows, concrete blocks, and architectural metalwork to ensure quality control found nowhere else in Indian real estate.',
      'In Delhi NCR, Sobha has established premier benchmarks with Sobha City on Dwarka Expressway and ultra-luxury green communities adjacent to Karma Lakelands.'
    ],
    awards: [
      'India’s No. 1 Real Estate Brand for Quality (Track2Realty Brand X Report)',
      'Best Luxury High-Rise Development (CNBC Awaaz Real Estate Awards)'
    ],
    operatingCorridors: ['Dwarka Expressway (Sector 106, 108)', 'Sector 80 (Karma Lakelands)'],
    faqs: [
      {
        q: 'What is Sobha Limited famous for?',
        a: 'Sobha is renowned for its in-house backward integration where every component from glazing to precast is manufactured in-house to German standards.'
      }
    ],
    projects: [
      {
        id: 'sobha-city-sector-108-dwarka-expressway',
        slug: 'sobha-city-sector-108-dwarka-expressway',
        name: 'Sobha City',
        locality: 'Sector 108, Dwarka Expressway',
        city: 'Gurgaon',
        status: 'READY_TO_MOVE',
        statusLabel: 'Ready to Move',
        projectType: 'RESIDENTIAL',
        propertyTypeLabel: 'Luxury Township',
        priceType: '₹2.80 Cr - ₹5.20 Cr',
        minPrice: 28000000,
        maxPrice: 52000000,
        configurations: ['2, 3 & 4 BHK Luxury Residences'],
        coverImageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
        reraNumber: 'RC/REP/HARERA/GGM/2018/14',
        possessionDate: 'Ready to Move',
        highlights: ['39-acre urban park living', 'Olympic-size swimming pool', '2 grand clubhouses']
      }
    ]
  },
  {
    id: 'tata',
    slug: 'tata-housing',
    aliases: ['tata', 'tata-realty', 'tata-housing-development'],
    name: 'Tata Housing Development Company',
    shortName: 'Tata Housing',
    logo: '/developers/tata.svg',
    tagline: 'A Tata Enterprise | 150+ Years of Tata Heritage, Integrity, and Excellence',
    established: '1984',
    headquarters: 'Mumbai & Gurugram, India',
    stockTicker: 'Tata Sons Group',
    stats: {
      totalProjects: '50+',
      deliveredHomes: '20,000+',
      deliveredArea: '25+ Million sq.ft.',
      happyCustomers: '30,000+',
      ongoingProjects: '12+',
      citiesCount: 'Mumbai, NCR, Bengaluru, Pune, Kolkata, Chennai'
    },
    highlights: [
      'Tata Group legacy of uncompromising corporate governance, ethical dealings, and legal transparency',
      'IGBC Green Building platinum/gold certifications across all residential developments',
      'Iconic architectural designs partnering with internationally acclaimed master planners'
    ],
    about: [
      'Tata Housing Development Company Limited is a holistic real estate enterprise of Tata Sons, one of India’s most respected and venerable business houses. Tata Housing is known for setting benchmarks in modern urban living through sustainable green architecture, transparent legal due diligence, and customer-first ethics.',
      'In Gurugram, Tata Primanti on Southern Peripheral Road (SPR) and Tata La Vida on Dwarka Expressway are renowned for their cascading landscape architecture, lush biophilic design, and elite resident communities.'
    ],
    awards: [
      'Most Ethical Real Estate Brand (National Brand Equity Awards)',
      'Excellence in Sustainable Urban Architecture (IGBC Green Congress)'
    ],
    operatingCorridors: ['Southern Peripheral Road (Sector 72)', 'Dwarka Expressway (Sector 113)'],
    faqs: [
      {
        q: 'What are prominent Tata Housing projects in Gurgaon?',
        a: 'Tata Primanti in Sector 72 (SPR) and Tata La Vida in Sector 113 on Dwarka Expressway.'
      }
    ],
    projects: [
      {
        id: 'tata-primanti-sector-72-gurgaon',
        slug: 'tata-primanti-sector-72-gurgaon',
        name: 'Tata Primanti',
        locality: 'Sector 72, Southern Peripheral Road',
        city: 'Gurgaon',
        status: 'READY_TO_MOVE',
        statusLabel: 'Ready to Move',
        projectType: 'RESIDENTIAL',
        propertyTypeLabel: 'Luxury Villas & Executive Floors',
        priceType: '₹3.90 Cr - ₹8.50 Cr',
        minPrice: 39000000,
        maxPrice: 85000000,
        configurations: ['3, 4 BHK Executive Floors & Luxury Villas'],
        coverImageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
        reraNumber: 'RC/REP/HARERA/GGM/2017/28',
        possessionDate: 'Ready to Move',
        highlights: ['Private rooftop jacuzzis', 'Cascading Italian stone fountains', 'Direct SPR access']
      }
    ]
  }
];

/**
 * Helper to find developer by slug, id, or alias
 */
export function getDeveloperBySlug(slugOrAlias) {
  if (!slugOrAlias) return null;
  const clean = String(slugOrAlias).trim().toLowerCase();
  return (
    DEVELOPERS_DATA.find(
      (d) =>
        d.slug.toLowerCase() === clean ||
        d.id.toLowerCase() === clean ||
        (d.aliases && d.aliases.some((a) => a.toLowerCase() === clean)) ||
        d.name.toLowerCase() === clean ||
        d.shortName.toLowerCase() === clean
    ) || null
  );
}

/**
 * Returns all developers
 */
export function getAllDevelopers() {
  return DEVELOPERS_DATA;
}
