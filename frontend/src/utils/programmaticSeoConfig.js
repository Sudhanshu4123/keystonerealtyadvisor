/**
 * Programmatic SEO Matrix Configuration for Keystone Realty Advisor
 * Defines target keywords, localities, BHK configs and descriptions.
 */

export const PROGRAMMATIC_CITIES = {
  mumbai: {
    name: 'Mumbai',
    region: 'IN-MH',
    aliases: ['mumbai', 'bombay'],
    state: 'Maharashtra',
    localities: ['Bandra West', 'Andheri West', 'Juhu', 'Worli', 'Powai', 'Lower Parel', 'Thane West', 'Navi Mumbai', 'Kandivali', 'Borivali'],
    reraName: 'MahaRERA',
    overview: 'Mumbai is India’s financial capital with prominent luxury and commercial real estate hubs spanning South Mumbai, Western Suburbs, Thane and Navi Mumbai.'
  },
  bengaluru: {
    name: 'Bengaluru',
    region: 'IN-KA',
    aliases: ['bengaluru', 'bangalore'],
    state: 'Karnataka',
    localities: ['Whitefield', 'Indiranagar', 'Sarjapur Road', 'Electronic City', 'Koramangala', 'HSR Layout', 'Hebbal', 'Yelahanka'],
    reraName: 'Karnataka RERA',
    overview: 'Bengaluru is India’s premier technology hub featuring expansive gated communities, modern high-rises and luxury villas across East and North Bengaluru.'
  },
  pune: {
    name: 'Pune',
    region: 'IN-MH',
    aliases: ['pune'],
    state: 'Maharashtra',
    localities: ['Hinjewadi', 'Kharadi', 'Baner', 'Wakad', 'Viman Nagar', 'Koregaon Park', 'Magarpatta', 'Bavdhan'],
    reraName: 'MahaRERA',
    overview: 'Pune is a major IT and educational center in Maharashtra known for its booming residential townships, IT corridors in Hinjewadi and Kharadi, and prime lifestyle pockets.'
  },
  hyderabad: {
    name: 'Hyderabad',
    region: 'IN-TG',
    aliases: ['hyderabad'],
    state: 'Telangana',
    localities: ['Gachibowli', 'Hitec City', 'Jubilee Hills', 'Banjara Hills', 'Kondapur', 'Kokapet', 'Madhapur', 'Tellapur'],
    reraName: 'Telangana RERA',
    overview: 'Hyderabad has witnessed rapid commercial and luxury residential growth along its Financial District, Hitec City and Kokapet corridors with world-class infrastructure.'
  },
  kolkata: {
    name: 'Kolkata',
    region: 'IN-WB',
    aliases: ['kolkata', 'calcutta'],
    state: 'West Bengal',
    localities: ['New Town', 'Salt Lake', 'Rajarhat', 'EM Bypass', 'Ballygunge', 'Alipore'],
    reraName: 'WBRERA',
    overview: 'Kolkata offers balanced residential and commercial opportunities with modern planned townships in New Town, Salt Lake and prime residential neighborhoods in South Kolkata.'
  },
  chennai: {
    name: 'Chennai',
    region: 'IN-TN',
    aliases: ['chennai', 'madras'],
    state: 'Tamil Nadu',
    localities: ['OMR', 'Anna Nagar', 'ECR', 'Adyar', 'Velachery', 'Perungudi', 'Porur'],
    reraName: 'TNRERA',
    overview: 'Chennai is South India’s automotive and software manufacturing powerhouse with robust residential demand along Old Mahabalipuram Road (OMR) and ECR.'
  },
  ahmedabad: {
    name: 'Ahmedabad',
    region: 'IN-GJ',
    aliases: ['ahmedabad'],
    state: 'Gujarat',
    localities: ['SG Highway', 'Bopal', 'Prahlad Nagar', 'Bodakdev', 'Shela', 'Thaltej', 'GIFT City'],
    reraName: 'GujRERA',
    overview: 'Ahmedabad is Gujarat’s commercial nerve center with high-growth investment avenues along SG Highway, GIFT City Gandhinagar and thriving residential sectors.'
  },
  gurugram: {
    name: 'Gurugram',
    region: 'IN-HR',
    aliases: ['gurgaon', 'gurugram'],
    state: 'Haryana',
    localities: ['Golf Course Road', 'Golf Course Ext Road', 'Dwarka Expressway', 'Sohna Road', 'Cyber City', 'Sector 80', 'Sector 62', 'Sector 42', 'DLF Phase 1', 'DLF Phase 4', 'DLF Phase 5'],
    reraName: 'Haryana RERA (HRERA)',
    overview: 'Gurugram (Gurgaon) is a major business and residential city in Haryana. Popular areas include Golf Course Road, Dwarka Expressway, Sohna Road and Cyber City.'
  },
  delhi: {
    name: 'Delhi',
    region: 'IN-DL',
    aliases: ['delhi', 'new-delhi'],
    state: 'Delhi',
    localities: ['South Delhi', 'Vasant Vihar', 'Greater Kailash', 'Chanakyapuri', 'Connaught Place', 'Dwarka', 'Defence Colony'],
    reraName: 'the RERA authority for Delhi',
    overview: 'Delhi has strong demand in South Delhi, Central Delhi and Dwarka. Builder floors and independent houses are common in established colonies.'
  },
  noida: {
    name: 'Noida',
    region: 'IN-UP',
    aliases: ['noida', 'greater-noida', 'noida-expressway'],
    state: 'Uttar Pradesh',
    localities: ['Noida Expressway', 'Sector 150', 'Sector 128', 'Sector 62', 'Sector 44', 'Greater Noida West'],
    reraName: 'UP RERA',
    overview: 'Noida and Greater Noida are in Uttar Pradesh, east of Delhi. Large residential sectors line the Noida Expressway and Greater Noida West.'
  },
  dwarka: {
    name: 'Dwarka',
    searchCity: 'Delhi',
    searchLocation: 'Dwarka',
    region: 'IN-DL',
    aliases: ['dwarka'],
    state: 'Delhi',
    localities: ['Sector 1', 'Sector 2', 'Sector 3', 'Sector 4', 'Sector 5', 'Sector 6', 'Sector 7', 'Sector 8', 'Sector 9', 'Sector 10', 'Sector 11', 'Sector 12', 'Sector 13', 'Sector 14', 'Sector 18', 'Sector 19'],
    reraName: 'the RERA authority for Delhi',
    overview: 'Dwarka is a planned residential area in South West Delhi. It is close to IGI Airport and Yashobhoomi. DDA and society apartments span Sectors 1 to 19.'
  }
};

export const PROGRAMMATIC_TYPES = {
  apartment: {
    label: 'Apartments & Flats',
    singular: 'Flat',
    code: 'APARTMENT',
    desc: 'apartments and flats in high-rise and low-rise societies'
  },
  villa: {
    label: 'Luxury Villas & Mansions',
    singular: 'Villa',
    code: 'VILLA',
    desc: 'independent villas, including villas in gated communities'
  },
  'builder-floor': {
    label: 'Builder Floors & Independent Floors',
    singular: 'Builder Floor',
    code: 'INDEPENDENT_FLOOR',
    desc: 'independent floors in low-rise buildings'
  },
  penthouse: {
    label: 'Luxury Penthouses',
    singular: 'Penthouse',
    code: 'PENTHOUSE',
    desc: 'penthouses and top-floor duplex homes'
  },
  commercial: {
    label: 'Commercial Spaces & Office Towers',
    singular: 'Commercial Space',
    code: 'COMMERCIAL',
    desc: 'office spaces, retail shops and other commercial property'
  },
  plot: {
    label: 'Plots & Land Parcels',
    singular: 'Plot',
    code: 'PLOT',
    desc: 'residential and commercial plots and land'
  },
  'pg-co-living': {
    label: 'PG & Co-Living Spaces',
    singular: 'PG / Co-Living',
    code: 'PG_CO_LIVING',
    desc: 'PG and co-living rooms for students and working professionals'
  }
};

export const PROGRAMMATIC_LISTING_TYPES = {
  sale: {
    label: 'for Sale',
    code: 'SALE',
    actionText: 'Buy property'
  },
  rent: {
    label: 'for Rent',
    code: 'RENT',
    actionText: 'Rent homes and flats'
  },
  lease: {
    label: 'for Lease',
    code: 'LEASE',
    actionText: 'Lease commercial space'
  }
};

/**
 * SINGLE SOURCE OF TRUTH for programmatic landing URLs.
 * - PROGRAMMATIC_PAGES: the only slugs that render a landing page (and are eligible for the XML sitemap).
 * - PROGRAMMATIC_ALIASES / CITY_PAGE_ALIASES: duplicate spellings that redirect to a primary slug.
 * Keep nginx.conf / nginx-ssl.conf (301 map + known-route map) and SitemapController.java in step with these;
 * `npm run seo:check` fails if they drift.
 */
export const PROGRAMMATIC_PAGES = [
  'flats-for-sale-in-gurugram',
  'flats-for-sale-in-delhi',
  'flats-for-sale-in-noida',
  'flats-for-rent-in-delhi',
  'flats-for-rent-in-noida',
  '3-bhk-flats-in-gurgaon',
  '2-bhk-flats-in-gurgaon',
  '4-bhk-flats-in-gurgaon',
  'luxury-villas-in-gurgaon',
  'luxury-villas-in-delhi',
  'builder-floors-in-delhi',
  'builder-floors-in-gurgaon',
  'commercial-properties-in-gurgaon',
  'commercial-properties-in-delhi',
  'flats-for-sale-in-dwarka',
];

export const PROGRAMMATIC_ALIASES = {
  'flats-for-sale-in-gurgaon': 'flats-for-sale-in-gurugram',
  '3-bhk-flats-in-gurugram': '3-bhk-flats-in-gurgaon',
  '2-bhk-flats-in-gurugram': '2-bhk-flats-in-gurgaon',
  '4-bhk-flats-in-gurugram': '4-bhk-flats-in-gurgaon',
  'luxury-villas-in-gurugram': 'luxury-villas-in-gurgaon',
};

// Hand-built city hub pages (own components) and their duplicate spellings.
export const CITY_PAGE_ALIASES = {
  'flats-in-delhi': 'properties-in-delhi',
  'properties-in-gurgaon': 'properties-in-gurugram',
  'flats-in-gurugram': 'properties-in-gurugram',
  'flats-in-gurgaon': 'properties-in-gurugram',
  'flats-in-noida': 'properties-in-noida',
  'flats-for-rent-in-gurgaon': 'flats-for-rent-in-gurugram',
};

const PLURAL_LABELS = {
  APARTMENT: 'Flats',
  VILLA: 'Villas',
  INDEPENDENT_FLOOR: 'Builder Floors',
  PENTHOUSE: 'Penthouses',
  COMMERCIAL: 'Commercial Properties',
  PLOT: 'Plots',
  PG_CO_LIVING: 'PG & Co-Living',
};

/**
 * Parses a programmatic slug into structured search criteria and page copy.
 * Only call this with a slug from PROGRAMMATIC_PAGES. Unknown slugs return `null`
 * so callers can render the 404 page instead of a guessed (Gurugram-defaulted) page.
 */
export function parseProgrammaticSlug(slug = '') {
  const clean = slug.toLowerCase().trim().replace(/^\/+|\/+$/g, '');
  if (!PROGRAMMATIC_PAGES.includes(clean)) return null;

  let cityKey = '';
  let targetCity = null;
  for (const [cKey, cData] of Object.entries(PROGRAMMATIC_CITIES)) {
    if (cData.aliases.some((alias) => clean.endsWith(`-in-${alias}`))) {
      cityKey = cKey;
      targetCity = cData;
      break;
    }
  }
  if (!targetCity) return null;

  // Display the city spelling used in the URL ("Gurgaon" vs "Gurugram" vs "Dwarka") so title/H1 match the target query.
  const displayCity = clean.endsWith('-in-gurgaon') ? 'Gurgaon' : targetCity.name;

  let listingType = '';
  if (clean.includes('-for-rent-')) listingType = 'RENT';
  else if (clean.includes('-for-sale-') || /^\d+-bhk-flats-in-/.test(clean)) listingType = 'SALE';
  else if (clean.includes('-for-lease-')) listingType = 'LEASE';

  let propertyType = '';
  if (clean.includes('villa')) propertyType = 'VILLA';
  else if (clean.includes('floor')) propertyType = 'INDEPENDENT_FLOOR';
  else if (clean.includes('penthouse')) propertyType = 'PENTHOUSE';
  else if (clean.includes('commercial')) propertyType = 'COMMERCIAL';
  else if (clean.includes('plot')) propertyType = 'PLOT';
  else if (clean.includes('flat')) propertyType = 'APARTMENT';

  const bhkMatch = clean.match(/^(\d+)-bhk/);
  const bedrooms = bhkMatch ? bhkMatch[1] : '';

  const luxury = clean.startsWith('luxury-') ? 'Luxury ' : '';
  const bhkPrefix = bedrooms ? `${bedrooms} BHK ` : '';
  const plural = PLURAL_LABELS[propertyType] || 'Properties';
  const actionText = listingType === 'RENT' ? ' for Rent' : listingType === 'SALE' ? ' for Sale' : listingType === 'LEASE' ? ' for Lease' : '';
  const headingTitle = clean === 'flats-for-sale-in-gurugram'
    ? 'Flats for Sale in Gurgaon (Gurugram)'
    : `${luxury}${bhkPrefix}${plural}${actionText} in ${displayCity}`;

  const SEO_OVERRIDES = {
    '3-bhk-flats-in-gurgaon': {
      title: '3 BHK Flats in Gurgaon for Sale, ₹1.45 Cr Onwards | Keystone',
      description: 'Compare 3 BHK flats in New Gurgaon, Sohna Road, Dwarka Expressway and Golf Course Extension Road by size and price. Book a visit with Keystone Realty.',
    },
    '4-bhk-flats-in-gurgaon': {
      title: '4 BHK Flats in Gurgaon for Sale, ₹2.80 Cr Onwards | Keystone',
      description: '4 BHK flats on Sohna Road, Golf Course Extension Road & Dwarka Expressway. Compare sizes and price ranges, then book a site visit with Keystone Realty Advisor.',
    },
    '2-bhk-flats-in-gurgaon': {
      title: '2 BHK Flats in Gurgaon | Keystone Realty Advisor',
      description: 'Browse 2 BHK flats and apartments for sale in Gurgaon by area and budget. Enquire with Keystone Realty Advisor to arrange a viewing at a time that suits you.',
    },
    'flats-for-sale-in-noida': {
      title: 'Flats for Sale in Noida | Keystone Realty Advisor',
      description: 'Browse flats for sale in Noida by area and budget. Looking to buy a flat in Noida? Enquire with Keystone Realty Advisor today to arrange a property viewing.',
    },
    'flats-for-sale-in-gurugram': {
      title: 'Flats for Sale in Gurgaon (Gurugram) | Keystone',
      description: 'Browse flats for sale in Gurgaon (Gurugram) by area and budget. Looking to buy a flat? Enquire with Keystone Realty Advisor today to arrange a viewing.',
    },
    'flats-for-sale-in-dwarka': {
      title: 'Flats for Sale in Dwarka | Keystone Realty Advisor',
      description: 'Society flats for sale in Dwarka, Sectors 1-19. Browse verified listings of apartments in Dwarka and contact Keystone Realty Advisor to arrange a site visit.',
    },
    'flats-for-sale-in-delhi': {
      title: 'Flats for Sale in Delhi | Keystone Realty Advisor',
      description: 'Browse flats for sale in Delhi by area and budget. Looking to buy a flat in Delhi? Enquire with Keystone Realty Advisor today to arrange a property viewing.',
    },
    'flats-for-rent-in-noida': {
      title: 'Flats for Rent in Noida | Keystone Realty Advisor',
      description: 'Browse flats for rent in Noida by area and budget. Looking for a rental flat in Noida? Enquire with Keystone Realty Advisor today to arrange a viewing.',
    },
    'flats-for-rent-in-delhi': {
      title: 'Flats for Rent in Delhi | Keystone Realty Advisor',
      description: 'Browse flats for rent in Delhi by area and budget. Looking for a rental flat in Delhi? Enquire with Keystone Realty Advisor today to arrange a viewing.',
    },
    'builder-floors-in-gurgaon': {
      title: 'Builder Floors in Gurgaon | Keystone Realty Advisor',
      description: 'Browse builder floors in Gurgaon by area and budget, including luxury builder floors. Enquire with Keystone Realty Advisor today to arrange a viewing.',
    },
    'builder-floors-in-delhi': {
      title: 'Builder Floors in Delhi | Keystone Realty Advisor',
      description: 'Browse builder floors in Delhi by area and budget. Looking for a builder floor in Delhi? Enquire with Keystone Realty Advisor today to arrange a viewing.',
    },
    'commercial-properties-in-gurgaon': {
      title: 'Commercial Properties in Gurgaon | Keystone Realty Advisor',
      description: 'Browse commercial properties in Gurgaon by area and budget. Looking for commercial space in Gurgaon? Enquire with Keystone Realty Advisor to arrange a viewing.',
    },
    'commercial-properties-in-delhi': {
      title: 'Commercial Properties in Delhi | Keystone Realty Advisor',
      description: 'Browse commercial properties in Delhi by area and budget. Looking for commercial space in Delhi? Enquire with Keystone Realty Advisor to arrange a viewing.',
    },
    'luxury-villas-in-delhi': {
      title: 'Luxury Villas in Delhi | Keystone Realty Advisor',
      description: 'Browse luxury villas in Delhi by area and budget. Looking for a luxury villa in Delhi? Enquire with Keystone Realty Advisor today to arrange a viewing.',
    },
    'luxury-villas-in-gurgaon': {
      title: 'Luxury Villas in Gurgaon | Keystone Realty Advisor',
      description: 'Browse luxury villas in Gurgaon by area and budget. Looking for a luxury villa in Gurgaon? Enquire with Keystone Realty Advisor today to arrange a viewing.',
    },
  };

  const override = SEO_OVERRIDES[clean];
  // Keep title under 60 chars: "<headingTitle> | Keystone Realty Advisor" if it fits, else shorter brand suffix.
  const brand = headingTitle.length <= 34 ? ' | Keystone Realty Advisor' : headingTitle.length <= 43 ? ' | Keystone Realty' : ' | Keystone';
  const pageTitle = override?.title || `${headingTitle}${brand}`;

  const noun = `${luxury.toLowerCase()}${bhkPrefix}${plural.toLowerCase()}`;
  const actionVerb = listingType === 'RENT' ? ' for rent' : listingType === 'SALE' ? ' for sale' : listingType === 'LEASE' ? ' for lease' : '';
  const pageDescription = override?.description || (
    clean === 'flats-for-sale-in-dwarka'
      ? 'Society flats for sale in Dwarka, Sectors 1-19. Browse verified listings of apartments in Dwarka and contact Keystone Realty Advisor to arrange a site visit.'
      : `Browse ${noun}${actionVerb} in ${displayCity} by area and budget. Enquire with Keystone Realty Advisor today to arrange a viewing.`
  );

  const CONTENT_ENRICHMENTS = {
    '3-bhk-flats-in-gurgaon': {
      intro: 'Explore verified 3 BHK flats in Gurgaon across Golf Course Extension Road, Dwarka Expressway, New Gurgaon, and Sohna Road. Whether you are comparing a ready-to-move 3 BHK flat in Gurgaon or a luxury 3 BHK apartment in Gurgaon with clubhouse amenities, Keystone Realty Advisor helps you benchmark carpet areas, RERA records, and realistic 3 BHK flats in Gurgaon price bands.',
      priceRanges: [
        { area: 'New Gurgaon (Sectors 76–95)', range: 'Rs 1.45 Cr – Rs 2.60 Cr', size: '1,650 – 2,150 sq.ft.' },
        { area: 'Dwarka Expressway (Sectors 36A, 102–113)', range: 'Rs 2.10 Cr – Rs 3.80 Cr', size: '1,800 – 2,400 sq.ft.' },
        { area: 'Golf Course Extension Road (Sectors 62–67)', range: 'Rs 2.60 Cr – Rs 5.20 Cr', size: '1,900 – 2,650 sq.ft.' },
        { area: 'Sohna Road (Sectors 33, 47–49)', range: 'Rs 1.60 Cr – Rs 3.10 Cr', size: '1,700 – 2,300 sq.ft.' },
      ],
      extraFaqs: [
        {
          q: 'What is the typical 3 BHK flats in Gurgaon price range?',
          a: 'Across our active Gurgaon portfolio, 3 BHK apartments in New Gurgaon and Sohna Road typically range from Rs 1.45 Cr to Rs 3.10 Cr, while Golf Course Extension Road (Sectors 62–67) and prime Dwarka Expressway developments span Rs 2.10 Cr to Rs 5.20 Cr depending on floor, tower, and possession status.',
        },
        {
          q: 'Should I choose a 3 BHK apartment or a 3 BHK builder floor in Gurgaon?',
          a: 'High-rise 3 BHK apartments offer gated clubhouses, swimming pools, and 100% power backup, whereas independent builder floors in DLF Phase 2–4 provide larger carpet areas and lower monthly maintenance. Compare both on our Builder Floors in Gurgaon page.',
        },
      ],
      priorityLinks: ['4-bhk-flats-in-gurgaon', 'flats-for-sale-in-gurugram', 'builder-floors-in-gurgaon', 'flats-for-sale-in-noida'],
    },
    '4-bhk-flats-in-gurgaon': {
      intro: 'Discover spacious 4 BHK flats in Gurgaon and ultra-luxury 4 BHK apartments in Gurugram across Golf Course Road, Sector 48 Sohna Road, Golf Course Extension Road, and Dwarka Expressway. Compare every 4 BHK flat in Gurgaon by super area, private lift lobby access, and verified resale or developer pricing.',
      priceRanges: [
        { area: 'Sector 83–85 New Gurgaon & Dwarka Expressway', range: 'Rs 2.80 Cr – Rs 5.50 Cr', size: '2,650 – 3,400 sq.ft.' },
        { area: 'Sohna Road (Central Park Resorts, Sector 48)', range: 'Rs 4.20 Cr – Rs 7.50 Cr', size: '2,900 – 4,100 sq.ft.' },
        { area: 'Golf Course Extension Road (Sectors 62–67)', range: 'Rs 4.50 Cr – Rs 9.50 Cr', size: '3,000 – 4,800 sq.ft.' },
        { area: 'DLF Cyber City / DLF Phase 2 & Golf Course Road', range: 'Rs 6.00 Cr – Rs 14.00+ Cr', size: '3,200 – 5,500+ sq.ft.' },
      ],
      extraFaqs: [
        {
          q: 'What is the price range for 4 BHK flats in Gurugram?',
          a: '4 BHK apartments in New Gurgaon and Dwarka Expressway generally start around Rs 2.80 Cr–Rs 5.50 Cr, while flagship 4 BHK residences on Sohna Road, Golf Course Extension Road, and DLF Phase 2–5 range from Rs 4.20 Cr to Rs 14+ Cr.',
        },
        {
          q: 'Are 3 BHK and 4 BHK flats available in the same Gurgaon societies?',
          a: 'Yes, several flagship developments such as M3M Golfestate, Central Park Resorts, and DLF Belvedere Park offer both configurations. You can also browse our 3 BHK Flats in Gurgaon page to compare layouts and budgets.',
        },
      ],
      priorityLinks: ['3-bhk-flats-in-gurgaon', 'flats-for-sale-in-gurugram', 'builder-floors-in-gurgaon', 'flats-for-sale-in-noida'],
    },
    '2-bhk-flats-in-gurgaon': {
      priorityLinks: ['3-bhk-flats-in-gurgaon', 'flats-for-sale-in-gurugram', 'builder-floors-in-gurgaon', 'flats-for-sale-in-noida'],
    },
    'flats-for-sale-in-gurugram': {
      intro: 'Browse verified flats for sale in Gurgaon (Gurugram) across 2 BHK, 3 BHK, and 4 BHK configurations. Whether you are looking for ready-to-move flats in Gurgaon along Golf Course Extension Road, Dwarka Expressway, Sohna Road, or New Gurgaon, Keystone Realty Advisor supports every step from shortlisting to HRERA verification.',
      priorityLinks: ['3-bhk-flats-in-gurgaon', '4-bhk-flats-in-gurgaon', '2-bhk-flats-in-gurgaon', 'builder-floors-in-gurgaon'],
    },
    'flats-for-sale-in-noida': {
      intro: 'Search verified flats for sale in Noida and Greater Noida across prime residential corridors. If you plan to buy a flat in Noida, compare ready-to-move and near-possession flats in Noida along Noida Expressway, Sector 150, and Greater Noida West with UP RERA due diligence.',
      areaSections: [
        {
          title: 'Noida Expressway (Sectors 128, 137 & 143)',
          desc: 'Established high-rise societies such as Paramount Floraville in Sector 137 offer direct access to IT parks, Aqua Line metro stations, and the DND Flyway.',
          query: 'Noida Expressway',
        },
        {
          title: 'Sector 150, Noida',
          desc: 'Low-density green sports-themed townships like ATS Pristine featuring expansive open landscapes, clubhouse facilities, and strong long-term appreciation.',
          query: 'Sector 150',
        },
        {
          title: 'Greater Noida West (Noida Extension & Techzone 4)',
          desc: 'High-demand family communities including Sobha Rivana, Nirala Estate Phase V, Nirala Greenshire Phase 2, Exotica Dreamville, and Panchsheel Greens 2.',
          query: 'Greater Noida',
        },
      ],
      priorityLinks: ['flats-for-rent-in-noida', '3-bhk-flats-in-gurgaon', 'flats-for-sale-in-delhi'],
    },
    'flats-for-sale-in-dwarka': {
      intro: 'Browse verified flats for sale in Dwarka, South West Delhi across DDA and Cooperative Group Housing Societies (CGHS). Explore apartments for sale in Dwarka by sector — close to IGI Airport, Yashobhoomi, and Blue Line metro stations.',
      areaSections: [
        { title: 'Dwarka Sectors 1 to 4', desc: 'Includes DDA Apna Niwas (Sector 1), CGHS Celestial Heights (Sector 2), Aastha Kunj (Sector 3), and Ashwaryam & Sarve Satyam Apartments (Sector 4).', query: 'Sector 4' },
        { title: 'Dwarka Sectors 5 to 9', desc: 'Includes Dwarka Sector 5 Apartment, United Friends Apartment (Sector 6), Antriksh Rashi (Sector 7), Block A (Sector 8), and Sukh Sagar (Sector 9).', query: 'Sector 6' },
        { title: 'Dwarka Sectors 11 to 14', desc: 'Includes Ashok Enclave (Sector 11), Highland & Sunny Valley Apartments (Sector 12), Durga Pooja Apartment (Sector 13), and DDA Kautilya Apartment (Sector 14).', query: 'Sector 12' },
        { title: 'Dwarka Sectors 17 to 19', desc: 'Includes Sarvahit Apartment (Sector 17), CGHS Dharam Vihar Apartment (Sector 18A), and Condos Apartment DDA Flats (Sector 19).', query: 'Sector 18' },
      ],
      priorityLinks: ['flats-for-sale-in-delhi', 'builder-floors-in-delhi', '3-bhk-flats-in-gurgaon'],
    },
    'builder-floors-in-gurgaon': {
      intro: 'Explore verified builder floors in Gurgaon and luxury builder floors in Gurgaon for sale across prime DLF phases and Golf Course corridors. Compare stilt-plus-four independent floors with private lift access, dedicated parking, and clear freehold title.',
      areaSections: [
        { title: 'DLF Phase 2 (N Block & Cyber City Proximity)', desc: 'Low-rise independent floors such as Ashley Estate Floors in N Block, DLF Phase 2 with quick access to Cyber Hub and MG Road metro.', query: 'DLF Phase 2' },
        { title: 'DLF Phase 3 (Ambience & Cyber City Corridor)', desc: 'Well-connected builder floors in DLF Phase 3 ideal for corporate executives and families seeking central Gurugram access.', query: 'DLF Phase 3' },
        { title: 'DLF Phase 4 (Galleria & Supermart Belt)', desc: 'Premium independent residences and villas in Block C2 and surrounding pockets near Galleria Market and Golf Course Road.', query: 'DLF Phase 4' },
        { title: 'Dwarka Expressway & Sector 36A Floors', desc: 'Modern low-rise luxury residences such as Krisumi Waterside Residence along Dwarka Expressway.', query: 'Sector 36A' },
      ],
      priorityLinks: ['3-bhk-flats-in-gurgaon', '4-bhk-flats-in-gurgaon', 'flats-for-sale-in-gurugram', 'builder-floors-in-delhi'],
    },
  };
  const enrichment = CONTENT_ENRICHMENTS[clean] || {};

  return {
    cityKey,
    city: targetCity.searchCity || targetCity.name, // value used for the API/city filter
    location: targetCity.searchLocation || '',     // value used for location filter
    displayCity,
    cityRegion: targetCity.region,
    cityData: targetCity,
    listingType,
    propertyType,
    bedrooms,
    headingTitle,
    pageTitle,
    pageDescription,
    canonicalSlug: clean,
    intro: enrichment.intro || '',
    priceRanges: enrichment.priceRanges || null,
    areaSections: enrichment.areaSections || null,
    extraFaqs: enrichment.extraFaqs || [],
    priorityLinks: enrichment.priorityLinks || [],
  };
}
