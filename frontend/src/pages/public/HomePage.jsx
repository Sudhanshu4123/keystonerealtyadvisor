import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { propertyService } from '../../services/propertyService';
import projectService from '../../services/projectService';
import PropertyGrid from '../../components/property/PropertyGrid';
import ProjectCard from '../../components/project/ProjectCard';
import DeveloperTicker from '../../components/common/DeveloperTicker';
import SEO from '../../components/common/SEO';
import {
  Search,
  Building2,
  TrendingUp,
  Compass,
  ArrowRight,
  Landmark,
  Layers,
  Award,
  CheckCircle2,
  Lock,
  FileCheck2,
  MapPin,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  LocateFixed,
  Mic,
  Check,
  X,
} from 'lucide-react';

const HERO_PROJECT_SLIDES = [
  {
    id: 'm3m-golfestate',
    developer: 'M3M India',
    logo: '/developers/m3m.svg',
    badge: 'M3M INDIA • DELHI NCR',
    rera: 'HARERA Registered | Golf Course Ext Rd, Gurugram',
    title: 'M3M Golfestate — Luxury Residences, Delhi NCR',
    subtitle: '3, 4 & 5 BHK Golf Suites • Starting ₹5.50 Cr* • Sector 65, Golf Course Ext Rd',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
    fallbackImage: '/hero-luxury-bg.jpg',
    link: '/projects/m3m-golfestate-sector-65-gurgaon',
    ctaLabel: 'Explore M3M Project',
  },
  {
    id: 'signature-titanium',
    developer: 'Signature Global',
    logo: '/developers/signature.svg',
    badge: 'SIGNATURE GLOBAL • DELHI NCR',
    rera: 'RERA: RC/REP/HARERA/GGM/828/560/2024/55 | haryanarera.gov.in',
    title: 'Signature Global Titanium SPR — Sector 71',
    subtitle: '3.5 & 4.5 BHK Sky Residences • Starting ₹3.60 Cr* • Southern Peripheral Rd, Delhi NCR',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=85',
    fallbackImage: '/hero-bg-skyline.jpg',
    link: '/projects/signature-global-titanium-spr-sector-71-gurgaon',
    ctaLabel: 'Explore Signature Project',
  },
  {
    id: 'elan-presidential',
    developer: 'Elan Group',
    logo: '/developers/elan.svg',
    badge: 'ELAN GROUP • DWARKA EXPY',
    rera: 'RERA: RC/REP/HARERA/GGM/641/373/2022/116 | haryanarera.gov.in',
    title: 'Elan The Presidential — Dwarka Expressway',
    subtitle: '3, 4 & 5 BHK Presidential Suites • Starting ₹4.50 Cr* • Sector 106, Delhi Border',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=85',
    fallbackImage: '/hero-luxury-bg.jpg',
    link: '/projects/elan-the-presidential-sector-106-gurgaon',
    ctaLabel: 'Explore Elan Project',
  },
  {
    id: 'conscient-parq',
    developer: 'Conscient',
    logo: '/developers/conscient.svg',
    badge: 'CONSCIENT • NEW GURUGRAM',
    rera: 'RERA: GGM/818/550/2024/45 | haryanarera.gov.in',
    title: 'Conscient Parq — Sector 80, Delhi NCR',
    subtitle: '3 & 4 BHK High-Rise Homes • Starting ₹3.40 Cr* • 50,000 sq.ft. Clubhouse',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=85',
    fallbackImage: '/hero-bg-skyline.jpg',
    link: '/projects/conscient-parq-sector-80-gurgaon',
    ctaLabel: 'Explore Conscient Project',
  },
  {
    id: 'dlf-ncr',
    developer: 'DLF Limited',
    logo: '/developers/dlf.svg',
    badge: 'DLF LIMITED • DELHI NCR',
    rera: 'RERA Verified Luxury Portfolio | haryanarera.gov.in',
    title: 'DLF Luxury Residences — Gurugram & Delhi NCR',
    subtitle: 'Ultra-Luxury Condominiums & Golf Communities • Golf Course Rd & New Gurugram',
    image: '/hero-bg-skyline.jpg',
    fallbackImage: '/hero-luxury-bg.jpg',
    link: '/developers/dlf-limited',
    ctaLabel: 'Explore DLF Portfolio',
  },
];

const PROPERTY_CATEGORIES = [
  { type: 'APARTMENT', label: 'Luxury Apartments', icon: Building2 },
  { type: 'VILLA', label: 'Villas & Mansions', icon: Landmark },
  { type: 'PENTHOUSE', label: 'Penthouses', icon: Layers },
  { type: 'COMMERCIAL', label: 'Commercial Spaces', icon: TrendingUp },
  { type: 'PLOT', label: 'Plots & Land', icon: Compass },
];

const SEARCH_TABS = [
  { id: 'BUY', label: 'Buy' },
  { id: 'RENT', label: 'Rent' },
  { id: 'NEW_LAUNCH', label: 'New Launch', hasBadge: true },
  { id: 'COMMERCIAL', label: 'Commercial' },
  { id: 'PLOTS', label: 'Plots/Land' },
  { id: 'PROJECTS', label: 'Projects' },
];

// Rotating voice search prompts matching media_1796119504917_ab78f199.png
const VOICE_SEARCH_PROMPTS = [
  ['"Find 2BHK flats in Sector 80 Gurgaon"', '"3BHK Villas near me"'],
  ['"Luxury apartments on Golf Course Ext Road"', '"2 BHK flat for rent in Sohna Road"'],
  ['"Commercial office spaces in Cyber City"', '"Ready to move builder floor under 2 Cr"'],
  ['"Plots in New Gurgaon"', '"3 BHK Penthouse near Dwarka Expressway"'],
];

const RESIDENTIAL_PROPERTY_OPTIONS = [
  { id: 'FLAT', label: 'Flat/Apartment', value: 'APARTMENT' },
  { id: 'BUILDER_FLOOR', label: 'Builder Floor', value: 'INDEPENDENT_FLOOR' },
  { id: 'INDEPENDENT_HOUSE', label: 'Independent House/Villa', value: 'INDEPENDENT_HOUSE' },
  { id: 'RESIDENTIAL_LAND', label: 'Residential Land', value: 'PLOT' },
  { id: 'STUDIO', label: '1 RK/ Studio Apartment', value: 'STUDIO' },
  { id: 'FARM_HOUSE', label: 'Farm House', value: 'FARM_HOUSE' },
  { id: 'SERVICED_APARTMENT', label: 'Serviced Apartments', value: 'APARTMENT' },
  { id: 'OTHER', label: 'Other', value: '' },
];

// Commercial Property Types matching media_1796042780638_252d85d3.png
const COMMERCIAL_PROPERTY_OPTIONS = [
  { id: 'READY_OFFICE', label: 'Ready to move offices', value: 'OFFICE' },
  { id: 'BARE_SHELL_OFFICE', label: 'Bare shell offices', value: 'OFFICE' },
  { id: 'SHOPS_RETAIL', label: 'Shops & Retail', value: 'RETAIL_SHOP' },
  { id: 'COMMERCIAL_LAND', label: 'Commercial/Inst. Land', value: 'PLOT' },
  { id: 'AGRICULTURAL_LAND', label: 'Agricultural/Farm Land', value: 'PLOT' },
  { id: 'INDUSTRIAL_LAND', label: 'Industrial Land/Plots', value: 'PLOT' },
  { id: 'WAREHOUSE', label: 'Warehouse', value: 'WAREHOUSE' },
  { id: 'COLD_STORAGE', label: 'Cold Storage', value: 'WAREHOUSE' },
  { id: 'FACTORY', label: 'Factory & Manufacturing', value: 'FACTORY' },
  { id: 'HOTEL_RESORTS', label: 'Hotel/Resorts', value: 'HOSPITALITY' },
  { id: 'COMMERCIAL_OTHER', label: 'Others', value: '' },
];

// Commercial Investment Options matching media_1796042780638_252d85d3.png
const COMMERCIAL_INVESTMENT_OPTIONS = [
  { id: 'PRE_LEASED', label: 'Pre Leased Spaces' },
  { id: 'FOOD_COURTS', label: 'Food Courts' },
  { id: 'RESTAURANTS', label: 'Restaurants' },
  { id: 'MULTIPLEXES', label: 'Multiplexes' },
  { id: 'SCO_PLOTS', label: 'SCO Plots' },
  { id: 'SHOWROOMS', label: 'Commercial Showrooms' },
  { id: 'COWORKING', label: 'Co-working Spaces' },
];

// Commercial Plot Subtypes matching media_1796107500888_894cff14.png
const COMMERCIAL_PLOT_SUBTYPES = [
  { id: 'AGRICULTURAL_FARM_LAND', label: 'Agricultural / Farm Land', value: 'LAND' },
  { id: 'INDUSTRIAL_PLOTS_LAND', label: 'Industrial Plots/Land', value: 'PLOT' },
  { id: 'COMMERCIAL_INST_LAND', label: 'Commercial / Inst. Land', value: 'PLOT' },
];

// Project Status Options matching media_1796108086536_cee878b4.png
const PROJECT_STATUS_OPTIONS = [
  { id: 'NEW_LAUNCH', label: 'New Launch', value: 'UPCOMING' },
  { id: 'UNDER_CONSTRUCTION', label: 'Under Construction', value: 'UNDER_CONSTRUCTION' },
  { id: 'READY_TO_MOVE', label: 'Ready to move', value: 'READY_TO_MOVE' },
];

// Commercial Lease Property Types matching media_1796108768625_9e3aed11.png
const COMMERCIAL_LEASE_TYPES = [
  { id: 'OFFICE_SPACES', label: 'Office Spaces', value: 'OFFICE' },
  { id: 'SHOPS_RETAIL', label: 'Shops & Retail', value: 'RETAIL_SHOP' },
  { id: 'OTHER_COMMERCIAL', label: 'Other commercial spaces', value: 'COMMERCIAL' },
  { id: 'FACTORY_MANUFACTURING', label: 'Factory & Manufacturing', value: 'COMMERCIAL' },
];

// Commercial Lease Office Subtypes matching media_1796108768625_9e3aed11.png
const COMMERCIAL_LEASE_OFFICE_SUBTYPES = [
  { id: 'READY_TO_MOVE_OFFICES', label: 'Ready to move offices' },
  { id: 'BARE_SHELL_OFFICES', label: 'Bare shell offices' },
  { id: 'COWORKING_OFFICE', label: 'Co-working office space' },
];

// Seat options for No. of seats pill in Commercial Lease mode
const SEAT_OPTIONS = [
  { id: '1-10', label: '+ 1 - 10 seats' },
  { id: '11-25', label: '+ 11 - 25 seats' },
  { id: '26-50', label: '+ 26 - 50 seats' },
  { id: '51-100', label: '+ 51 - 100 seats' },
  { id: '100+', label: '+ 100+ seats' },
];

// Seat type options for Co-working office space matching media_1796110210238_460a40af.png
const SEAT_TYPE_OPTIONS = [
  { id: 'HOT_DESK', label: '+ Hot Desk' },
  { id: 'MEETING_ROOMS', label: '+ Meeting Rooms' },
  { id: 'DEDICATED_DESK', label: '+ Dedicated Desk' },
  { id: 'PRIVATE_CABIN', label: '+ Private Cabin' },
  { id: 'PRIVATE_OFFICE', label: '+ Private Office' },
  { id: 'MULTI_UTILITY_SPACES', label: '+ Multi-Utility spaces' },
];

// Coworking pricing plan options matching media_1796110238180_2ba43767.png
const COWORKING_PLANS = [
  { id: 'HOURLY', label: 'Hourly' },
  { id: 'DAILY', label: 'Daily' },
  { id: 'WEEKLY', label: 'Weekly' },
  { id: 'MONTHLY', label: 'Monthly' },
];

// Shops & Retail subtypes matching media_1796110627639_1c49c498.png
const SHOPS_RETAIL_SUBTYPES = [
  { id: 'SHOPS', label: 'Shops' },
  { id: 'SHOWROOMS', label: 'Showrooms' },
];

// Other commercial spaces subtypes matching media_1796112226796_c3b7ef69.png
const OTHER_COMMERCIAL_SUBTYPES = [
  { id: 'COMMERCIAL_INST_LAND', label: 'Commercial/Inst. Land', value: 'PLOT' },
  { id: 'AGRICULTURAL_FARM_LAND', label: 'Agricultural/Farm Land', value: 'LAND' },
  { id: 'INDUSTRIAL_LAND_PLOTS', label: 'Industrial Land/Plots', value: 'PLOT' },
  { id: 'WAREHOUSE', label: 'Warehouse', value: 'WAREHOUSE' },
  { id: 'COLD_STORAGE', label: 'Cold Storage', value: 'WAREHOUSE' },
  { id: 'HOTEL_RESORTS', label: 'Hotel/Resorts', value: 'HOSPITALITY' },
  { id: 'OTHERS', label: 'Others', value: 'COMMERCIAL' },
];

// Factory & Manufacturing subtypes matching media_1796112481683_b10f7b80.png
const FACTORY_MANUFACTURING_SUBTYPES = [
  { id: 'MANUFACTURING', label: 'Manufacturing' },
  { id: 'FACTORY', label: 'Factory' },
];

// Situated in options for Shops & Retail lease matching media_1796110988127_10b38595.png
const SITUATED_IN_OPTIONS = [
  { id: 'MALLS', label: '+ Malls' },
  { id: 'COMMERCIAL_PROJECTS', label: '+ Commercial Projects' },
  { id: 'RESIDENTIAL_PROJECT', label: '+ Residential Project' },
  { id: 'RETAIL_COMPLEX_BUILDING', label: '+ Retail Complex/Building' },
  { id: 'MARKET_HIGH_STREET', label: '+ Market/High Street' },
];

// Business Type options for Shops & Retail lease matching media_1796111032928_082bfa81.png
const BUSINESS_TYPE_OPTIONS = [
  { id: 'JEWELLERY', label: '+ Jewellery' },
  { id: 'GYM', label: '+ Gym' },
  { id: 'GROCERY', label: '+ Grocery' },
  { id: 'MEAT', label: '+ Meat' },
  { id: 'CLINIC', label: '+ Clinic' },
  { id: 'STATIONERY', label: '+ Stationery' },
  { id: 'MOBILE', label: '+ Mobile' },
  { id: 'CLOTHES', label: '+ Clothes' },
  { id: 'FOOTWEAR', label: '+ Footwear' },
  { id: 'MEDICAL', label: '+ Medical' },
  { id: 'SALON_SPA', label: '+ Salon/Spa' },
  { id: 'FAST_FOOD', label: '+ Fast Food' },
  { id: 'COFFEE', label: '+ Coffee' },
  { id: 'ATM', label: '+ ATM' },
  { id: 'JUICE', label: '+ Juice' },
  { id: 'SWEET', label: '+ Sweet' },
  { id: 'BAKERY', label: '+ Bakery' },
  { id: 'BOUTIQUE', label: '+ Boutique' },
  { id: 'PUB_BAR', label: '+ Pub/Bar' },
  { id: 'RESTAURANTS', label: '+ Restaurants' },
  { id: 'TEA_STALL', label: '+ Tea Stall' },
  { id: 'DENTAL_CLINIC', label: '+ Dental Clinic' },
  { id: 'CLOUD_KITCHEN', label: '+ Cloud Kitchen' },
  { id: 'OTHER_BUSINESS_TYPE', label: '+ Other business type' },
];

// Price steps for Buy tab (starts at 5 Lakh up to 100+ Crores)
const PRICE_STEPS = [
  { label: '5 L', value: 500000 },
  { label: '15 L', value: 1500000 },
  { label: '25 L', value: 2500000 },
  { label: '50 L', value: 5000000 },
  { label: '75 L', value: 7500000 },
  { label: '1 Cr', value: 10000000 },
  { label: '1.5 Cr', value: 15000000 },
  { label: '2 Cr', value: 20000000 },
  { label: '3 Cr', value: 30000000 },
  { label: '5 Cr', value: 50000000 },
  { label: '10 Cr', value: 100000000 },
  { label: '100+ Crores', value: 1000000000 },
];

// Bedroom chip options matching media_1796032176073_196cf8a4.png
const BEDROOM_OPTIONS = [
  { id: '1', label: '+ 1 RK/1 BHK' },
  { id: '2', label: '+ 2 BHK' },
  { id: '3', label: '+ 3 BHK' },
  { id: '4', label: '+ 4 BHK' },
  { id: '5+', label: '+ 4+ BHK' },
];

// Construction status chip options matching media_1796032192512_5311a846.png
const CONSTRUCTION_OPTIONS = [
  { id: 'New Launch', label: '+ New Launch' },
  { id: 'Under Construction', label: '+ Under Construction' },
  { id: 'Ready to Move', label: '+ Ready to move' },
];

// Posted by chip options matching media_1796032208484_31081d49.png
const POSTED_BY_OPTIONS = [
  { id: 'Owner', label: '+ Owner' },
  { id: 'Builder', label: '+ Builder' },
  { id: 'Verified Advisor', label: '+ Dealer' },
];

// Rent price steps for Rent tab (starts at 1000, 2000, 3000 up to 10+ Lakh)
const RENT_PRICE_STEPS = [
  { label: '1000', value: 1000 },
  { label: '2000', value: 2000 },
  { label: '3000', value: 3000 },
  { label: '5000', value: 5000 },
  { label: '7000', value: 7000 },
  { label: '10000', value: 10000 },
  { label: '15000', value: 15000 },
  { label: '20000', value: 20000 },
  { label: '25000', value: 25000 },
  { label: '35000', value: 35000 },
  { label: '50000', value: 50000 },
  { label: '75000', value: 75000 },
  { label: '1 Lakh', value: 100000 },
  { label: '1.5 Lakh', value: 150000 },
  { label: '2.5 Lakh', value: 250000 },
  { label: '5 Lakh', value: 500000 },
  { label: '10+ Lakh', value: 1000000 },
];

// Furnishing chip options matching media_1796036411343_e4eac178.png
const FURNISHING_OPTIONS = [
  { id: 'FULLY_FURNISHED', label: '+ Furnished' },
  { id: 'SEMI_FURNISHED', label: '+ Semi-furnished' },
  { id: 'UNFURNISHED', label: '+ Unfurnished' },
];

// Area steps for Commercial Area slider (starts at 100, 200, 300... up to 5000+ sq.ft.)
const AREA_STEPS = [
  { label: '100 sq.ft.', value: 100 },
  { label: '200 sq.ft.', value: 200 },
  { label: '300 sq.ft.', value: 300 },
  { label: '400 sq.ft.', value: 400 },
  { label: '500 sq.ft.', value: 500 },
  { label: '750 sq.ft.', value: 750 },
  { label: '1,000 sq.ft.', value: 1000 },
  { label: '1,500 sq.ft.', value: 1500 },
  { label: '2,000 sq.ft.', value: 2000 },
  { label: '2,500 sq.ft.', value: 2500 },
  { label: '3,000 sq.ft.', value: 3000 },
  { label: '3,500 sq.ft.', value: 3500 },
  { label: '4,000 sq.ft.', value: 4000 },
  { label: '5,000+ sq.ft.', value: 5000 },
];

// Area preset chips for Commercial matching media_1796040355407_f3392184.png
const AREA_CHIPS = [
  { id: 'under-500', label: '+ Under 500 sq.ft.', minIdx: 0, maxIdx: 4 },
  { id: '500-1000', label: '+ 500 - 1,000 sq.ft.', minIdx: 4, maxIdx: 6 },
  { id: '1000-2000', label: '+ 1,000 - 2,000 sq.ft.', minIdx: 6, maxIdx: 8 },
  { id: '2000-5000', label: '+ 2,000 - 5,000 sq.ft.', minIdx: 8, maxIdx: 13 },
  { id: '5000-plus', label: '+ 5,000+ sq.ft.', minIdx: 13, maxIdx: 13 },
];

function getPropertyTypeOptions(tab) {
  switch (tab) {
    case 'RENT':
      return [
        { value: '', label: 'All Residential' },
        { value: 'APARTMENT', label: 'Apartments & Flats' },
        { value: 'INDEPENDENT_FLOOR', label: 'Builder Floors' },
        { value: 'VILLA', label: 'Luxury Villas' },
        { value: 'PENTHOUSE', label: 'Penthouses' },
      ];
    case 'COMMERCIAL':
      return [
        { value: '', label: 'All Commercial' },
        { value: 'OFFICE', label: 'Office Spaces' },
        { value: 'RETAIL_SHOP', label: 'Retail Shops' },
        { value: 'COMMERCIAL', label: 'Commercial Buildings' },
        { value: 'PLOT', label: 'Commercial Plots' },
      ];
    case 'PLOTS':
      return [
        { value: '', label: 'All Plots/Land' },
        { value: 'PLOT', label: 'Residential Plots' },
        { value: 'COMMERCIAL_LAND', label: 'Commercial Land' },
        { value: 'AGRICULTURAL', label: 'Agricultural Land' },
      ];
    case 'NEW_LAUNCH':
      return [
        { value: '', label: 'All New Launches' },
        { value: 'FLATS_APARTMENTS', label: 'Luxury High-Rise' },
        { value: 'PLOTTED_DEVELOPMENT', label: 'Gated Plots' },
        { value: 'COMMERCIAL', label: 'Commercial High-Street' },
      ];
    case 'PROJECTS':
      return [
        { value: '', label: 'All Projects' },
        { value: 'FLATS_APARTMENTS', label: 'High-Rise Luxury Towers' },
        { value: 'PLOTTED_DEVELOPMENT', label: 'Plotted Townships' },
        { value: 'COMMERCIAL', label: 'Commercial SCO / Retail' },
      ];
    case 'BUY':
    default:
      return [
        { value: '', label: 'All Residential' },
        { value: 'APARTMENT', label: 'Apartments & Flats' },
        { value: 'INDEPENDENT_FLOOR', label: 'Independent Floors' },
        { value: 'VILLA', label: 'Villas & Mansions' },
        { value: 'PENTHOUSE', label: 'Penthouses' },
        { value: 'PLOT', label: 'Plots & Land' },
      ];
  }
}

function getSearchPlaceholder(tab) {
  switch (tab) {
    case 'RENT':
      return 'Search "Sector 54, Golf Course Road, Sohna Road..."';
    case 'COMMERCIAL':
      return 'Search "Cyber City, Golf Course Ext Road, MG Road..."';
    case 'PLOTS':
      return 'Search "Sohna, New Gurgaon, Southern Peripheral Road..."';
    case 'NEW_LAUNCH':
      return 'Search "Signature Global, Smart World, DLF..."';
    case 'PROJECTS':
      return 'Search "Godrej Aristocrat, Conscient Parq, Elan..."';
    case 'BUY':
    default:
      return 'Search "Dwarka Expressway, Golf Course Ext Road, Sector 63A..."';
  }
}

export default function HomePage() {
  const [featuredProperties, setFeaturedProperties] = useState([]);
  const [featuredProjects, setFeaturedProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('BUY');
  const [searchParams, setSearchParams] = useState({
    query: '',
    propertyType: '',
    budget: '',
  });
  const [searchError, setSearchError] = useState('');
  const [searching, setSearching] = useState(false);

  // 99acres-Style Property Types Panel State (8 Checkboxes)
  const [selectedPropertyTypes, setSelectedPropertyTypes] = useState(
    RESIDENTIAL_PROPERTY_OPTIONS.map((item) => item.id)
  );

  // 99acres-Style Commercial Types & Investment Options State (matching media_1796042780638_252d85d3.png)
  const [selectedCommercialTypes, setSelectedCommercialTypes] = useState(
    COMMERCIAL_PROPERTY_OPTIONS.map((item) => item.id)
  );
  const [selectedInvestmentOptions, setSelectedInvestmentOptions] = useState([]);

  // Quick Filter Pills State (Budget, Bedroom, Construction Status, Posted By, Furnishing, Area, Seats, Seat Types, Grade A)
  const [filterState, setFilterState] = useState({
    minPrice: '',
    maxPrice: '',
    bedrooms: [],
    constructionStatus: '',
    postedBy: '',
    furnishing: '',
    minArea: '',
    maxArea: '',
    seats: '',
    seatTypes: [],
    coworkingPlan: '',
    situatedIn: [],
    businessTypes: [],
    gradeAOnly: false,
  });

  // Commercial Tab Mode (Buy / Lease / Invest) matching media_1796040355407_f3392184.png
  const [commercialMode, setCommercialMode] = useState('BUY');
  const [commModeOpen, setCommModeOpen] = useState(false);

  // Commercial Lease Property Types State matching media_1796108768625_9e3aed11.png & media_1796110627639_1c49c498.png
  const [leasePropertyType, setLeasePropertyType] = useState('OFFICE_SPACES');
  const [leaseOfficeSubType, setLeaseOfficeSubType] = useState('READY_TO_MOVE_OFFICES');
  const [selectedRetailSubTypes, setSelectedRetailSubTypes] = useState(
    SHOPS_RETAIL_SUBTYPES.map((item) => item.id)
  );
  const [selectedOtherCommercialSubTypes, setSelectedOtherCommercialSubTypes] = useState(
    OTHER_COMMERCIAL_SUBTYPES.map((item) => item.id)
  );
  const [selectedFactorySubTypes, setSelectedFactorySubTypes] = useState(
    FACTORY_MANUFACTURING_SUBTYPES.map((item) => item.id)
  );

  // Plots/Land Tab Mode (Residential / Commercial Plots) matching media_1796043485381_8a9d4025.png & media_1796107500888_894cff14.png
  const [plotType, setPlotType] = useState('RESIDENTIAL');
  const [plotCommercialMode, setPlotCommercialMode] = useState('BUY');
  const [plotModeOpen, setPlotModeOpen] = useState(false);
  const [selectedCommercialPlotTypes, setSelectedCommercialPlotTypes] = useState(
    COMMERCIAL_PLOT_SUBTYPES.map((item) => item.id)
  );

  // Projects Tab State matching media_1796108086536_cee878b4.png
  const [projectCategory, setProjectCategory] = useState('RESIDENTIAL');
  const [selectedProjectStatuses, setSelectedProjectStatuses] = useState(
    PROJECT_STATUS_OPTIONS.map((item) => item.id)
  );

  const isRentalBudget =
    activeTab === 'RENT' ||
    (activeTab === 'COMMERCIAL' && commercialMode === 'LEASE') ||
    (activeTab === 'PLOTS' && plotType === 'COMMERCIAL' && plotCommercialMode === 'LEASE');

  const activePriceSteps = isRentalBudget ? RENT_PRICE_STEPS : PRICE_STEPS;

  const [typeDropdownOpen, setTypeDropdownOpen] = useState(false);
  const [activePillDropdown, setActivePillDropdown] = useState(null);
  const [isListening, setIsListening] = useState(false);
  const [voiceModalOpen, setVoiceModalOpen] = useState(false);
  const [voiceTranscript, setVoiceTranscript] = useState('');
  const [voiceError, setVoiceError] = useState('');
  const [voicePromptIdx, setVoicePromptIdx] = useState(0);
  const [minPriceIdx, setMinPriceIdx] = useState(0);
  const [maxPriceIdx, setMaxPriceIdx] = useState(PRICE_STEPS.length - 1);
  const [minAreaIdx, setMinAreaIdx] = useState(0);
  const [maxAreaIdx, setMaxAreaIdx] = useState(AREA_STEPS.length - 1);
  const [heroSlideIdx, setHeroSlideIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const searchCardRef = useRef(null);
  const typeDropdownRef = useRef(null);
  const pillContainerRef = useRef(null);
  const recognitionRef = useRef(null);
  const voiceAutoCloseTimerRef = useRef(null);

  const navigate = useNavigate();

  // Auto-rotate Delhi NCR flagship project hero showcase
  useEffect(() => {
    if (heroPaused) return;
    const id = setInterval(() => {
      setHeroSlideIdx((prev) => (prev + 1) % HERO_PROJECT_SLIDES.length);
    }, 5500);
    return () => clearInterval(id);
  }, [heroPaused]);

  const activeHeroSlide = HERO_PROJECT_SLIDES[heroSlideIdx] || HERO_PROJECT_SLIDES[0];

  // Rotate "Try Saying" voice search prompts dynamically while modal is open
  useEffect(() => {
    if (!voiceModalOpen) return;
    const interval = setInterval(() => {
      setVoicePromptIdx((prev) => (prev + 1) % VOICE_SEARCH_PROMPTS.length);
    }, 2600);
    return () => clearInterval(interval);
  }, [voiceModalOpen]);

  // Cleanup active speech recognition on unmount
  useEffect(() => {
    return () => {
      if (voiceAutoCloseTimerRef.current) {
        clearTimeout(voiceAutoCloseTimerRef.current);
      }
      try {
        recognitionRef.current?.abort();
      } catch {
        // Ignore cleanup errors
      }
    };
  }, []);

  // Close type dropdown, commercial mode panel, and pill popovers when clicking outside the search card
  useEffect(() => {
    function handleClickOutside(e) {
      if (searchCardRef.current && !searchCardRef.current.contains(e.target)) {
        setTypeDropdownOpen(false);
        setActivePillDropdown(null);
        setCommModeOpen(false);
        setPlotModeOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setSearchParams((prev) => ({ ...prev, propertyType: '' }));
    setTypeDropdownOpen(false);
    setActivePillDropdown(null);
    setCommModeOpen(false);
    setPlotModeOpen(false);
    const isRental =
      tabId === 'RENT' ||
      (tabId === 'COMMERCIAL' && commercialMode === 'LEASE') ||
      (tabId === 'PLOTS' && plotType === 'COMMERCIAL' && plotCommercialMode === 'LEASE');
    const steps = isRental ? RENT_PRICE_STEPS : PRICE_STEPS;
    setMinPriceIdx(0);
    setMaxPriceIdx(steps.length - 1);
    setMinAreaIdx(0);
    setMaxAreaIdx(AREA_STEPS.length - 1);
    setFilterState((prev) => ({
      ...prev,
      minPrice: '',
      maxPrice: '',
      constructionStatus: (tabId === 'RENT' || tabId === 'PLOTS') ? '' : prev.constructionStatus,
      furnishing: tabId === 'RENT' ? prev.furnishing : '',
      minArea: (tabId === 'COMMERCIAL' || tabId === 'PLOTS') ? prev.minArea : '',
      maxArea: (tabId === 'COMMERCIAL' || tabId === 'PLOTS') ? prev.maxArea : '',
    }));
  };

  const handleCommercialModeChange = (mode) => {
    setCommercialMode(mode);
    setActivePillDropdown(null);
    const steps = mode === 'LEASE' ? RENT_PRICE_STEPS : PRICE_STEPS;
    setMinPriceIdx(0);
    setMaxPriceIdx(steps.length - 1);
    if (mode === 'LEASE') {
      setCommModeOpen(false);
      setTypeDropdownOpen(true);
      if (!leasePropertyType) {
        setLeasePropertyType('OFFICE_SPACES');
        setLeaseOfficeSubType('READY_TO_MOVE_OFFICES');
      }
    } else {
      setCommModeOpen(false);
    }
    setFilterState((prev) => ({
      ...prev,
      minPrice: '',
      maxPrice: '',
      seats: mode === 'LEASE' ? prev.seats : '',
      seatTypes: mode === 'LEASE' ? prev.seatTypes : [],
      coworkingPlan: mode === 'LEASE' ? prev.coworkingPlan : '',
      situatedIn: mode === 'LEASE' ? prev.situatedIn : [],
      businessTypes: mode === 'LEASE' ? prev.businessTypes : [],
      gradeAOnly: mode === 'LEASE' ? prev.gradeAOnly : false,
    }));
  };

  const handleClearLeasePropertyTypes = () => {
    setLeasePropertyType('');
    setLeaseOfficeSubType('');
  };

  const handlePlotTypeChange = (type) => {
    setPlotType(type);
    setPlotModeOpen(false);
    if (type === 'RESIDENTIAL') {
      setPlotCommercialMode('BUY');
      setMinPriceIdx(0);
      setMaxPriceIdx(PRICE_STEPS.length - 1);
      setFilterState((prev) => ({ ...prev, minPrice: '', maxPrice: '' }));
    }
  };

  const handlePlotCommercialModeChange = (mode) => {
    setPlotCommercialMode(mode);
    setPlotModeOpen(false);
    const steps = mode === 'LEASE' ? RENT_PRICE_STEPS : PRICE_STEPS;
    setMinPriceIdx(0);
    setMaxPriceIdx(steps.length - 1);
    setFilterState((prev) => ({
      ...prev,
      minPrice: '',
      maxPrice: '',
    }));
  };

  const handleToggleCommercialPlotType = (id) => {
    setSelectedCommercialPlotTypes((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      return [...prev, id];
    });
  };

  const handleTogglePropertyType = (id) => {
    setSelectedPropertyTypes((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      return [...prev, id];
    });
  };

  const handleClearPropertyTypes = () => {
    setSelectedPropertyTypes([]);
  };

  const handleSelectAllPropertyTypes = () => {
    setSelectedPropertyTypes(RESIDENTIAL_PROPERTY_OPTIONS.map((item) => item.id));
  };

  const handleToggleCommercialType = (id) => {
    setSelectedCommercialTypes((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      return [...prev, id];
    });
  };

  const handleToggleInvestmentOption = (id) => {
    setSelectedInvestmentOptions((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      return [...prev, id];
    });
  };

  const handleClearCommercialTypes = () => {
    setSelectedCommercialTypes([]);
    setSelectedInvestmentOptions([]);
  };

  const handleToggleProjectStatus = (id) => {
    setSelectedProjectStatuses((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      return [...prev, id];
    });
  };

  const handleProjectCategorySwitch = (cat) => {
    setProjectCategory(cat);
    setActivePillDropdown(null);
    setFilterState((prev) => ({
      ...prev,
      bedrooms: cat === 'COMMERCIAL' ? [] : prev.bedrooms,
      minArea: cat === 'RESIDENTIAL' ? '' : prev.minArea,
      maxArea: cat === 'RESIDENTIAL' ? '' : prev.maxArea,
    }));
  };

  const togglePillDropdown = (name) => {
    setActivePillDropdown((prev) => (prev === name ? null : name));
    setCommModeOpen(false);
    setPlotModeOpen(false);
  };

  const handleResetAllPills = () => {
    setFilterState({
      minPrice: '',
      maxPrice: '',
      bedrooms: [],
      constructionStatus: '',
      postedBy: '',
      furnishing: '',
      minArea: '',
      maxArea: '',
      seats: '',
      seatTypes: [],
      coworkingPlan: '',
      situatedIn: [],
      businessTypes: [],
      gradeAOnly: false,
    });
    setMinPriceIdx(0);
    setMaxPriceIdx(activePriceSteps.length - 1);
    setMinAreaIdx(0);
    setMaxAreaIdx(AREA_STEPS.length - 1);
    setActivePillDropdown(null);
  };

  const getBudgetSubtitle = () => {
    if (minPriceIdx === 0 && maxPriceIdx === activePriceSteps.length - 1) {
      return isRentalBudget
        ? '1000 - 10+ Lakh'
        : '5 L - 100+ Crore';
    }
    const minLabel = activePriceSteps[minPriceIdx]?.label || (isRentalBudget ? '1000' : '5 L');
    const maxLabel = activePriceSteps[maxPriceIdx]?.label || (isRentalBudget ? '10+ Lakh' : '100+ Crores');
    return `${minLabel} - ${maxLabel}`;
  };

  const getAreaSubtitle = () => {
    if (minAreaIdx === 0 && maxAreaIdx === AREA_STEPS.length - 1) {
      return '100 - 5,000+ sq.ft.';
    }
    const minLabel = AREA_STEPS[minAreaIdx]?.label || '100 sq.ft.';
    const maxLabel = AREA_STEPS[maxAreaIdx]?.label || '5,000+ sq.ft.';
    return `${minLabel} - ${maxLabel}`;
  };

  const formatPriceShort = (val) => {
    if (!val) return '';
    const num = Number(val);
    if (num >= 10000000) {
      const cr = num / 10000000;
      return `${cr % 1 === 0 ? cr : cr.toFixed(1)} Cr`;
    }
    if (num >= 100000) {
      const l = num / 100000;
      return `${l % 1 === 0 ? l : l.toFixed(1)} Lakh`;
    }
    return `${num}`;
  };

  const getBudgetPillLabel = (defaultLabel = 'Budget') => {
    const { minPrice, maxPrice, coworkingPlan } = filterState;
    if (defaultLabel === 'Plans / Budget' && coworkingPlan) {
      const planLabel = COWORKING_PLANS.find((p) => p.id === coworkingPlan)?.label || coworkingPlan;
      if (!minPrice && !maxPrice) return planLabel;
      if (minPrice && !maxPrice) return `${planLabel} • ₹${formatPriceShort(minPrice)}+`;
      if (!minPrice && maxPrice) return `${planLabel} • Under ₹${formatPriceShort(maxPrice)}`;
      return `${planLabel} • ₹${formatPriceShort(minPrice)}-${formatPriceShort(maxPrice)}`;
    }
    if (!minPrice && !maxPrice) return defaultLabel;
    if (minPrice && !maxPrice) return `₹${formatPriceShort(minPrice)}+`;
    if (!minPrice && maxPrice) return `Under ₹${formatPriceShort(maxPrice)}`;
    return `₹${formatPriceShort(minPrice)} - ₹${formatPriceShort(maxPrice)}`;
  };

  const getBedroomPillLabel = () => {
    if (filterState.bedrooms.length === 0) return 'Bedroom';
    if (filterState.bedrooms.length === 1) return `${filterState.bedrooms[0]} BHK`;
    return `${filterState.bedrooms.join(', ')} BHK`;
  };

  const getAreaPillLabel = () => {
    const { minArea, maxArea } = filterState;
    if (!minArea && !maxArea) return 'Area';
    if (minArea && !maxArea) return `${minArea}+ sq.ft.`;
    if (!minArea && maxArea) return `Under ${maxArea} sq.ft.`;
    return `${minArea} - ${maxArea} sq.ft.`;
  };

  const getFurnishingPillLabel = () => {
    if (!filterState.furnishing) return 'Furnishing';
    const match = FURNISHING_OPTIONS.find((item) => item.id === filterState.furnishing);
    return match ? match.label.replace('+ ', '') : 'Furnishing';
  };

  const getSeatPillLabel = () => {
    if (!filterState.seats) return 'No. of seats';
    return `${filterState.seats} seats`;
  };

  const getSeatTypePillLabel = () => {
    if (filterState.seatTypes.length === 0) return 'Seat Types';
    const firstMatch = SEAT_TYPE_OPTIONS.find((item) => item.id === filterState.seatTypes[0]);
    const baseLabel = firstMatch ? firstMatch.label.replace('+ ', '') : 'Seat Types';
    if (filterState.seatTypes.length === 1) return baseLabel;
    return `${baseLabel} +${filterState.seatTypes.length - 1}`;
  };

  const getSituatedInPillLabel = () => {
    if (filterState.situatedIn.length === 0) return 'Situated in';
    const firstMatch = SITUATED_IN_OPTIONS.find((item) => item.id === filterState.situatedIn[0]);
    const baseLabel = firstMatch ? firstMatch.label.replace('+ ', '') : 'Situated in';
    if (filterState.situatedIn.length === 1) return baseLabel;
    return `${baseLabel} +${filterState.situatedIn.length - 1}`;
  };

  const getBusinessTypePillLabel = () => {
    if (filterState.businessTypes.length === 0) return 'Business Type';
    const firstMatch = BUSINESS_TYPE_OPTIONS.find((item) => item.id === filterState.businessTypes[0]);
    const baseLabel = firstMatch ? firstMatch.label.replace('+ ', '') : 'Business Type';
    if (filterState.businessTypes.length === 1) return baseLabel;
    return `${baseLabel} +${filterState.businessTypes.length - 1}`;
  };

  const isCoworkingLease =
    activeTab === 'COMMERCIAL' &&
    commercialMode === 'LEASE' &&
    leasePropertyType === 'OFFICE_SPACES' &&
    leaseOfficeSubType === 'COWORKING_OFFICE';

  const isShopsRetailLease =
    activeTab === 'COMMERCIAL' &&
    commercialMode === 'LEASE' &&
    leasePropertyType === 'SHOPS_RETAIL';

  const isFactoryLease =
    activeTab === 'COMMERCIAL' &&
    commercialMode === 'LEASE' &&
    leasePropertyType === 'FACTORY_MANUFACTURING';

  const hasAnyPillFilters =
    Boolean(filterState.minPrice || filterState.maxPrice) ||
    filterState.bedrooms.length > 0 ||
    Boolean(filterState.constructionStatus) ||
    Boolean(filterState.postedBy) ||
    Boolean(filterState.furnishing) ||
    Boolean(filterState.minArea || filterState.maxArea) ||
    Boolean(filterState.seats) ||
    filterState.seatTypes.length > 0 ||
    Boolean(filterState.coworkingPlan) ||
    filterState.situatedIn.length > 0 ||
    filterState.businessTypes.length > 0 ||
    Boolean(filterState.gradeAOnly);

  const handleDetectLocation = () => {
    if (typeof navigator !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        () => {
          setSearchParams((prev) => ({ ...prev, query: 'Gurugram' }));
        },
        () => {
          setSearchParams((prev) => ({ ...prev, query: 'Gurugram' }));
        },
        { timeout: 4000 }
      );
    } else {
      setSearchParams((prev) => ({ ...prev, query: 'Gurugram' }));
    }
  };

  const closeVoiceModal = () => {
    if (voiceAutoCloseTimerRef.current) {
      clearTimeout(voiceAutoCloseTimerRef.current);
      voiceAutoCloseTimerRef.current = null;
    }
    try {
      recognitionRef.current?.stop();
    } catch {
      // Ignore stop errors
    }
    setIsListening(false);
    setVoiceModalOpen(false);
    setVoiceError('');
  };

  const startVoiceRecognition = () => {
    if (typeof window === 'undefined') return;
    if (voiceAutoCloseTimerRef.current) {
      clearTimeout(voiceAutoCloseTimerRef.current);
      voiceAutoCloseTimerRef.current = null;
    }
    try {
      recognitionRef.current?.abort();
    } catch {
      // Ignore previous session abort errors
    }

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setIsListening(false);
      setVoiceError('Voice search is not supported in this browser. Tap any suggestion below or type in the search bar.');
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognitionRef.current = recognition;
      recognition.lang = 'en-IN';
      recognition.interimResults = true;
      recognition.continuous = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
        setVoiceError('');
      };

      recognition.onresult = (event) => {
        let finalText = '';
        let interimText = '';
        for (let i = 0; i < event.results.length; i += 1) {
          const result = event.results[i];
          const text = result[0]?.transcript || '';
          if (result.isFinal) {
            finalText += text;
          } else {
            interimText += text;
          }
        }
        const liveText = (finalText || interimText).trim();
        if (liveText) {
          setVoiceTranscript(liveText);
          setSearchParams((prev) => ({ ...prev, query: liveText }));
        }
        if (finalText.trim()) {
          voiceAutoCloseTimerRef.current = setTimeout(() => {
            setIsListening(false);
            setVoiceModalOpen(false);
          }, 750);
        }
      };

      recognition.onerror = (event) => {
        setIsListening(false);
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setVoiceError('Microphone access was blocked. Please allow mic permission in your browser and tap the mic button to retry.');
        } else if (event.error === 'no-speech') {
          setVoiceError('No speech detected. Tap the mic button below and try speaking clearly.');
        } else if (event.error !== 'aborted') {
          setVoiceError('Could not capture voice cleanly. Tap the mic button to try again.');
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } catch (err) {
      console.warn('Speech recognition error:', err);
      setIsListening(false);
      setVoiceError('Unable to start microphone. Please check browser mic permissions.');
    }
  };

  const handleVoiceSearch = () => {
    setVoiceTranscript('');
    setVoiceError('');
    setVoiceModalOpen(true);
    startVoiceRecognition();
  };

  const typeOptions = getPropertyTypeOptions(activeTab);
  let currentTypeLabel = 'All Residential';
  if (activeTab === 'BUY' || activeTab === 'RENT') {
    if (
      selectedPropertyTypes.length === 0 ||
      selectedPropertyTypes.length === RESIDENTIAL_PROPERTY_OPTIONS.length
    ) {
      currentTypeLabel = 'All Residential';
    } else if (selectedPropertyTypes.length === 1) {
      const match = RESIDENTIAL_PROPERTY_OPTIONS.find((t) => t.id === selectedPropertyTypes[0]);
      currentTypeLabel = match ? match.label : 'All Residential';
    } else {
      const match = RESIDENTIAL_PROPERTY_OPTIONS.find((t) => t.id === selectedPropertyTypes[0]);
      currentTypeLabel = match
        ? `${match.label} +${selectedPropertyTypes.length - 1}`
        : 'All Residential';
    }
  } else if (activeTab === 'COMMERCIAL') {
    if (commercialMode === 'LEASE') {
      if (!leasePropertyType) {
        currentTypeLabel = 'All Commercial';
      } else if (leasePropertyType === 'OFFICE_SPACES') {
        const subMatch = COMMERCIAL_LEASE_OFFICE_SUBTYPES.find(
          (t) => t.id === leaseOfficeSubType
        );
        currentTypeLabel = subMatch ? subMatch.label : 'Office Spaces';
      } else if (leasePropertyType === 'SHOPS_RETAIL') {
        if (selectedRetailSubTypes.length === 1) {
          const retailMatch = SHOPS_RETAIL_SUBTYPES.find(
            (t) => t.id === selectedRetailSubTypes[0]
          );
          currentTypeLabel = retailMatch ? retailMatch.label : 'Shops & Retail';
        } else {
          currentTypeLabel = 'Shops & Retail';
        }
      } else if (leasePropertyType === 'OTHER_COMMERCIAL') {
        if (
          selectedOtherCommercialSubTypes.length > 0 &&
          selectedOtherCommercialSubTypes.length < OTHER_COMMERCIAL_SUBTYPES.length
        ) {
          const firstMatch = OTHER_COMMERCIAL_SUBTYPES.find(
            (t) => t.id === selectedOtherCommercialSubTypes[0]
          );
          const firstLabel = firstMatch ? firstMatch.label : 'Other commercial';
          currentTypeLabel =
            selectedOtherCommercialSubTypes.length === 1
              ? firstLabel
              : `${firstLabel} +${selectedOtherCommercialSubTypes.length - 1}`;
        } else {
          currentTypeLabel = 'Other commercial spaces';
        }
      } else if (leasePropertyType === 'FACTORY_MANUFACTURING') {
        if (selectedFactorySubTypes.length === 1) {
          const factoryMatch = FACTORY_MANUFACTURING_SUBTYPES.find(
            (t) => t.id === selectedFactorySubTypes[0]
          );
          currentTypeLabel = factoryMatch ? factoryMatch.label : 'Factory & Manufacturing';
        } else {
          currentTypeLabel = 'Factory & Manufacturing';
        }
      } else {
        const typeMatch = COMMERCIAL_LEASE_TYPES.find((t) => t.id === leasePropertyType);
        currentTypeLabel = typeMatch ? typeMatch.label : 'All Commercial';
      }
    } else {
      const totalCount = selectedCommercialTypes.length + selectedInvestmentOptions.length;
      if (
        totalCount === 0 ||
        (selectedCommercialTypes.length === COMMERCIAL_PROPERTY_OPTIONS.length && selectedInvestmentOptions.length === 0)
      ) {
        currentTypeLabel = 'All Commercial';
      } else if (totalCount === 1) {
        if (selectedCommercialTypes.length === 1) {
          const match = COMMERCIAL_PROPERTY_OPTIONS.find((t) => t.id === selectedCommercialTypes[0]);
          currentTypeLabel = match ? match.label : 'All Commercial';
        } else {
          const match = COMMERCIAL_INVESTMENT_OPTIONS.find((t) => t.id === selectedInvestmentOptions[0]);
          currentTypeLabel = match ? match.label : 'All Commercial';
        }
      } else {
        let firstLabel = 'Commercial';
        if (selectedCommercialTypes.length > 0) {
          const match = COMMERCIAL_PROPERTY_OPTIONS.find((t) => t.id === selectedCommercialTypes[0]);
          if (match) firstLabel = match.label;
        } else if (selectedInvestmentOptions.length > 0) {
          const match = COMMERCIAL_INVESTMENT_OPTIONS.find((t) => t.id === selectedInvestmentOptions[0]);
          if (match) firstLabel = match.label;
        }
        currentTypeLabel = `${firstLabel} +${totalCount - 1}`;
      }
    }
  } else if (activeTab === 'PLOTS') {
    currentTypeLabel = plotType === 'COMMERCIAL' ? 'Commercial' : 'Residential';
  } else if (activeTab === 'PROJECTS') {
    currentTypeLabel = projectCategory === 'COMMERCIAL' ? 'Commercial Project' : 'Residential Project';
  } else if (activeTab === 'NEW_LAUNCH') {
    currentTypeLabel = 'Residential';
  } else {
    currentTypeLabel =
      typeOptions.find((opt) => opt.value === searchParams.propertyType)?.label ||
      typeOptions[0]?.label ||
      'All Residential';
  }

  useEffect(() => {
    let cancelled = false;

    async function loadFeatured() {
      try {
        const [propRes, projData] = await Promise.allSettled([
          propertyService.getFeaturedProperties(),
          projectService.getFeaturedProjects(),
        ]);

        if (cancelled) return;

        // Process featured projects with strict array safety
        if (projData.status === 'fulfilled' && projData.value) {
          const rawProjects = Array.isArray(projData.value?.data)
            ? projData.value.data
            : Array.isArray(projData.value)
              ? projData.value
              : [];
          setFeaturedProjects(rawProjects);
        } else if (projData.status === 'rejected') {
          console.error('Failed to load featured projects:', projData.reason);
          setFeaturedProjects([]);
        }

        // Process featured properties with fallback
        if (
          propRes.status === 'fulfilled' &&
          propRes.value?.success &&
          Array.isArray(propRes.value.data) &&
          propRes.value.data.length > 0
        ) {
          setFeaturedProperties(propRes.value.data);
        } else {
          try {
            const allProps = await propertyService.searchProperties({ size: 6 });
            if (!cancelled && allProps?.success && Array.isArray(allProps.data?.content)) {
              setFeaturedProperties(allProps.data.content);
            }
          } catch (fallbackErr) {
            console.error('Failed to load recent properties fallback:', fallbackErr);
          }
        }
      } catch (err) {
        console.error('Error loading featured listings:', err);
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadFeatured();

    return () => {
      cancelled = true;
    };
  }, []);

  const isGenuineSearchQuery = (raw) => {
    const trimmed = (raw || '').trim();
    if (!trimmed) return true;
    if (trimmed.length < 2 || !/[a-zA-Z0-9]/.test(trimmed)) return false;
    if (/(.)\1{3,}/i.test(trimmed)) return false;
    if (/[bcdfghjklmnpqrstvwxyz]{6,}/i.test(trimmed)) return false;
    const tokens = trimmed.split(/[\s,/-]+/).filter(Boolean);
    for (const token of tokens) {
      if (/^[a-zA-Z]{16,}$/.test(token)) return false;
      if (/^[a-zA-Z]{6,}$/.test(token) && !/[aeiouy]/i.test(token)) return false;
    }
    return true;
  };

  const handleSearchSubmit = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setSearchError('');
    const rawQuery = (searchParams.query || '').trim();
    const lowerQuery = rawQuery.toLowerCase();

    if (!rawQuery) {
      setSearchError('Please enter a city, locality, sector, or project name to search.');
      return;
    }

    if (!isGenuineSearchQuery(rawQuery)) {
      setSearchError(`"${rawQuery}" does not look like a valid city, locality, sector, or project name.`);
      return;
    }

    if (rawQuery) {
      setSearching(true);
      try {
        let matchCount = 0;
        if (activeTab === 'PROJECTS' || activeTab === 'NEW_LAUNCH') {
          const res = await projectService.getAllProjects({
            query: rawQuery,
            page: 0,
            size: 1,
            ...(activeTab === 'NEW_LAUNCH' ? { status: 'UPCOMING' } : {}),
          });
          const payload = res?.data || res;
          matchCount = payload?.totalElements ?? (Array.isArray(payload?.content) ? payload.content.length : 0);
        } else {
          const listingTypeParam =
            activeTab === 'RENT' ? 'RENT'
              : activeTab === 'BUY' ? 'SALE'
                : activeTab === 'COMMERCIAL' ? (commercialMode === 'LEASE' ? 'RENT' : 'SALE')
                  : undefined;
          const res = await propertyService.searchProperties({
            query: rawQuery,
            page: 0,
            size: 1,
            ...(listingTypeParam ? { listingType: listingTypeParam } : {}),
          });
          const payload = res?.data || res;
          matchCount = payload?.totalElements ?? (Array.isArray(payload?.content) ? payload.content.length : 0);
        }

        if (matchCount === 0) {
          setSearchError(`No matching listings found for "${rawQuery}". Please enter a valid city, locality, sector, or project name.`);
          return;
        }
      } catch {
        setSearchError('Unable to verify search right now. Please try again.');
        return;
      } finally {
        setSearching(false);
      }
    }

    // Specific SEO routing for rent in Gurugram
    if (
      activeTab === 'RENT' &&
      (lowerQuery.includes('gurugram') || lowerQuery.includes('gurgaon') || !rawQuery) &&
      selectedPropertyTypes.length === RESIDENTIAL_PROPERTY_OPTIONS.length &&
      !filterState.minPrice &&
      !filterState.maxPrice &&
      filterState.bedrooms.length === 0
    ) {
      navigate('/flats-for-rent-in-gurugram');
      return;
    }

    // Projects or New Launch Tab -> /projects
    if (activeTab === 'PROJECTS' || activeTab === 'NEW_LAUNCH') {
      const query = new URLSearchParams();
      if (rawQuery) query.append('query', rawQuery);
      if (activeTab === 'NEW_LAUNCH') {
        query.append('status', 'UPCOMING');
        if (searchParams.propertyType) query.append('projectType', searchParams.propertyType);
      } else {
        if (projectCategory === 'COMMERCIAL') {
          query.append('projectType', 'COMMERCIAL');
        } else if (filterState.bedrooms.length > 0) {
          query.append('bedrooms', filterState.bedrooms[0].replace('+', ''));
        }
        if (
          selectedProjectStatuses.length > 0 &&
          selectedProjectStatuses.length < PROJECT_STATUS_OPTIONS.length
        ) {
          if (selectedProjectStatuses.length === 1) {
            const matchedStatus = PROJECT_STATUS_OPTIONS.find(
              (s) => s.id === selectedProjectStatuses[0]
            );
            if (matchedStatus) query.append('status', matchedStatus.value);
          }
          selectedProjectStatuses.forEach((s) => query.append('projectStatuses', s));
        }
        if (filterState.minPrice) query.append('minPrice', filterState.minPrice);
        if (filterState.maxPrice) query.append('maxPrice', filterState.maxPrice);
        if (filterState.minArea) query.append('minArea', filterState.minArea);
        if (filterState.maxArea) query.append('maxArea', filterState.maxArea);
      }
      const qs = query.toString();
      navigate(qs ? `/projects?${qs}` : '/projects');
      return;
    }

    // Properties Tab (BUY, RENT, COMMERCIAL, PLOTS) -> /properties
    const query = new URLSearchParams();
    if (rawQuery) query.append('query', rawQuery);

    if (activeTab === 'BUY') {
      query.append('listingType', 'SALE');
    } else if (activeTab === 'RENT') {
      query.append('listingType', 'RENT');
    } else if (activeTab === 'COMMERCIAL') {
      query.append('propertyCategory', 'Commercial');
      if (commercialMode === 'LEASE') {
        query.append('listingType', 'RENT');
      } else {
        query.append('listingType', 'SALE');
      }
    } else if (activeTab === 'PLOTS') {
      if (plotType === 'COMMERCIAL') {
        query.append('listingType', plotCommercialMode === 'LEASE' ? 'RENT' : 'SALE');
        query.append('propertyCategory', 'Commercial');
        if (
          selectedCommercialPlotTypes.length > 0 &&
          selectedCommercialPlotTypes.length < COMMERCIAL_PLOT_SUBTYPES.length
        ) {
          const mappedPlotTypes = [
            ...new Set(
              selectedCommercialPlotTypes
                .map((id) => COMMERCIAL_PLOT_SUBTYPES.find((t) => t.id === id)?.value)
                .filter(Boolean)
            ),
          ];
          if (mappedPlotTypes.length === 1) {
            query.append('propertyType', mappedPlotTypes[0]);
          } else {
            query.append('propertyType', 'PLOT');
          }
          selectedCommercialPlotTypes.forEach((subId) =>
            query.append('commercialPlotTypes', subId)
          );
        } else {
          query.append('propertyType', 'PLOT');
        }
      } else {
        query.append('listingType', 'SALE');
        query.append('propertyType', 'PLOT');
        query.append('propertyCategory', 'Residential');
      }
    }

    // Selected property types (from the 8 residential checkboxes or commercial checkboxes)
    if (activeTab === 'BUY' || activeTab === 'RENT') {
      if (
        selectedPropertyTypes.length > 0 &&
        selectedPropertyTypes.length < RESIDENTIAL_PROPERTY_OPTIONS.length
      ) {
        const typesMap = {
          FLAT: 'APARTMENT',
          BUILDER_FLOOR: 'INDEPENDENT_FLOOR',
          INDEPENDENT_HOUSE: 'INDEPENDENT_HOUSE',
          RESIDENTIAL_LAND: 'PLOT',
          STUDIO: 'STUDIO',
          FARM_HOUSE: 'FARM_HOUSE',
          SERVICED_APARTMENT: 'APARTMENT',
        };
        const mappedTypes = [
          ...new Set(selectedPropertyTypes.map((id) => typesMap[id]).filter(Boolean)),
        ];
        if (mappedTypes.length === 1) {
          query.append('propertyType', mappedTypes[0]);
        } else if (mappedTypes.length > 1) {
          mappedTypes.forEach((t) => query.append('propertyTypes', t));
          query.append('propertyType', mappedTypes[0]);
        }
      }
    } else if (activeTab === 'COMMERCIAL') {
      if (commercialMode === 'LEASE') {
        const matchedLeaseType = COMMERCIAL_LEASE_TYPES.find((t) => t.id === leasePropertyType);
        if (matchedLeaseType?.value) {
          query.append('propertyType', matchedLeaseType.value);
        }
        if (leasePropertyType === 'OFFICE_SPACES' && leaseOfficeSubType) {
          query.append('officeType', leaseOfficeSubType);
        } else if (
          leasePropertyType === 'SHOPS_RETAIL' &&
          selectedRetailSubTypes.length > 0 &&
          selectedRetailSubTypes.length < SHOPS_RETAIL_SUBTYPES.length
        ) {
          selectedRetailSubTypes.forEach((rt) => query.append('retailTypes', rt));
        } else if (
          leasePropertyType === 'OTHER_COMMERCIAL' &&
          selectedOtherCommercialSubTypes.length > 0 &&
          selectedOtherCommercialSubTypes.length < OTHER_COMMERCIAL_SUBTYPES.length
        ) {
          selectedOtherCommercialSubTypes.forEach((ot) =>
            query.append('otherCommercialTypes', ot)
          );
        } else if (
          leasePropertyType === 'FACTORY_MANUFACTURING' &&
          selectedFactorySubTypes.length > 0 &&
          selectedFactorySubTypes.length < FACTORY_MANUFACTURING_SUBTYPES.length
        ) {
          selectedFactorySubTypes.forEach((ft) => query.append('factoryTypes', ft));
        }
      } else {
        if (
          selectedCommercialTypes.length > 0 &&
          selectedCommercialTypes.length < COMMERCIAL_PROPERTY_OPTIONS.length
        ) {
          const mappedTypes = [
            ...new Set(
              selectedCommercialTypes
                .map((id) => COMMERCIAL_PROPERTY_OPTIONS.find((t) => t.id === id)?.value)
                .filter(Boolean)
            ),
          ];
          if (mappedTypes.length === 1) {
            query.append('propertyType', mappedTypes[0]);
          } else if (mappedTypes.length > 1) {
            mappedTypes.forEach((t) => query.append('propertyTypes', t));
            query.append('propertyType', mappedTypes[0]);
          }
        }
        if (selectedInvestmentOptions.length > 0) {
          selectedInvestmentOptions.forEach((opt) => query.append('investmentOptions', opt));
        }
      }
    } else if (searchParams.propertyType && activeTab !== 'PLOTS') {
      query.append('propertyType', searchParams.propertyType);
    }

    // Budget
    if (filterState.minPrice) query.append('minPrice', filterState.minPrice);
    if (filterState.maxPrice) query.append('maxPrice', filterState.maxPrice);

    // Bedroom
    if (filterState.bedrooms.length > 0) {
      const primaryBed = filterState.bedrooms[0].replace('+', '');
      query.append('bedrooms', primaryBed);
    }

    // Construction Status
    if (filterState.constructionStatus) {
      if (filterState.constructionStatus === 'Ready to Move') {
        query.append('status', 'AVAILABLE');
      } else if (filterState.constructionStatus === 'Under Construction') {
        query.append('status', 'UNDER_OFFER');
      }
      query.append('constructionStatus', filterState.constructionStatus);
    }

    // Posted By
    if (filterState.postedBy) {
      query.append('postedBy', filterState.postedBy);
    }

    // Furnishing (for Rent or other tabs)
    if (filterState.furnishing) {
      query.append('furnished', filterState.furnishing);
    }

    // Area in sq.ft. (for Commercial tab)
    if (filterState.minArea) {
      query.append('minArea', filterState.minArea);
    }
    if (filterState.maxArea) {
      query.append('maxArea', filterState.maxArea);
    }

    // Seats, Seat Types, Coworking Plan, Shops & Retail filters & Grade A Offices (for Commercial Lease mode)
    if (filterState.seats) {
      query.append('seats', filterState.seats);
    }
    if (filterState.seatTypes.length > 0) {
      filterState.seatTypes.forEach((st) => query.append('seatTypes', st));
    }
    if (filterState.coworkingPlan) {
      query.append('plan', filterState.coworkingPlan);
    }
    if (filterState.situatedIn.length > 0) {
      filterState.situatedIn.forEach((loc) => query.append('situatedIn', loc));
    }
    if (filterState.businessTypes.length > 0) {
      filterState.businessTypes.forEach((bt) => query.append('businessTypes', bt));
    }
    if (filterState.gradeAOnly) {
      query.append('gradeA', 'true');
    }

    const queryString = query.toString();
    navigate(queryString ? `/properties?${queryString}` : '/properties');
  };

  return (
    <div>
      <SEO
        title="Verified Real Estate Advisory & Premium Properties | Keystone Realty Advisor"
        description="Discover curated residential apartments, luxury villas, and prime commercial spaces with personalized guidance from trusted property advisors."
        canonicalUrl="/"
      />
      {/* Delhi NCR Flagship Projects Hero Banner & Overlapping Search Hub */}
      <section
        className="hero-99-banner-section"
        aria-label="Delhi NCR Featured Projects Showcase"
        onMouseEnter={() => setHeroPaused(true)}
        onMouseLeave={() => setHeroPaused(false)}
      >
        {/* Full-bleed Project Photography Background Slides */}
        <div className="hero-99-bg-layer" aria-hidden="true">
          {HERO_PROJECT_SLIDES.map((slide, idx) => (
            <img
              key={slide.id}
              src={slide.image}
              alt=""
              className={`hero-99-bg-img ${idx === heroSlideIdx ? 'active' : ''}`}
              loading={idx === 0 ? 'eager' : 'lazy'}
              fetchpriority={idx === 0 ? 'high' : undefined}
              onError={(e) => {
                if (e.currentTarget.dataset.fallbackApplied) return;
                e.currentTarget.dataset.fallbackApplied = '1';
                e.currentTarget.src = slide.fallbackImage || '/hero-luxury-bg.jpg';
              }}
            />
          ))}
          <div className="hero-99-bg-scrim" />
        </div>

        <div className="container hero-99-container">
          <div className="hero-99-showcase-row">
            <div className="hero-99-showcase-content">
              {/* Developer Logo, Verified Badge & RERA Row */}
              <div className="hero-99-showcase-meta">
                <div className="hero-99-badges-group">
                  <span className="hero-99-dev-logo-pill">
                    <img
                      src={activeHeroSlide.logo}
                      alt={activeHeroSlide.developer}
                      width="88"
                      height="22"
                      loading="eager"
                    />
                  </span>
                  <span className="hero-99-badge-brand">
                    {activeHeroSlide.badge}
                  </span>
                  <span className="hero-99-badge-verified">
                    <CheckCircle2 size={13} aria-hidden="true" />
                    RERA APPROVED
                  </span>
                </div>
                <span className="hero-99-rera-reg">
                  {activeHeroSlide.rera}
                </span>
              </div>

              {/* Single Stable SEO H1 (<= 70 chars) */}
              <h1 className="hero-banner-kicker">
                Verified Real Estate Advisory &amp; Delhi NCR Projects
              </h1>

              {/* Active Project Spotlight Heading */}
              <h2 className="hero-banner-title">
                {activeHeroSlide.title}
              </h2>

              {/* Active Project Subtitle */}
              <p className="hero-banner-subtitle">
                {activeHeroSlide.subtitle}
              </p>

              {/* CTA & Delhi NCR Project Switcher Bar */}
              <div className="hero-99-actions-bar">
                <Link to={activeHeroSlide.link} className="hero-banner-explore-btn">
                  {activeHeroSlide.ctaLabel} <ArrowRight size={15} aria-hidden="true" />
                </Link>

                <div className="hero-99-project-switcher" role="group" aria-label="Featured Delhi NCR projects">
                  <button
                    type="button"
                    className="hero-99-nav-arrow"
                    onClick={() =>
                      setHeroSlideIdx((prev) => (prev - 1 + HERO_PROJECT_SLIDES.length) % HERO_PROJECT_SLIDES.length)
                    }
                    aria-label="Previous project"
                  >
                    <ChevronLeft size={15} />
                  </button>

                  {HERO_PROJECT_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      className={`hero-99-project-pill ${idx === heroSlideIdx ? 'active' : ''}`}
                      onClick={() => setHeroSlideIdx(idx)}
                      aria-pressed={idx === heroSlideIdx}
                    >
                      {slide.developer}
                    </button>
                  ))}

                  <button
                    type="button"
                    className="hero-99-nav-arrow"
                    onClick={() =>
                      setHeroSlideIdx((prev) => (prev + 1) % HERO_PROJECT_SLIDES.length)
                    }
                    aria-label="Next project"
                  >
                    <ChevronRight size={15} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping 99acres Unified Search Hub */}
      <div className="hero-99-search-section">
        <div className="container hero-99-container">
          <div className="hero-99-card" ref={searchCardRef}>
            {/* Category Tabs */}
            <div className="hero-99-tabs" role="tablist" aria-label="Search Categories">
              {SEARCH_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`hero-99-tab-btn ${isActive ? 'active' : ''}`}
                    onClick={() => handleTabChange(tab.id)}
                  >
                    <span className="hero-99-tab-text">
                      {tab.label}
                      {tab.hasBadge && <span className="hero-99-tab-dot" aria-hidden="true" />}
                    </span>
                    {isActive && <span className="hero-99-tab-indicator" />}
                  </button>
                );
              })}
            </div>

            {/* Unified Search Bar */}
            <form onSubmit={handleSearchSubmit} className="hero-99-search-bar" role="search">
              {/* Commercial Mode Dropdown Trigger (Buy / Lease / Invest) matching media_1796040355407_f3392184.png */}
              {activeTab === 'COMMERCIAL' && (
                <>
                  <div className="hero-99-dropdown-wrapper">
                    <button
                      type="button"
                      className="hero-99-dropdown-trigger"
                      onClick={() => {
                        setCommModeOpen((prev) => !prev);
                        setTypeDropdownOpen(false);
                        setActivePillDropdown(null);
                      }}
                      aria-expanded={commModeOpen}
                    >
                      <span className="hero-99-dropdown-label">
                        {commercialMode === 'LEASE' ? 'Lease' : commercialMode === 'INVEST' ? 'Invest' : 'Buy'}
                      </span>
                      <ChevronDown
                        size={14}
                        className={`hero-99-chevron ${commModeOpen ? 'open' : ''}`}
                      />
                    </button>
                  </div>
                  <div className="hero-99-divider" aria-hidden="true" />
                </>
              )}

              {/* Plots Commercial Mode Dropdown Trigger (Buy / Lease) matching media_1796107500888_894cff14.png */}
              {activeTab === 'PLOTS' && plotType === 'COMMERCIAL' && (
                <>
                  <div className="hero-99-dropdown-wrapper">
                    <button
                      type="button"
                      className="hero-99-dropdown-trigger"
                      onClick={() => {
                        setPlotModeOpen((prev) => !prev);
                        setActivePillDropdown(null);
                      }}
                      aria-expanded={plotModeOpen}
                      aria-haspopup="listbox"
                    >
                      <span className="hero-99-dropdown-label">
                        {plotCommercialMode === 'LEASE' ? 'Lease' : 'Buy'}
                      </span>
                      <ChevronDown
                        size={14}
                        className={`hero-99-chevron ${plotModeOpen ? 'open' : ''}`}
                      />
                    </button>

                    {plotModeOpen && (
                      <div className="hero-99-dropdown-menu" role="listbox" style={{ minWidth: '130px' }}>
                        {[
                          { value: 'BUY', label: 'Buy' },
                          { value: 'LEASE', label: 'Lease' },
                        ].map((opt) => (
                          <button
                            key={opt.value}
                            type="button"
                            role="option"
                            aria-selected={plotCommercialMode === opt.value}
                            className={`hero-99-dropdown-item ${plotCommercialMode === opt.value ? 'selected' : ''}`}
                            onClick={() => handlePlotCommercialModeChange(opt.value)}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="hero-99-divider" aria-hidden="true" />
                </>
              )}

              {/* Property / Project Type Trigger (Static "Residential" label for New Launch matching media_1796113817063_54edc0b3.png) */}
              {activeTab === 'NEW_LAUNCH' ? (
                <div className="hero-99-static-type-label">Residential</div>
              ) : (
                <div className="hero-99-dropdown-wrapper" ref={typeDropdownRef}>
                  <button
                    type="button"
                    className="hero-99-dropdown-trigger"
                    onClick={() => {
                      setTypeDropdownOpen((prev) => !prev);
                      setActivePillDropdown(null);
                      setCommModeOpen(false);
                      setPlotModeOpen(false);
                    }}
                    aria-expanded={typeDropdownOpen}
                    aria-haspopup="listbox"
                  >
                    <span
                      className={`hero-99-dropdown-label ${activeTab === 'COMMERCIAL' && commercialMode === 'LEASE'
                        ? 'hero-99-dropdown-label--compact'
                        : ''
                        }`}
                    >
                      {currentTypeLabel}
                    </span>
                    <ChevronDown size={14} className={`hero-99-chevron ${typeDropdownOpen ? 'open' : ''}`} />
                  </button>
                </div>
              )}

              {/* Vertical Divider */}
              <div className="hero-99-divider" aria-hidden="true" />

              {/* Input Field with Search Icon */}
              <div className="hero-99-input-wrapper">
                <Search size={16} className="hero-99-search-icon" aria-hidden="true" />
                <input
                  type="text"
                  name="query"
                  className="hero-99-input"
                  placeholder={getSearchPlaceholder(activeTab)}
                  aria-label="Search locality, sector or project"
                  value={searchParams.query}
                  onChange={(e) => {
                    if (searchError) setSearchError('');
                    setSearchParams((prev) => ({ ...prev, query: e.target.value }));
                  }}
                />
              </div>

              {/* Actions: Locate, Mic, Search Button */}
              <div className="hero-99-actions">
                <button
                  type="button"
                  className="hero-99-icon-btn"
                  onClick={handleDetectLocation}
                  title="Use current location (Gurugram)"
                  aria-label="Detect current location"
                >
                  <LocateFixed size={17} />
                </button>

                <button
                  type="button"
                  className={`hero-99-icon-btn ${isListening ? 'listening' : ''}`}
                  onClick={handleVoiceSearch}
                  title={isListening ? 'Listening...' : 'Voice Search'}
                  aria-label="Voice Search"
                >
                  <Mic size={17} />
                </button>

                <button type="submit" className="hero-99-search-btn" aria-label="Search" disabled={searching}>
                  {searching ? 'Checking...' : 'Search'}
                </button>
              </div>
            </form>
            {searchError && (
              <div
                role="alert"
                style={{
                  marginTop: '0.5rem',
                  padding: '0.5rem 0.875rem',
                  borderRadius: '6px',
                  backgroundColor: '#FEF2F2',
                  border: '1px solid #FECACA',
                  color: '#B91C1C',
                  fontSize: '0.8125rem',
                  fontWeight: 500,
                }}
              >
                {searchError}
              </div>
            )}

            {/* 99acres-Style Expanded Property Types Panel (Inside Card, between Search Bar and Filter Pills) */}
            {typeDropdownOpen && (activeTab === 'BUY' || activeTab === 'RENT') && (
              <div className="hero-99-res-panel" role="region" aria-label="Residential Property Types">
                <div className="hero-99-res-header">
                  <button
                    type="button"
                    className="hero-99-clear-btn"
                    onClick={handleClearPropertyTypes}
                  >
                    Clear
                  </button>
                </div>

                <div className="hero-99-res-grid">
                  {RESIDENTIAL_PROPERTY_OPTIONS.map((item) => {
                    const isChecked = selectedPropertyTypes.includes(item.id);
                    return (
                      <label key={item.id} className="hero-99-checkbox-label">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleTogglePropertyType(item.id)}
                          className="hero-99-checkbox"
                        />
                        <span>{item.label}</span>
                      </label>
                    );
                  })}
                </div>

                <div className="hero-99-res-footer">
                  Looking for commercial properties ?{' '}
                  <button
                    type="button"
                    className="hero-99-commercial-link"
                    onClick={() => handleTabChange('COMMERCIAL')}
                  >
                    Click here
                  </button>
                </div>
              </div>
            )}

            {/* 99acres-Style Expanded Commercial Property Types & Investment Options Panel (Buy / Invest) matching media_1796042780638_252d85d3.png */}
            {typeDropdownOpen && activeTab === 'COMMERCIAL' && commercialMode !== 'LEASE' && (
              <div className="hero-99-comm-types-panel" role="region" aria-label="Commercial Property Types and Investment Options">
                <div className="hero-99-comm-types-content">
                  {/* LEFT SECTION: Property Types */}
                  <div className="hero-99-comm-types-left">
                    <div className="hero-99-comm-section-title">Property Types</div>
                    <div className="hero-99-comm-grid">
                      {COMMERCIAL_PROPERTY_OPTIONS.map((item) => {
                        const isChecked = selectedCommercialTypes.includes(item.id);
                        return (
                          <label key={item.id} className="hero-99-checkbox-label">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => handleToggleCommercialType(item.id)}
                              className="hero-99-checkbox"
                            />
                            <span>{item.label}</span>
                          </label>
                        );
                      })}
                    </div>

                    <div className="hero-99-comm-res-footer">
                      Looking for residential properties ?{' '}
                      <button
                        type="button"
                        className="hero-99-commercial-link"
                        onClick={() => handleTabChange('BUY')}
                      >
                        Click here
                      </button>
                    </div>
                  </div>

                  {/* Vertical Divider */}
                  <div className="hero-99-comm-v-divider" aria-hidden="true" />

                  {/* RIGHT SECTION: Investment Options (NEW) */}
                  <div className="hero-99-comm-types-right">
                    <div className="hero-99-comm-right-header">
                      <div className="hero-99-comm-section-title" style={{ margin: 0, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                        <span>Investment Options</span>
                        <span className="hero-99-comm-new-badge">NEW</span>
                      </div>
                      <button
                        type="button"
                        className="hero-99-clear-btn"
                        onClick={handleClearCommercialTypes}
                      >
                        Clear
                      </button>
                    </div>

                    <div className="hero-99-comm-invest-list">
                      {COMMERCIAL_INVESTMENT_OPTIONS.map((item) => {
                        const isChecked = selectedInvestmentOptions.includes(item.id);
                        return (
                          <label key={item.id} className="hero-99-checkbox-label">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => handleToggleInvestmentOption(item.id)}
                              className="hero-99-checkbox"
                            />
                            <span>{item.label}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 99acres-Style Commercial Lease Property Types Panel matching media_1796108768625_9e3aed11.png */}
            {typeDropdownOpen && activeTab === 'COMMERCIAL' && commercialMode === 'LEASE' && (
              <div className="hero-99-lease-panel" role="region" aria-label="Commercial Lease Property Types">
                <div className="hero-99-lease-header">
                  <div className="hero-99-comm-section-title" style={{ marginBottom: 0 }}>
                    Property Types
                  </div>
                  <button
                    type="button"
                    className="hero-99-clear-btn"
                    onClick={handleClearLeasePropertyTypes}
                  >
                    Clear
                  </button>
                </div>

                {/* Row 1: Category Radios */}
                <div className="hero-99-lease-radio-row">
                  {COMMERCIAL_LEASE_TYPES.map((item) => (
                    <label key={item.id} className="hero-99-comm-radio-label">
                      <input
                        type="radio"
                        name="leasePropertyType"
                        value={item.id}
                        checked={leasePropertyType === item.id}
                        onChange={() => {
                          setLeasePropertyType(item.id);
                          if (item.id === 'OFFICE_SPACES' && !leaseOfficeSubType) {
                            setLeaseOfficeSubType('READY_TO_MOVE_OFFICES');
                          }
                          if (item.id !== 'SHOPS_RETAIL' && item.id !== 'FACTORY_MANUFACTURING') {
                            setFilterState((prev) => ({
                              ...prev,
                              situatedIn: [],
                              businessTypes: [],
                            }));
                          } else {
                            setFilterState((prev) => ({
                              ...prev,
                              seats: '',
                              seatTypes: [],
                              coworkingPlan: '',
                              gradeAOnly: false,
                            }));
                          }
                          setActivePillDropdown(null);
                        }}
                        className="hero-99-comm-radio-input"
                      />
                      <span>{item.label}</span>
                    </label>
                  ))}
                </div>

                {/* Row 2: Office Space Type * Radios */}
                {leasePropertyType === 'OFFICE_SPACES' && (
                  <div className="hero-99-lease-subtypes">
                    <div className="hero-99-comm-section-title" style={{ marginBottom: '0.75rem' }}>
                      Office space type <span style={{ color: '#E11D48', marginLeft: '2px' }}>*</span>
                    </div>
                    <div className="hero-99-lease-radio-row">
                      {COMMERCIAL_LEASE_OFFICE_SUBTYPES.map((item) => (
                        <label key={item.id} className="hero-99-comm-radio-label">
                          <input
                            type="radio"
                            name="leaseOfficeSubType"
                            value={item.id}
                            checked={leaseOfficeSubType === item.id}
                            onChange={() => {
                              setLeaseOfficeSubType(item.id);
                              setActivePillDropdown(null);
                              if (item.id === 'BARE_SHELL_OFFICES') {
                                setFilterState((prev) => ({
                                  ...prev,
                                  seats: '',
                                  seatTypes: [],
                                  coworkingPlan: '',
                                }));
                              } else if (item.id === 'COWORKING_OFFICE') {
                                setMinAreaIdx(0);
                                setMaxAreaIdx(AREA_STEPS.length - 1);
                                setFilterState((prev) => ({
                                  ...prev,
                                  minArea: '',
                                  maxArea: '',
                                  gradeAOnly: false,
                                }));
                              } else {
                                setMinAreaIdx(0);
                                setMaxAreaIdx(AREA_STEPS.length - 1);
                                setFilterState((prev) => ({
                                  ...prev,
                                  minArea: '',
                                  maxArea: '',
                                  seatTypes: [],
                                  coworkingPlan: '',
                                }));
                              }
                            }}
                            className="hero-99-comm-radio-input"
                          />
                          <span>{item.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                {/* Row 2B: Shops & Retail * Checkboxes matching media_1796110627639_1c49c498.png */}
                {leasePropertyType === 'SHOPS_RETAIL' && (
                  <div className="hero-99-lease-subtypes">
                    <div className="hero-99-comm-section-title" style={{ marginBottom: '0.75rem' }}>
                      Shops &amp; Retail <span style={{ color: '#E11D48', marginLeft: '2px' }}>*</span>
                    </div>
                    <div className="hero-99-plots-subtypes-row" style={{ marginTop: 0, marginBottom: '0.9rem' }}>
                      {SHOPS_RETAIL_SUBTYPES.map((item) => {
                        const isChecked = selectedRetailSubTypes.includes(item.id);
                        return (
                          <label key={item.id} className="hero-99-checkbox-label">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => {
                                setSelectedRetailSubTypes((prev) =>
                                  prev.includes(item.id)
                                    ? prev.filter((id) => id !== item.id)
                                    : [...prev, item.id]
                                );
                              }}
                              className="hero-99-checkbox"
                            />
                            <span>{item.label}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Row 2C: Other commercial spaces * Checkboxes matching media_1796112226796_c3b7ef69.png */}
                {leasePropertyType === 'OTHER_COMMERCIAL' && (
                  <div className="hero-99-lease-subtypes">
                    <div className="hero-99-comm-section-title" style={{ marginBottom: '0.75rem' }}>
                      Other commercial spaces <span style={{ color: '#E11D48', marginLeft: '2px' }}>*</span>
                    </div>
                    <div className="hero-99-plots-subtypes-row" style={{ marginTop: 0, marginBottom: '0.9rem' }}>
                      {OTHER_COMMERCIAL_SUBTYPES.map((item) => {
                        const isChecked = selectedOtherCommercialSubTypes.includes(item.id);
                        return (
                          <label key={item.id} className="hero-99-checkbox-label">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => {
                                setSelectedOtherCommercialSubTypes((prev) =>
                                  prev.includes(item.id)
                                    ? prev.filter((id) => id !== item.id)
                                    : [...prev, item.id]
                                );
                              }}
                              className="hero-99-checkbox"
                            />
                            <span>{item.label}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Row 2D: Factory & Manufacturing * Checkboxes matching media_1796112481683_b10f7b80.png */}
                {leasePropertyType === 'FACTORY_MANUFACTURING' && (
                  <div className="hero-99-lease-subtypes">
                    <div className="hero-99-comm-section-title" style={{ marginBottom: '0.75rem' }}>
                      Factory &amp; Manufacturing <span style={{ color: '#E11D48', marginLeft: '2px' }}>*</span>
                    </div>
                    <div className="hero-99-plots-subtypes-row" style={{ marginTop: 0, marginBottom: '0.9rem' }}>
                      {FACTORY_MANUFACTURING_SUBTYPES.map((item) => {
                        const isChecked = selectedFactorySubTypes.includes(item.id);
                        return (
                          <label key={item.id} className="hero-99-checkbox-label">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => {
                                setSelectedFactorySubTypes((prev) =>
                                  prev.includes(item.id)
                                    ? prev.filter((id) => id !== item.id)
                                    : [...prev, item.id]
                                );
                              }}
                              className="hero-99-checkbox"
                            />
                            <span>{item.label}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="hero-99-comm-res-footer" style={{ paddingTop: '0.35rem', paddingBottom: '0.25rem' }}>
                  Looking for residential properties ?{' '}
                  <button
                    type="button"
                    className="hero-99-commercial-link"
                    onClick={() => handleTabChange('RENT')}
                  >
                    Click here
                  </button>
                </div>

                <div className="hero-99-comm-divider" aria-hidden="true" />

                <div className="hero-99-comm-invest-footer">
                  <span className="hero-99-comm-new-badge">NEW</span>
                  <span className="hero-99-comm-invest-text">Looking to invest?</span>{' '}
                  <button
                    type="button"
                    className="hero-99-comm-invest-btn"
                    onClick={() => {
                      handleCommercialModeChange('INVEST');
                      setTypeDropdownOpen(false);
                      setCommModeOpen(true);
                    }}
                  >
                    Click here
                  </button>
                </div>
              </div>
            )}

            {/* Plots / Land Panel matching media_1796043485381_8a9d4025.png & media_1796107500888_894cff14.png */}
            {typeDropdownOpen && activeTab === 'PLOTS' && (
              <div className="hero-99-plots-panel" role="region" aria-label="Plots and Land Options">
                <div className="hero-99-plots-title">Plots/Land</div>
                <div className="hero-99-plots-radio-row">
                  <label className="hero-99-plots-radio-label">
                    <input
                      type="radio"
                      name="plotType"
                      value="RESIDENTIAL"
                      checked={plotType === 'RESIDENTIAL'}
                      onChange={() => handlePlotTypeChange('RESIDENTIAL')}
                      className="hero-99-comm-radio-input"
                    />
                    <span>Residential Plots/Land</span>
                  </label>

                  <label className="hero-99-plots-radio-label">
                    <input
                      type="radio"
                      name="plotType"
                      value="COMMERCIAL"
                      checked={plotType === 'COMMERCIAL'}
                      onChange={() => handlePlotTypeChange('COMMERCIAL')}
                      className="hero-99-comm-radio-input"
                    />
                    <span>Commercial Plots/Land</span>
                  </label>
                </div>

                {/* Commercial Plot Subtypes Checkboxes matching media_1796107500888_894cff14.png */}
                {plotType === 'COMMERCIAL' && (
                  <div className="hero-99-plots-subtypes-row">
                    {COMMERCIAL_PLOT_SUBTYPES.map((item) => {
                      const isChecked = selectedCommercialPlotTypes.includes(item.id);
                      return (
                        <label key={item.id} className="hero-99-checkbox-label">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => handleToggleCommercialPlotType(item.id)}
                            className="hero-99-checkbox"
                          />
                          <span>{item.label}</span>
                        </label>
                      );
                    })}
                  </div>
                )}

                <div className="hero-99-comm-divider" style={{ margin: '0.85rem 0 0.5rem 0' }} />
              </div>
            )}

            {/* Projects Panel (Residential Project / Commercial Project) matching media_1796108086536_cee878b4.png */}
            {typeDropdownOpen && activeTab === 'PROJECTS' && (
              <div className="hero-99-plots-panel" role="region" aria-label="Project Options">
                <div className="hero-99-plots-title">
                  {projectCategory === 'COMMERCIAL' ? 'Commercial Project' : 'Residential Project'}
                </div>

                <div className="hero-99-plots-subtypes-row" style={{ marginTop: 0, marginBottom: '1rem' }}>
                  {PROJECT_STATUS_OPTIONS.map((item) => {
                    const isChecked = selectedProjectStatuses.includes(item.id);
                    return (
                      <label key={item.id} className="hero-99-checkbox-label">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleToggleProjectStatus(item.id)}
                          className="hero-99-checkbox"
                        />
                        <span>{item.label}</span>
                      </label>
                    );
                  })}
                </div>

                <div className="hero-99-comm-res-footer" style={{ paddingTop: 0, paddingBottom: '0.25rem' }}>
                  {projectCategory === 'RESIDENTIAL' ? (
                    <>
                      Looking for commercial projects ?{' '}
                      <button
                        type="button"
                        className="hero-99-commercial-link"
                        onClick={() => handleProjectCategorySwitch('COMMERCIAL')}
                      >
                        Click here
                      </button>
                    </>
                  ) : (
                    <>
                      Looking for residential projects ?{' '}
                      <button
                        type="button"
                        className="hero-99-commercial-link"
                        onClick={() => handleProjectCategorySwitch('RESIDENTIAL')}
                      >
                        Click here
                      </button>
                    </>
                  )}
                </div>

                <div className="hero-99-comm-divider" style={{ margin: '0.75rem 0 0.45rem 0' }} />
              </div>
            )}

            {/* Commercial Mode Panel (Buy / Lease / Invest + NEW Looking to invest? Click here) matching media_1796040355407_f3392184.png */}
            {activeTab === 'COMMERCIAL' && commModeOpen && (
              <div className="hero-99-comm-panel" role="region" aria-label="Commercial Options">
                <div className="hero-99-comm-radio-row">
                  <label className="hero-99-comm-radio-label">
                    <input
                      type="radio"
                      name="commercialMode"
                      value="BUY"
                      checked={commercialMode === 'BUY'}
                      onChange={() => handleCommercialModeChange('BUY')}
                      className="hero-99-comm-radio-input"
                    />
                    <span>Buy</span>
                  </label>

                  <label className="hero-99-comm-radio-label">
                    <input
                      type="radio"
                      name="commercialMode"
                      value="LEASE"
                      checked={commercialMode === 'LEASE'}
                      onChange={() => handleCommercialModeChange('LEASE')}
                      className="hero-99-comm-radio-input"
                    />
                    <span>Lease</span>
                  </label>

                  <label className="hero-99-comm-radio-label">
                    <input
                      type="radio"
                      name="commercialMode"
                      value="INVEST"
                      checked={commercialMode === 'INVEST'}
                      onChange={() => handleCommercialModeChange('INVEST')}
                      className="hero-99-comm-radio-input"
                    />
                    <span>Invest</span>
                  </label>
                </div>

                <div className="hero-99-comm-divider" aria-hidden="true" />

                <div className="hero-99-comm-invest-footer">
                  <span className="hero-99-comm-new-badge">NEW</span>
                  <span className="hero-99-comm-invest-text">Looking to invest?</span>{' '}
                  <button
                    type="button"
                    className="hero-99-comm-invest-btn"
                    onClick={() => handleCommercialModeChange('INVEST')}
                  >
                    Click here
                  </button>
                </div>
              </div>
            )}

            {/* Quick Filter Pills (Shown only when property type dropdown is open) */}
            {typeDropdownOpen && (activeTab === 'BUY' || activeTab === 'RENT' || activeTab === 'COMMERCIAL' || activeTab === 'PLOTS' || activeTab === 'PROJECTS') && (
              <div className="hero-99-filter-pills-container" ref={pillContainerRef}>
                <div className="hero-99-filter-pills-row">
                  {/* 1. Budget Pill (Hidden when Co-working, which shows Plans / Budget as 3rd pill) */}
                  {!isCoworkingLease && (
                    <button
                      type="button"
                      className={`hero-99-filter-pill ${activePillDropdown === 'budget' ? 'expanded' : ''} ${(filterState.minPrice || filterState.maxPrice) ? 'has-val' : ''}`}
                      onClick={() => togglePillDropdown('budget')}
                      aria-expanded={activePillDropdown === 'budget'}
                    >
                      <span>{getBudgetPillLabel()}</span>
                      {activePillDropdown === 'budget' ? (
                        <ChevronUp size={13} className="hero-99-pill-chevron" />
                      ) : (
                        <ChevronDown size={13} className="hero-99-pill-chevron" />
                      )}
                    </button>
                  )}

                  {/* 2. For COMMERCIAL (Buy/Invest, non-office Lease & Bare shell Lease), PLOTS & Commercial PROJECTS: Area Pill */}
                  {((activeTab === 'COMMERCIAL' && (commercialMode !== 'LEASE' || (leasePropertyType && leasePropertyType !== 'OFFICE_SPACES') || (leasePropertyType === 'OFFICE_SPACES' && leaseOfficeSubType === 'BARE_SHELL_OFFICES'))) || activeTab === 'PLOTS' || (activeTab === 'PROJECTS' && projectCategory === 'COMMERCIAL')) && (
                    <button
                      type="button"
                      className={`hero-99-filter-pill ${activePillDropdown === 'area' ? 'expanded' : ''} ${(filterState.minArea || filterState.maxArea) ? 'has-val' : ''}`}
                      onClick={() => togglePillDropdown('area')}
                      aria-expanded={activePillDropdown === 'area'}
                    >
                      <span>{getAreaPillLabel()}</span>
                      {activePillDropdown === 'area' ? (
                        <ChevronUp size={13} className="hero-99-pill-chevron" />
                      ) : (
                        <ChevronDown size={13} className="hero-99-pill-chevron" />
                      )}
                    </button>
                  )}

                  {/* 2B. For COMMERCIAL LEASE (Co-working office space): No. of seats, Seat Types & Plans / Budget matching media_1796109876130_c491eb1a.png */}
                  {isCoworkingLease && (
                    <>
                      <button
                        type="button"
                        className={`hero-99-filter-pill ${activePillDropdown === 'seats' ? 'expanded' : ''} ${filterState.seats ? 'has-val' : ''}`}
                        onClick={() => togglePillDropdown('seats')}
                        aria-expanded={activePillDropdown === 'seats'}
                      >
                        <span>{getSeatPillLabel()}</span>
                        {activePillDropdown === 'seats' ? (
                          <ChevronUp size={13} className="hero-99-pill-chevron" />
                        ) : (
                          <ChevronDown size={13} className="hero-99-pill-chevron" />
                        )}
                      </button>

                      <button
                        type="button"
                        className={`hero-99-filter-pill ${activePillDropdown === 'seatTypes' ? 'expanded' : ''} ${filterState.seatTypes.length > 0 ? 'has-val' : ''}`}
                        onClick={() => togglePillDropdown('seatTypes')}
                        aria-expanded={activePillDropdown === 'seatTypes'}
                      >
                        <span>{getSeatTypePillLabel()}</span>
                        {activePillDropdown === 'seatTypes' ? (
                          <ChevronUp size={13} className="hero-99-pill-chevron" />
                        ) : (
                          <ChevronDown size={13} className="hero-99-pill-chevron" />
                        )}
                      </button>

                      <button
                        type="button"
                        className={`hero-99-filter-pill ${activePillDropdown === 'budget' ? 'expanded' : ''} ${(filterState.minPrice || filterState.maxPrice || filterState.coworkingPlan) ? 'has-val' : ''}`}
                        onClick={() => togglePillDropdown('budget')}
                        aria-expanded={activePillDropdown === 'budget'}
                      >
                        <span>{getBudgetPillLabel('Plans / Budget')}</span>
                        {activePillDropdown === 'budget' ? (
                          <ChevronUp size={13} className="hero-99-pill-chevron" />
                        ) : (
                          <ChevronDown size={13} className="hero-99-pill-chevron" />
                        )}
                      </button>
                    </>
                  )}

                  {/* 2C. For COMMERCIAL LEASE (Ready to move / Bare shell Office Spaces): No. of seats & Show Grade A offices Pills */}
                  {activeTab === 'COMMERCIAL' && commercialMode === 'LEASE' && (leasePropertyType === 'OFFICE_SPACES' || !leasePropertyType) && !isCoworkingLease && (
                    <>
                      {leaseOfficeSubType !== 'BARE_SHELL_OFFICES' && (
                        <button
                          type="button"
                          className={`hero-99-filter-pill ${activePillDropdown === 'seats' ? 'expanded' : ''} ${filterState.seats ? 'has-val' : ''}`}
                          onClick={() => togglePillDropdown('seats')}
                          aria-expanded={activePillDropdown === 'seats'}
                        >
                          <span>{getSeatPillLabel()}</span>
                          {activePillDropdown === 'seats' ? (
                            <ChevronUp size={13} className="hero-99-pill-chevron" />
                          ) : (
                            <ChevronDown size={13} className="hero-99-pill-chevron" />
                          )}
                        </button>
                      )}

                      <button
                        type="button"
                        className={`hero-99-filter-pill ${filterState.gradeAOnly ? 'has-val' : ''}`}
                        onClick={() => {
                          setFilterState((prev) => ({ ...prev, gradeAOnly: !prev.gradeAOnly }));
                          setActivePillDropdown(null);
                        }}
                        aria-pressed={filterState.gradeAOnly}
                      >
                        <span>Show Grade A offices</span>
                      </button>
                    </>
                  )}

                  {/* 2. For BUY, RENT & Residential PROJECTS: Bedroom Pill */}
                  {(activeTab === 'BUY' || activeTab === 'RENT' || (activeTab === 'PROJECTS' && projectCategory === 'RESIDENTIAL')) && (
                    <button
                      type="button"
                      className={`hero-99-filter-pill ${activePillDropdown === 'bedroom' ? 'expanded' : ''} ${filterState.bedrooms.length > 0 ? 'has-val' : ''}`}
                      onClick={() => togglePillDropdown('bedroom')}
                      aria-expanded={activePillDropdown === 'bedroom'}
                    >
                      <span>{getBedroomPillLabel()}</span>
                      {activePillDropdown === 'bedroom' ? (
                        <ChevronUp size={13} className="hero-99-pill-chevron" />
                      ) : (
                        <ChevronDown size={13} className="hero-99-pill-chevron" />
                      )}
                    </button>
                  )}

                  {/* 3. For BUY & COMMERCIAL (Buy/Invest): Construction Status Pill */}
                  {(activeTab === 'BUY' || (activeTab === 'COMMERCIAL' && commercialMode !== 'LEASE')) && (
                    <button
                      type="button"
                      className={`hero-99-filter-pill ${activePillDropdown === 'construction' ? 'expanded' : ''} ${filterState.constructionStatus ? 'has-val' : ''}`}
                      onClick={() => togglePillDropdown('construction')}
                      aria-expanded={activePillDropdown === 'construction'}
                    >
                      <span>{filterState.constructionStatus || 'Construction Status'}</span>
                      {activePillDropdown === 'construction' ? (
                        <ChevronUp size={13} className="hero-99-pill-chevron" />
                      ) : (
                        <ChevronDown size={13} className="hero-99-pill-chevron" />
                      )}
                    </button>
                  )}

                  {/* 4. Posted By Pill (Not in PROJECTS tab, COMMERCIAL Lease Office mode, or Shops & Retail Lease mode) */}
                  {activeTab !== 'PROJECTS' && !(activeTab === 'COMMERCIAL' && commercialMode === 'LEASE' && (leasePropertyType === 'OFFICE_SPACES' || leasePropertyType === 'SHOPS_RETAIL' || !leasePropertyType)) && (
                    <button
                      type="button"
                      className={`hero-99-filter-pill ${activePillDropdown === 'postedBy' ? 'expanded' : ''} ${filterState.postedBy ? 'has-val' : ''}`}
                      onClick={() => togglePillDropdown('postedBy')}
                      aria-expanded={activePillDropdown === 'postedBy'}
                    >
                      <span>{filterState.postedBy ? (filterState.postedBy === 'Verified Advisor' ? 'Dealer' : filterState.postedBy) : 'Posted By'}</span>
                      {activePillDropdown === 'postedBy' ? (
                        <ChevronUp size={13} className="hero-99-pill-chevron" />
                      ) : (
                        <ChevronDown size={13} className="hero-99-pill-chevron" />
                      )}
                    </button>
                  )}

                  {/* 4B. For COMMERCIAL LEASE (Shops & Retail and Factory & Manufacturing): Situated in & Business Type Pills */}
                  {(isShopsRetailLease || isFactoryLease) && (
                    <>
                      <button
                        type="button"
                        className={`hero-99-filter-pill ${activePillDropdown === 'situatedIn' ? 'expanded' : ''} ${filterState.situatedIn.length > 0 ? 'has-val' : ''}`}
                        onClick={() => togglePillDropdown('situatedIn')}
                        aria-expanded={activePillDropdown === 'situatedIn'}
                      >
                        <span>{getSituatedInPillLabel()}</span>
                        {activePillDropdown === 'situatedIn' ? (
                          <ChevronUp size={13} className="hero-99-pill-chevron" />
                        ) : (
                          <ChevronDown size={13} className="hero-99-pill-chevron" />
                        )}
                      </button>

                      <button
                        type="button"
                        className={`hero-99-filter-pill ${activePillDropdown === 'businessType' ? 'expanded' : ''} ${filterState.businessTypes.length > 0 ? 'has-val' : ''}`}
                        onClick={() => togglePillDropdown('businessType')}
                        aria-expanded={activePillDropdown === 'businessType'}
                      >
                        <span>{getBusinessTypePillLabel()}</span>
                        {activePillDropdown === 'businessType' ? (
                          <ChevronUp size={13} className="hero-99-pill-chevron" />
                        ) : (
                          <ChevronDown size={13} className="hero-99-pill-chevron" />
                        )}
                      </button>
                    </>
                  )}

                  {/* 5. For RENT: Furnishing Pill (4th in RENT matching media_1796036411343_e4eac178.png) */}
                  {activeTab === 'RENT' && (
                    <button
                      type="button"
                      className={`hero-99-filter-pill ${activePillDropdown === 'furnishing' ? 'expanded' : ''} ${filterState.furnishing ? 'has-val' : ''}`}
                      onClick={() => togglePillDropdown('furnishing')}
                      aria-expanded={activePillDropdown === 'furnishing'}
                    >
                      <span>{getFurnishingPillLabel()}</span>
                      {activePillDropdown === 'furnishing' ? (
                        <ChevronUp size={13} className="hero-99-pill-chevron" />
                      ) : (
                        <ChevronDown size={13} className="hero-99-pill-chevron" />
                      )}
                    </button>
                  )}

                  {/* Reset all filters button */}
                  {hasAnyPillFilters && (
                    <button
                      type="button"
                      className="hero-99-pill-reset-all"
                      onClick={handleResetAllPills}
                      title="Clear all quick filters"
                    >
                      Reset Filters
                    </button>
                  )}
                </div>

                {/* Inline Expanded Filter Panel below the Pills (matching images 1-4, rent furnishing & commercial area) */}
                {activePillDropdown && (
                  <div className="hero-99-inline-filter-panel" role="region" aria-label="Quick Filter Options">
                    {/* IMAGE 1: BUDGET SLIDER / COWORKING PLANS */}
                    {activePillDropdown === 'budget' && (
                      <div className="hero-99-filter-subpanel">
                        {isCoworkingLease ? (
                          <>
                            <h3 className="hero-99-filter-heading">Choose your plan to adjust pricing</h3>
                            <div className="hero-99-chips-row">
                              {COWORKING_PLANS.map((plan) => {
                                const isSelected = filterState.coworkingPlan === plan.id;
                                return (
                                  <button
                                    key={plan.id}
                                    type="button"
                                    className={`hero-99-chip-btn ${isSelected ? 'selected' : ''}`}
                                    onClick={() => {
                                      setFilterState((prev) => ({
                                        ...prev,
                                        coworkingPlan: isSelected ? '' : plan.id,
                                      }));
                                    }}
                                  >
                                    {plan.label}
                                  </button>
                                );
                              })}
                            </div>

                            {filterState.coworkingPlan && (
                              <div style={{ marginTop: '1.15rem' }}>
                                <p className="hero-99-filter-subheading">{getBudgetSubtitle()}</p>
                                <div className="hero-99-slider-container">
                                  <div className="hero-99-slider-track-bg" />
                                  <div
                                    className="hero-99-slider-track-fill"
                                    style={{
                                      left: `${(minPriceIdx / (activePriceSteps.length - 1)) * 100}%`,
                                      width: `${((maxPriceIdx - minPriceIdx) / (activePriceSteps.length - 1)) * 100}%`,
                                    }}
                                  />
                                  <input
                                    type="range"
                                    min="0"
                                    max={activePriceSteps.length - 1}
                                    value={minPriceIdx}
                                    onChange={(e) => {
                                      const val = Math.min(Number(e.target.value), maxPriceIdx);
                                      setMinPriceIdx(val);
                                      setFilterState((prev) => ({
                                        ...prev,
                                        minPrice: val === 0 ? '' : activePriceSteps[val].value,
                                      }));
                                    }}
                                    className="hero-99-range-input"
                                    aria-label="Minimum budget"
                                  />
                                  <input
                                    type="range"
                                    min="0"
                                    max={activePriceSteps.length - 1}
                                    value={maxPriceIdx}
                                    onChange={(e) => {
                                      const val = Math.max(Number(e.target.value), minPriceIdx);
                                      setMaxPriceIdx(val);
                                      setFilterState((prev) => ({
                                        ...prev,
                                        maxPrice: val === activePriceSteps.length - 1 ? '' : activePriceSteps[val].value,
                                      }));
                                    }}
                                    className="hero-99-range-input"
                                    aria-label="Maximum budget"
                                  />
                                  <div
                                    className="hero-99-handle-badge"
                                    style={{
                                      left: `${(minPriceIdx / (activePriceSteps.length - 1)) * 100}%`,
                                      transform: minPriceIdx === 0 ? 'translateX(0%)' : 'translateX(-50%)',
                                    }}
                                  >
                                    {activePriceSteps[minPriceIdx]?.label || '1000'}
                                  </div>
                                  <div
                                    className="hero-99-handle-badge"
                                    style={{
                                      left: `${(maxPriceIdx / (activePriceSteps.length - 1)) * 100}%`,
                                      transform: maxPriceIdx === activePriceSteps.length - 1 ? 'translateX(-100%)' : 'translateX(-50%)',
                                    }}
                                  >
                                    {activePriceSteps[maxPriceIdx]?.label || '10+ Lakh'}
                                  </div>
                                </div>
                              </div>
                            )}
                          </>
                        ) : (
                          <>
                            <h3 className="hero-99-filter-heading">Select Price Range</h3>
                            <p className="hero-99-filter-subheading">{getBudgetSubtitle()}</p>

                            <div className="hero-99-slider-container">
                              <div className="hero-99-slider-track-bg" />
                              <div
                                className="hero-99-slider-track-fill"
                                style={{
                                  left: `${(minPriceIdx / (activePriceSteps.length - 1)) * 100}%`,
                                  width: `${((maxPriceIdx - minPriceIdx) / (activePriceSteps.length - 1)) * 100}%`,
                                }}
                              />

                              <input
                                type="range"
                                min="0"
                                max={activePriceSteps.length - 1}
                                value={minPriceIdx}
                                onChange={(e) => {
                                  const val = Math.min(Number(e.target.value), maxPriceIdx);
                                  setMinPriceIdx(val);
                                  setFilterState((prev) => ({
                                    ...prev,
                                    minPrice: val === 0 ? '' : activePriceSteps[val].value,
                                  }));
                                }}
                                className="hero-99-range-input"
                                aria-label="Minimum budget"
                              />

                              <input
                                type="range"
                                min="0"
                                max={activePriceSteps.length - 1}
                                value={maxPriceIdx}
                                onChange={(e) => {
                                  const val = Math.max(Number(e.target.value), minPriceIdx);
                                  setMaxPriceIdx(val);
                                  setFilterState((prev) => ({
                                    ...prev,
                                    maxPrice: val === activePriceSteps.length - 1 ? '' : activePriceSteps[val].value,
                                  }));
                                }}
                                className="hero-99-range-input"
                                aria-label="Maximum budget"
                              />

                              {/* Left Handle Badge */}
                              <div
                                className="hero-99-handle-badge"
                                style={{
                                  left: `${(minPriceIdx / (activePriceSteps.length - 1)) * 100}%`,
                                  transform: minPriceIdx === 0 ? 'translateX(0%)' : 'translateX(-50%)',
                                }}
                              >
                                {activePriceSteps[minPriceIdx]?.label || (isRentalBudget ? '1000' : '5 L')}
                              </div>

                              {/* Right Handle Badge */}
                              <div
                                className="hero-99-handle-badge"
                                style={{
                                  left: `${(maxPriceIdx / (activePriceSteps.length - 1)) * 100}%`,
                                  transform: maxPriceIdx === activePriceSteps.length - 1 ? 'translateX(-100%)' : 'translateX(-50%)',
                                }}
                              >
                                {activePriceSteps[maxPriceIdx]?.label || (isRentalBudget ? '10+ Lakh' : '100+ Crores')}
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                    )}

                    {/* COMMERCIAL, PLOTS & Commercial PROJECTS: AREA SLIDER & CHIPS */}
                    {activePillDropdown === 'area' && (activeTab === 'COMMERCIAL' || activeTab === 'PLOTS' || (activeTab === 'PROJECTS' && projectCategory === 'COMMERCIAL')) && (
                      <div className="hero-99-filter-subpanel">
                        <h3 className="hero-99-filter-heading">Select Area (sq.ft.)</h3>
                        <p className="hero-99-filter-subheading">{getAreaSubtitle()}</p>

                        <div className="hero-99-slider-container">
                          <div className="hero-99-slider-track-bg" />
                          <div
                            className="hero-99-slider-track-fill"
                            style={{
                              left: `${(minAreaIdx / (AREA_STEPS.length - 1)) * 100}%`,
                              width: `${((maxAreaIdx - minAreaIdx) / (AREA_STEPS.length - 1)) * 100}%`,
                            }}
                          />

                          <input
                            type="range"
                            min="0"
                            max={AREA_STEPS.length - 1}
                            value={minAreaIdx}
                            onChange={(e) => {
                              const val = Math.min(Number(e.target.value), maxAreaIdx);
                              setMinAreaIdx(val);
                              setFilterState((prev) => ({
                                ...prev,
                                minArea: val === 0 ? '' : AREA_STEPS[val].value,
                              }));
                            }}
                            className="hero-99-range-input"
                            aria-label="Minimum area"
                          />

                          <input
                            type="range"
                            min="0"
                            max={AREA_STEPS.length - 1}
                            value={maxAreaIdx}
                            onChange={(e) => {
                              const val = Math.max(Number(e.target.value), minAreaIdx);
                              setMaxAreaIdx(val);
                              setFilterState((prev) => ({
                                ...prev,
                                maxArea: val === AREA_STEPS.length - 1 ? '' : AREA_STEPS[val].value,
                              }));
                            }}
                            className="hero-99-range-input"
                            aria-label="Maximum area"
                          />

                          {/* Left Handle Badge */}
                          <div
                            className="hero-99-handle-badge"
                            style={{
                              left: `${(minAreaIdx / (AREA_STEPS.length - 1)) * 100}%`,
                              transform: minAreaIdx === 0 ? 'translateX(0%)' : 'translateX(-50%)',
                            }}
                          >
                            {AREA_STEPS[minAreaIdx]?.label || '100 sq.ft.'}
                          </div>

                          {/* Right Handle Badge */}
                          <div
                            className="hero-99-handle-badge"
                            style={{
                              left: `${(maxAreaIdx / (AREA_STEPS.length - 1)) * 100}%`,
                              transform: maxAreaIdx === AREA_STEPS.length - 1 ? 'translateX(-100%)' : 'translateX(-50%)',
                            }}
                          >
                            {AREA_STEPS[maxAreaIdx]?.label || '5,000+ sq.ft.'}
                          </div>
                        </div>

                        {/* Preset Area Chips */}
                        <div className="hero-99-chips-row" style={{ marginTop: '1.25rem' }}>
                          {AREA_CHIPS.map((chip) => {
                            const isSelected =
                              minAreaIdx === chip.minIdx && maxAreaIdx === chip.maxIdx;
                            return (
                              <button
                                key={chip.id}
                                type="button"
                                className={`hero-99-chip-btn ${isSelected ? 'selected' : ''}`}
                                onClick={() => {
                                  if (isSelected) {
                                    setMinAreaIdx(0);
                                    setMaxAreaIdx(AREA_STEPS.length - 1);
                                    setFilterState((prev) => ({ ...prev, minArea: '', maxArea: '' }));
                                  } else {
                                    setMinAreaIdx(chip.minIdx);
                                    setMaxAreaIdx(chip.maxIdx);
                                    setFilterState((prev) => ({
                                      ...prev,
                                      minArea: chip.minIdx === 0 && chip.id === 'under-500' ? '' : AREA_STEPS[chip.minIdx].value,
                                      maxArea: chip.maxIdx === AREA_STEPS.length - 1 && chip.id === '5000-plus' ? '' : AREA_STEPS[chip.maxIdx].value,
                                    }));
                                  }
                                }}
                              >
                                {chip.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* IMAGE 2: BEDROOM CHIPS */}
                    {activePillDropdown === 'bedroom' && (activeTab === 'BUY' || activeTab === 'RENT' || (activeTab === 'PROJECTS' && projectCategory === 'RESIDENTIAL')) && (
                      <div className="hero-99-filter-subpanel">
                        <h3 className="hero-99-filter-heading">Number of Bedrooms</h3>
                        <div className="hero-99-chips-row">
                          {BEDROOM_OPTIONS.map((item) => {
                            const isSelected = filterState.bedrooms.includes(item.id);
                            return (
                              <button
                                key={item.id}
                                type="button"
                                className={`hero-99-chip-btn ${isSelected ? 'selected' : ''}`}
                                onClick={() => {
                                  setFilterState((prev) => ({
                                    ...prev,
                                    bedrooms: isSelected
                                      ? prev.bedrooms.filter((b) => b !== item.id)
                                      : [...prev.bedrooms, item.id],
                                  }));
                                }}
                              >
                                {item.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* IMAGE 3 (BUY & COMMERCIAL): CONSTRUCTION STATUS CHIPS */}
                    {activePillDropdown === 'construction' && (activeTab === 'BUY' || activeTab === 'COMMERCIAL') && (
                      <div className="hero-99-filter-subpanel">
                        <h3 className="hero-99-filter-heading">Construction Status</h3>
                        <div className="hero-99-chips-row">
                          {CONSTRUCTION_OPTIONS.map((item) => {
                            const isSelected = filterState.constructionStatus === item.id;
                            return (
                              <button
                                key={item.id}
                                type="button"
                                className={`hero-99-chip-btn ${isSelected ? 'selected' : ''}`}
                                onClick={() => {
                                  setFilterState((prev) => ({
                                    ...prev,
                                    constructionStatus: isSelected ? '' : item.id,
                                  }));
                                }}
                              >
                                {item.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* IMAGE 4: POSTED BY CHIPS */}
                    {activePillDropdown === 'postedBy' && (
                      <div className="hero-99-filter-subpanel">
                        <h3 className="hero-99-filter-heading">Posted By</h3>
                        <div className="hero-99-chips-row">
                          {POSTED_BY_OPTIONS.map((item) => {
                            const isSelected = filterState.postedBy === item.id;
                            return (
                              <button
                                key={item.id}
                                type="button"
                                className={`hero-99-chip-btn ${isSelected ? 'selected' : ''}`}
                                onClick={() => {
                                  setFilterState((prev) => ({
                                    ...prev,
                                    postedBy: isSelected ? '' : item.id,
                                  }));
                                }}
                              >
                                {item.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* COMMERCIAL LEASE: NUMBER OF SEATS CHIPS */}
                    {activePillDropdown === 'seats' && activeTab === 'COMMERCIAL' && commercialMode === 'LEASE' && (
                      <div className="hero-99-filter-subpanel">
                        <h3 className="hero-99-filter-heading">Number of Seats</h3>
                        <div className="hero-99-chips-row">
                          {SEAT_OPTIONS.map((item) => {
                            const isSelected = filterState.seats === item.id;
                            return (
                              <button
                                key={item.id}
                                type="button"
                                className={`hero-99-chip-btn ${isSelected ? 'selected' : ''}`}
                                onClick={() => {
                                  setFilterState((prev) => ({
                                    ...prev,
                                    seats: isSelected ? '' : item.id,
                                  }));
                                }}
                              >
                                {item.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* COMMERCIAL LEASE (CO-WORKING): SEAT TYPES CHIPS matching media_1796110210238_460a40af.png */}
                    {activePillDropdown === 'seatTypes' && isCoworkingLease && (
                      <div className="hero-99-filter-subpanel">
                        <h3 className="hero-99-filter-heading">Seat Type</h3>
                        <div className="hero-99-chips-row">
                          {SEAT_TYPE_OPTIONS.map((item) => {
                            const isSelected = filterState.seatTypes.includes(item.id);
                            return (
                              <button
                                key={item.id}
                                type="button"
                                className={`hero-99-chip-btn ${isSelected ? 'selected' : ''}`}
                                onClick={() => {
                                  setFilterState((prev) => ({
                                    ...prev,
                                    seatTypes: isSelected
                                      ? prev.seatTypes.filter((st) => st !== item.id)
                                      : [...prev.seatTypes, item.id],
                                  }));
                                }}
                              >
                                {item.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* COMMERCIAL LEASE (SHOPS & RETAIL / FACTORY): SITUATED IN CHIPS */}
                    {activePillDropdown === 'situatedIn' && (isShopsRetailLease || isFactoryLease) && (
                      <div className="hero-99-filter-subpanel">
                        <h3 className="hero-99-filter-heading">Situated in</h3>
                        <div className="hero-99-chips-row">
                          {SITUATED_IN_OPTIONS.map((item) => {
                            const isSelected = filterState.situatedIn.includes(item.id);
                            return (
                              <button
                                key={item.id}
                                type="button"
                                className={`hero-99-chip-btn ${isSelected ? 'selected' : ''}`}
                                onClick={() => {
                                  setFilterState((prev) => ({
                                    ...prev,
                                    situatedIn: isSelected
                                      ? prev.situatedIn.filter((loc) => loc !== item.id)
                                      : [...prev.situatedIn, item.id],
                                  }));
                                }}
                              >
                                {item.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* COMMERCIAL LEASE (SHOPS & RETAIL / FACTORY): BUSINESS TYPE CHIPS */}
                    {activePillDropdown === 'businessType' && (isShopsRetailLease || isFactoryLease) && (
                      <div className="hero-99-filter-subpanel">
                        <h3 className="hero-99-filter-heading">Business Type</h3>
                        <div className="hero-99-chips-row">
                          {BUSINESS_TYPE_OPTIONS.map((item) => {
                            const isSelected = filterState.businessTypes.includes(item.id);
                            return (
                              <button
                                key={item.id}
                                type="button"
                                className={`hero-99-chip-btn ${isSelected ? 'selected' : ''}`}
                                onClick={() => {
                                  setFilterState((prev) => ({
                                    ...prev,
                                    businessTypes: isSelected
                                      ? prev.businessTypes.filter((bt) => bt !== item.id)
                                      : [...prev.businessTypes, item.id],
                                  }));
                                }}
                              >
                                {item.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* IMAGE 5 (RENT): FURNISHING CHIPS (matching media_1796036411343_e4eac178.png) */}
                    {activePillDropdown === 'furnishing' && activeTab === 'RENT' && (
                      <div className="hero-99-filter-subpanel">
                        <h3 className="hero-99-filter-heading">Furnishing</h3>
                        <div className="hero-99-chips-row">
                          {FURNISHING_OPTIONS.map((item) => {
                            const isSelected = filterState.furnishing === item.id;
                            return (
                              <button
                                key={item.id}
                                type="button"
                                className={`hero-99-chip-btn ${isSelected ? 'selected' : ''}`}
                                onClick={() => {
                                  setFilterState((prev) => ({
                                    ...prev,
                                    furnishing: isSelected ? '' : item.id,
                                  }));
                                }}
                              >
                                {item.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {voiceModalOpen && (
        <div
          className="hero-99-voice-overlay"
          onClick={closeVoiceModal}
          role="presentation"
        >
          <div
            className="hero-99-voice-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Voice Search"
          >
            <button
              type="button"
              className="hero-99-voice-close-btn"
              onClick={closeVoiceModal}
              aria-label="Close voice search"
            >
              <X size={22} />
            </button>

            <h3 className="hero-99-voice-title">
              {isListening
                ? 'Listening...'
                : voiceTranscript
                  ? 'Heard your search'
                  : voiceError
                    ? 'Voice Search'
                    : 'Tap mic to speak'}
            </h3>

            {voiceTranscript && (
              <div className="hero-99-voice-transcript-box" aria-live="polite">
                <span className="hero-99-voice-transcript-label">Recognizing:</span>
                <span className="hero-99-voice-transcript-text">
                  "{voiceTranscript}"
                  {isListening && <span className="hero-99-voice-cursor" aria-hidden="true" />}
                </span>
              </div>
            )}

            <div className="hero-99-voice-try-wrap">
              <div className="hero-99-voice-try-label">Try Saying</div>
              <div className="hero-99-voice-prompts" key={voicePromptIdx}>
                {VOICE_SEARCH_PROMPTS[voicePromptIdx].map((promptText) => (
                  <button
                    key={promptText}
                    type="button"
                    className="hero-99-voice-prompt-btn"
                    onClick={() => {
                      const cleanText = promptText.replace(/^["“]|["”]$/g, '');
                      setSearchParams((prev) => ({ ...prev, query: cleanText }));
                      closeVoiceModal();
                    }}
                  >
                    {promptText}
                  </button>
                ))}
              </div>
            </div>

            {voiceError && (
              <div className="hero-99-voice-error" role="alert">
                {voiceError}
              </div>
            )}

            <div className="hero-99-voice-mic-wrap">
              <button
                type="button"
                className={`hero-99-voice-mic-btn ${isListening ? 'listening' : ''}`}
                onClick={
                  isListening
                    ? () => recognitionRef.current?.stop()
                    : startVoiceRecognition
                }
                aria-label={isListening ? 'Stop listening' : 'Start listening'}
              >
                <Mic size={26} />
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
          /* Full-Bleed Delhi NCR Project Showcase Hero Banner */
          .hero-99-banner-section {
            position: relative;
            background-color: #0B1221;
            padding-top: clamp(2.1rem, 3.6vw, 3rem);
            padding-bottom: clamp(4.8rem, 6.8vw, 6rem);
            overflow: visible !important;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
            box-sizing: border-box;
          }

          .hero-99-bg-layer {
            position: absolute;
            inset: 0;
            overflow: hidden;
            z-index: 1;
            background: #0B1221;
          }

          .hero-99-bg-img {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
            object-position: center;
            opacity: 0;
            transform: scale(1.03);
            transition: opacity 0.75s ease, transform 6s ease;
          }
          .hero-99-bg-img.active {
            opacity: 1;
            transform: scale(1);
          }

          .hero-99-bg-scrim {
            position: absolute;
            inset: 0;
            background: linear-gradient(
              96deg,
              rgba(7, 12, 24, 0.90) 0%,
              rgba(10, 18, 36, 0.74) 50%,
              rgba(7, 12, 24, 0.44) 100%
            );
          }

          .hero-99-container {
            position: relative;
            z-index: 10;
            box-sizing: border-box;
          }

          .hero-99-showcase-row {
            display: flex;
            align-items: center;
            justify-content: flex-start;
            margin-bottom: clamp(1rem, 2.2vw, 1.75rem);
          }

          .hero-99-showcase-content {
            width: 100%;
            min-width: 0;
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            text-align: left;
            color: #FFFFFF;
          }

          /* Meta & Badges Row */
          .hero-99-showcase-meta {
            display: flex;
            align-items: center;
            justify-content: space-between;
            width: 100%;
            flex-wrap: wrap;
            gap: 0.5rem 0.75rem;
            margin-bottom: 0.75rem;
          }

          .hero-99-badges-group {
            display: inline-flex;
            align-items: center;
            gap: 0.55rem;
            flex-wrap: wrap;
          }

          .hero-99-dev-logo-pill {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            background: #FFFFFF;
            padding: 3px 10px;
            border-radius: 5px;
            height: 28px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.28);
          }
          .hero-99-dev-logo-pill img {
            height: 20px;
            width: auto;
            max-width: 96px;
            object-fit: contain;
            display: block;
          }

          .hero-99-badge-brand {
            background: linear-gradient(135deg, #D97706 0%, #B45309 100%);
            color: #FFFFFF;
            font-size: clamp(0.675rem, 0.8vw + 0.2rem, 0.75rem);
            font-weight: 700;
            letter-spacing: 0.05em;
            padding: 0.28rem 0.68rem;
            border-radius: 4px;
            display: inline-flex;
            align-items: center;
            gap: 0.3rem;
            box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
            white-space: nowrap;
          }

          .hero-99-badge-verified {
            background: rgba(15, 23, 42, 0.65);
            backdrop-filter: blur(6px);
            border: 1px solid rgba(255, 255, 255, 0.28);
            color: #F1F5F9;
            font-size: clamp(0.675rem, 0.8vw + 0.2rem, 0.75rem);
            font-weight: 600;
            padding: 0.25rem 0.6rem;
            border-radius: 4px;
            display: inline-flex;
            align-items: center;
            gap: 0.35rem;
            white-space: nowrap;
          }

          .hero-99-rera-reg {
            font-size: clamp(0.68rem, 1.2vw, 0.74rem);
            color: #E2E8F0;
            background: rgba(7, 12, 24, 0.45);
            padding: 0.2rem 0.55rem;
            border-radius: 4px;
            letter-spacing: 0.02em;
            word-break: break-word;
          }

          /* Main Heading */
          .hero-banner-kicker {
            font-size: 0.82rem;
            font-weight: 600;
            letter-spacing: 0.04em;
            text-transform: uppercase;
            color: #FDE68A;
            margin: 0 0 0.35rem;
          }

          .hero-banner-title {
            font-size: clamp(1.35rem, 2.3vw + 0.5rem, 2.15rem);
            font-weight: 700;
            line-height: 1.22;
            letter-spacing: -0.015em;
            color: #FFFFFF;
            max-width: 780px;
            margin-bottom: 0.5rem;
            text-shadow: 0 2px 14px rgba(0, 0, 0, 0.72);
            word-break: break-word;
          }

          /* Subtitle */
          .hero-banner-subtitle {
            font-size: clamp(0.84rem, 1vw + 0.35rem, 1rem);
            color: #E2E8F0;
            line-height: 1.45;
            max-width: 720px;
            margin-bottom: 1rem;
            text-shadow: 0 1px 6px rgba(0, 0, 0, 0.65);
            word-break: break-word;
          }

          .hero-99-actions-bar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.85rem 1.25rem;
            width: 100%;
          }

          /* Explore Now Button */
          .hero-banner-explore-btn {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            border: 1px solid rgba(255, 255, 255, 0.85);
            background: rgba(11, 18, 34, 0.52);
            backdrop-filter: blur(6px);
            color: #FFFFFF;
            font-size: 0.86rem;
            font-weight: 600;
            padding: 0.52rem 1.2rem;
            border-radius: 6px;
            text-decoration: none;
            transition: all 0.2s ease;
            white-space: nowrap;
          }
          .hero-banner-explore-btn:hover {
            background: #FFFFFF;
            color: #0F172A;
            border-color: #FFFFFF;
            transform: translateX(2px);
          }

          .hero-99-project-switcher {
            display: inline-flex;
            align-items: center;
            gap: 0.35rem;
            flex-wrap: wrap;
            background: rgba(7, 12, 24, 0.55);
            backdrop-filter: blur(8px);
            border: 1px solid rgba(255, 255, 255, 0.16);
            padding: 0.28rem 0.35rem;
            border-radius: 9999px;
          }

          .hero-99-nav-arrow {
            width: 26px;
            height: 26px;
            border-radius: 50%;
            border: none;
            background: rgba(255, 255, 255, 0.12);
            color: #FFFFFF;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: background 0.15s ease;
          }
          .hero-99-nav-arrow:hover {
            background: rgba(255, 255, 255, 0.25);
          }

          .hero-99-project-pill {
            border: none;
            background: transparent;
            color: rgba(255, 255, 255, 0.82);
            font-size: 0.76rem;
            font-weight: 600;
            padding: 0.3rem 0.72rem;
            border-radius: 9999px;
            cursor: pointer;
            white-space: nowrap;
            transition: background 0.15s ease, color 0.15s ease;
          }
          .hero-99-project-pill:hover {
            color: #FFFFFF;
            background: rgba(255, 255, 255, 0.14);
          }
          .hero-99-project-pill.active {
            background: #FFFFFF;
            color: #0F172A;
            font-weight: 700;
          }

          /* 99acres Overlapping Search Hub Section */
          .hero-99-search-section {
            position: relative;
            margin-top: clamp(-3.8rem, -5.5vw, -4.6rem);
            z-index: 40;
            margin-bottom: 2rem;
            box-sizing: border-box;
          }

          /* 99acres Unified Hero Search Card */
          .hero-99-card {
            background: #FFFFFF;
            border-radius: 16px;
            border: 1px solid rgba(0, 0, 0, 0.08);
            box-shadow: 0 16px 48px rgba(0, 0, 0, 0.16), 0 4px 14px rgba(0, 0, 0, 0.06);
            padding: clamp(0.75rem, 1.8vw, 1.15rem) clamp(0.85rem, 2vw, 1.35rem);
            width: 100%;
            max-width: 980px;
            margin: 0 auto;
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
            box-sizing: border-box;
          }

          /* Tabs Row */
          .hero-99-tabs {
            display: flex;
            align-items: center;
            justify-content: space-between;
            width: 100%;
            gap: 1rem;
            overflow-x: auto;
            scrollbar-width: none;
            -ms-overflow-style: none;
            border-bottom: 1px solid #EDF2F7;
            padding-bottom: 0.2rem;
            -webkit-overflow-scrolling: touch;
            scroll-behavior: smooth;
            box-sizing: border-box;
          }
          .hero-99-tabs::-webkit-scrollbar {
            display: none;
          }

          .hero-99-tab-btn {
            background: none;
            border: none;
            padding: 0.45rem 0.25rem 0.55rem;
            font-size: clamp(0.95rem, 1vw + 0.3rem, 1.0625rem);
            font-weight: 600;
            color: #475569;
            cursor: pointer;
            position: relative;
            display: inline-flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            white-space: nowrap;
            flex-shrink: 0;
            transition: color 0.15s ease;
            user-select: none;
            min-height: 38px;
          }
          .hero-99-tab-btn:hover {
            color: #0078DB;
          }
          .hero-99-tab-btn.active {
            color: #091E42;
            font-weight: 700;
          }

          .hero-99-tab-text {
            position: relative;
            display: inline-flex;
            align-items: center;
            gap: 3px;
          }

          /* Red dot badge on New Launch */
          .hero-99-tab-dot {
            display: inline-block;
            width: 6px;
            height: 6px;
            background-color: #E11D48;
            border-radius: 50%;
            position: relative;
            top: -5px;
          }

          /* Blue underline indicator for active tab */
          .hero-99-tab-indicator {
            position: absolute;
            bottom: -0.2rem;
            left: 0;
            right: 0;
            height: 3px;
            background-color: #0078DB;
            border-radius: 2px 2px 0 0;
          }

          /* Search Bar Container */
          .hero-99-search-bar {
            display: flex;
            align-items: center;
            background: #FFFFFF;
            border: 1px solid #CBD5E1;
            border-radius: 8px;
            padding: 0.35rem 0.45rem;
            gap: 0.45rem;
            position: relative;
            min-height: 48px;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
            transition: border-color 0.2s ease, box-shadow 0.2s ease;
            box-sizing: border-box;
          }
          .hero-99-search-bar:focus-within {
            border-color: #0078DB;
            box-shadow: 0 0 0 3px rgba(0, 120, 219, 0.18);
          }

          /* Dropdown Trigger */
          .hero-99-dropdown-wrapper {
            position: relative;
            flex-shrink: 0;
          }
          .hero-99-dropdown-trigger {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            background: none;
            border: none;
            padding: 0.4rem clamp(0.45rem, 1vw, 0.75rem);
            font-size: clamp(0.825rem, 0.8vw + 0.25rem, 0.875rem);
            font-weight: 600;
            color: #1E293B;
            cursor: pointer;
            white-space: nowrap;
            border-radius: 5px;
            transition: background-color 0.15s ease;
            min-height: 38px;
          }
          .hero-99-dropdown-trigger:hover {
            background-color: #F1F5F9;
          }
          .hero-99-static-type-label {
            display: inline-flex;
            align-items: center;
            padding: 0.4rem clamp(0.65rem, 1.2vw, 1rem);
            font-size: clamp(0.825rem, 0.8vw + 0.25rem, 0.875rem);
            font-weight: 600;
            color: #1E293B;
            white-space: nowrap;
            min-height: 38px;
            flex-shrink: 0;
            user-select: none;
          }
          .hero-99-dropdown-label {
            display: inline-block;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            max-width: 190px;
          }
          .hero-99-dropdown-label--compact {
            max-width: 82px;
          }
          .hero-99-chevron {
            color: #64748B;
            transition: transform 0.2s ease;
            flex-shrink: 0;
          }
          .hero-99-chevron.open {
            transform: rotate(180deg);
          }

          /* Dropdown Menu */
          .hero-99-dropdown-menu {
            position: absolute;
            top: calc(100% + 8px);
            left: 0;
            background: #FFFFFF;
            border: 1px solid #E2E8F0;
            border-radius: 8px;
            box-shadow: 0 12px 28px rgba(0, 0, 0, 0.15);
            min-width: 220px;
            max-width: calc(100vw - 32px);
            z-index: 100;
            padding: 0.35rem 0;
            display: flex;
            flex-direction: column;
            box-sizing: border-box;
          }
          .hero-99-dropdown-item {
            background: none;
            border: none;
            text-align: left;
            padding: 0.55rem 0.85rem;
            font-size: 0.825rem;
            font-weight: 500;
            color: #334155;
            cursor: pointer;
            transition: background-color 0.15s ease, color 0.15s ease;
            white-space: nowrap;
          }
          .hero-99-dropdown-item:hover {
            background-color: #EDF5FD;
            color: #0078DB;
          }
          .hero-99-dropdown-item.selected {
            color: #0078DB;
            font-weight: 700;
            background-color: #F0F7FF;
          }

          /* Divider */
          .hero-99-divider {
            width: 1px;
            height: 24px;
            background-color: #E2E8F0;
            flex-shrink: 0;
          }

          /* Input Area */
          .hero-99-input-wrapper {
            flex: 1;
            min-width: 0;
            display: flex;
            align-items: center;
            gap: 0.45rem;
            padding: 0 0.35rem;
            box-sizing: border-box;
          }
          .hero-99-search-icon {
            color: #64748B;
            flex-shrink: 0;
          }
          .hero-99-input {
            width: 100%;
            border: none !important;
            outline: none !important;
            background: transparent !important;
            font-size: clamp(0.85rem, 0.8vw + 0.25rem, 0.925rem) !important;
            color: #0F172A !important;
            padding: 0 !important;
            height: auto !important;
            box-shadow: none !important;
          }
          .hero-99-input::placeholder {
            color: #94A3B8;
            font-size: clamp(0.8rem, 0.8vw + 0.25rem, 0.875rem);
          }

          /* Action buttons */
          .hero-99-actions {
            display: flex;
            align-items: center;
            gap: 0.45rem;
            flex-shrink: 0;
          }

          .hero-99-icon-btn {
            width: 38px;
            height: 38px;
            border-radius: 50%;
            border: none;
            background-color: #EDF5FD;
            color: #0078DB;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: background-color 0.15s ease, transform 0.15s ease;
            flex-shrink: 0;
          }
          .hero-99-icon-btn:hover {
            background-color: #DDEEFE;
            transform: scale(1.04);
          }
          .hero-99-icon-btn.listening {
            background-color: #FEE2E2;
            color: #DC2626;
            animation: pulse 1.2s infinite ease-in-out;
          }

          .hero-99-search-btn {
            background-color: #0078DB;
            color: #FFFFFF;
            border: none;
            height: 38px;
            padding: 0 clamp(1rem, 1.8vw, 1.5rem);
            border-radius: 6px;
            font-size: clamp(0.875rem, 0.8vw + 0.25rem, 0.925rem);
            font-weight: 700;
            cursor: pointer;
            white-space: nowrap;
            transition: background-color 0.15s ease, transform 0.15s ease;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
          }
          .hero-99-search-btn:hover {
            background-color: #0066BA;
            transform: translateY(-1px);
          }

          /* 99acres Expanded Property Types Panel inside the Card */
          .hero-99-res-panel {
            width: 100%;
            background: #FFFFFF;
            padding: 0.6rem 0.25rem 0.25rem 0.25rem;
            box-sizing: border-box;
            animation: fadeInResPanel 0.2s ease-out;
          }

          @keyframes fadeInResPanel {
            from {
              opacity: 0;
              transform: translateY(-4px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .hero-99-res-header {
            display: flex;
            align-items: center;
            justify-content: flex-end;
            margin-bottom: 0.85rem;
          }

          .hero-99-clear-btn {
            background: none;
            border: none;
            color: #0078DB;
            font-size: 0.875rem;
            font-weight: 600;
            cursor: pointer;
            padding: 0;
            transition: color 0.15s ease;
          }
          .hero-99-clear-btn:hover {
            text-decoration: underline;
            color: #005FA8;
          }
          .hero-99-res-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 0.85rem 1.5rem;
            margin-bottom: 1.15rem;
          }
          .hero-99-checkbox-label {
            display: flex;
            align-items: center;
            gap: 0.55rem;
            cursor: pointer;
            font-size: clamp(0.825rem, 0.8vw + 0.25rem, 0.9rem);
            color: #1E293B;
            user-select: none;
            transition: color 0.15s ease;
          }
          .hero-99-checkbox-label:hover {
            color: #0078DB;
          }
          .hero-99-checkbox {
            width: 17px;
            height: 17px;
            accent-color: #0078DB;
            cursor: pointer;
            flex-shrink: 0;
          }
          .hero-99-res-footer {
            font-size: 0.85rem;
            color: #64748B;
            padding-bottom: 0.85rem;
            margin-bottom: 0.25rem;
            border-bottom: 1px solid #EDF2F7;
          }
          .hero-99-commercial-link {
            color: #0078DB;
            background: none;
            border: none;
            font-weight: 600;
            cursor: pointer;
            padding: 0;
            font-size: inherit;
            transition: text-decoration 0.15s ease;
          }
          .hero-99-commercial-link:hover {
            text-decoration: underline;
          }

          /* Commercial Property Types & Investment Options Panel (matching media_1796042780638_252d85d3.png) */
          .hero-99-comm-types-panel {
            width: 100%;
            background: #FFFFFF;
            padding: 0.85rem 0.25rem 0.35rem 0.25rem;
            box-sizing: border-box;
            animation: fadeInResPanel 0.2s ease-out;
          }
          .hero-99-comm-types-content {
            display: flex;
            align-items: flex-start;
            gap: 1.5rem;
          }
          .hero-99-comm-types-left {
            flex: 1.8;
            min-width: 0;
          }
          .hero-99-comm-types-right {
            flex: 1.1;
            min-width: 0;
          }
          .hero-99-comm-section-title {
            font-size: 0.95rem;
            font-weight: 700;
            color: #091E42;
            margin-bottom: 0.85rem;
            display: flex;
            align-items: center;
          }
          .hero-99-comm-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 0.85rem 1.5rem;
            margin-bottom: 1.15rem;
          }
          .hero-99-comm-res-footer {
            font-size: 0.85rem;
            color: #64748B;
            padding-top: 0.5rem;
          }
          .hero-99-comm-v-divider {
            width: 1px;
            background-color: #E2E8F0;
            align-self: stretch;
            flex-shrink: 0;
          }
          .hero-99-comm-right-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 0.85rem;
          }
          .hero-99-comm-invest-list {
            display: flex;
            flex-direction: column;
            gap: 0.85rem;
            max-height: 240px;
            overflow-y: auto;
            padding-right: 0.5rem;
          }
          .hero-99-comm-invest-list::-webkit-scrollbar {
            width: 5px;
          }
          .hero-99-comm-invest-list::-webkit-scrollbar-track {
            background: #F1F5F9;
            border-radius: 4px;
          }
          .hero-99-comm-invest-list::-webkit-scrollbar-thumb {
            background: #CBD5E1;
            border-radius: 4px;
          }
          @media (max-width: 768px) {
            .hero-99-comm-types-content {
              flex-direction: column;
              gap: 1rem;
            }
            .hero-99-comm-v-divider {
              width: 100%;
              height: 1px;
              margin: 0.5rem 0;
            }
            .hero-99-comm-grid {
              grid-template-columns: 1fr;
            }
          }

          /* Commercial Lease Property Types Panel (matching media_1796108768625_9e3aed11.png) */
          .hero-99-lease-panel {
            width: 100%;
            background: #FFFFFF;
            padding: 0.85rem 0.25rem 0.35rem 0.25rem;
            box-sizing: border-box;
            animation: fadeInResPanel 0.2s ease-out;
          }
          .hero-99-lease-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 0.9rem;
          }
          .hero-99-lease-radio-row {
            display: flex;
            align-items: center;
            flex-wrap: wrap;
            gap: 1rem clamp(1.25rem, 3.5vw, 3rem);
            margin-bottom: 1.15rem;
          }
          .hero-99-lease-subtypes {
            margin-top: 0.25rem;
          }

          /* Commercial Options Panel (matching media_1796040355407_f3392184.png) */
          .hero-99-comm-panel {
            width: 100%;
            background: #FFFFFF;
            padding: 0.85rem 0.25rem 0.35rem 0.25rem;
            box-sizing: border-box;
            animation: fadeInResPanel 0.2s ease-out;
          }
          .hero-99-comm-radio-row {
            display: flex;
            align-items: center;
            gap: clamp(1.5rem, 5vw, 4.5rem);
            margin-bottom: 0.85rem;
          }
          .hero-99-comm-radio-label {
            display: inline-flex;
            align-items: center;
            gap: 0.55rem;
            cursor: pointer;
            font-size: clamp(0.85rem, 0.8vw + 0.25rem, 0.925rem);
            font-weight: 500;
            color: #1E293B;
            user-select: none;
            transition: color 0.15s ease;
          }
          .hero-99-comm-radio-label:hover {
            color: #0078DB;
          }
          .hero-99-comm-radio-input {
            width: 17px;
            height: 17px;
            accent-color: #0078DB;
            cursor: pointer;
            margin: 0;
            flex-shrink: 0;
          }
          .hero-99-comm-divider {
            height: 1px;
            background-color: #F1F5F9;
            width: 100%;
            margin: 0.75rem 0;
          }
          .hero-99-comm-invest-footer {
            display: flex;
            align-items: center;
            gap: 0.45rem;
            font-size: 0.875rem;
            color: #334155;
            margin-bottom: 0.25rem;
          }
          .hero-99-comm-new-badge {
            background-color: #E11D48;
            color: #FFFFFF;
            font-size: 10px;
            font-weight: 800;
            padding: 1px 5px;
            border-radius: 3px;
            letter-spacing: 0.5px;
            text-transform: uppercase;
            line-height: 1.3;
          }
          .hero-99-comm-invest-text {
            color: #334155;
            font-weight: 500;
          }
          .hero-99-comm-invest-btn {
            background: none;
            border: none;
            color: #0078DB;
            font-size: 0.875rem;
            font-weight: 600;
            cursor: pointer;
            padding: 0;
            text-decoration: none;
            transition: color 0.15s ease;
          }
          .hero-99-comm-invest-btn:hover {
            text-decoration: underline;
            color: #005FA8;
          }

          /* Plots / Land Panel (matching media_1796043485381_8a9d4025.png) */
          .hero-99-plots-panel {
            width: 100%;
            background: #FFFFFF;
            padding: 0.85rem 0.25rem 0.25rem 0.25rem;
            box-sizing: border-box;
            animation: fadeInResPanel 0.2s ease-out;
          }
          .hero-99-plots-title {
            font-size: 0.95rem;
            font-weight: 700;
            color: #091E42;
            margin-bottom: 0.85rem;
          }
          .hero-99-plots-radio-row {
            display: flex;
            align-items: center;
            gap: clamp(1.5rem, 5vw, 4.5rem);
            margin-bottom: 0.5rem;
          }
          .hero-99-plots-radio-label {
            display: inline-flex;
            align-items: center;
            gap: 0.55rem;
            cursor: pointer;
            font-size: clamp(0.85rem, 0.8vw + 0.25rem, 0.925rem);
            font-weight: 500;
            color: #1E293B;
            user-select: none;
            transition: color 0.15s ease;
          }
          .hero-99-plots-radio-label:hover {
            color: #0078DB;
          }
          .hero-99-plots-subtypes-row {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 0.75rem 1.5rem;
            margin-top: 0.85rem;
            margin-bottom: 0.5rem;
          }
          @media (max-width: 768px) {
            .hero-99-plots-subtypes-row {
              grid-template-columns: 1fr;
              gap: 0.65rem;
            }
          }

          /* 4 Filter Pills Container & Row */
          .hero-99-filter-pills-container {
            width: 100%;
            position: relative;
            box-sizing: border-box;
          }
          .hero-99-filter-pills-row {
            display: flex;
            align-items: center;
            gap: 0.6rem;
            margin-top: 0.75rem;
            flex-wrap: wrap;
            position: relative;
          }
          .hero-99-filter-pill {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            background: #FFFFFF;
            border: 1px solid #CBD5E1;
            border-radius: 9999px;
            padding: 0.35rem 0.95rem;
            font-size: 0.85rem;
            font-weight: 500;
            color: #334155;
            cursor: pointer;
            transition: all 0.15s ease;
            white-space: nowrap;
            user-select: none;
          }
          .hero-99-filter-pill:hover {
            border-color: #0078DB;
            color: #0078DB;
          }
          .hero-99-filter-pill.expanded {
            background: #EBF5FF !important;
            border-color: #0078DB !important;
            color: #0A2540 !important;
            font-weight: 600;
          }
          .hero-99-filter-pill.has-val:not(.expanded) {
            background: #F0FDF4;
            border-color: #10B981;
            color: #047857;
            font-weight: 600;
          }
          .hero-99-pill-chevron {
            color: #64748B;
            transition: transform 0.2s ease;
            flex-shrink: 0;
          }
          .hero-99-filter-pill.expanded .hero-99-pill-chevron {
            color: #0A2540;
          }

          /* Inline Expanded Filter Panel directly inside Search Card (Images 1-4) */
          .hero-99-inline-filter-panel {
            width: 100%;
            padding: 1.15rem 0.25rem 0.4rem 0.25rem;
            box-sizing: border-box;
            border-top: 1px solid #EDF2F7;
            margin-top: 0.85rem;
            animation: fadeInFilterPanel 0.18s ease-out;
          }

          @keyframes fadeInFilterPanel {
            from {
              opacity: 0;
              transform: translateY(-4px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .hero-99-filter-subpanel {
            width: 100%;
            box-sizing: border-box;
          }
          .hero-99-filter-heading {
            font-size: clamp(0.9rem, 0.8vw + 0.25rem, 0.975rem);
            font-weight: 700;
            color: #0F172A;
            margin: 0 0 0.35rem 0;
            letter-spacing: -0.01em;
          }
          .hero-99-filter-subheading {
            font-size: 0.85rem;
            color: #64748B;
            margin: 0 0 1rem 0;
            font-weight: 500;
          }

          /* Dual Range Slider (Image 1: Budget) */
          .hero-99-slider-container {
            position: relative;
            width: 100%;
            height: 52px;
            display: flex;
            align-items: center;
            margin-top: 1.25rem;
            margin-bottom: 0.5rem;
            box-sizing: border-box;
          }
          .hero-99-slider-track-bg {
            position: absolute;
            left: 0;
            right: 0;
            top: 34px;
            height: 3px;
            background: #E2E8F0;
            border-radius: 2px;
          }
          .hero-99-slider-track-fill {
            position: absolute;
            top: 34px;
            height: 3px;
            background: #0078DB;
            border-radius: 2px;
            pointer-events: none;
          }
          .hero-99-range-input {
            position: absolute;
            left: 0;
            top: 18px;
            width: 100%;
            height: 32px;
            margin: 0;
            padding: 0;
            background: transparent;
            border: none;
            outline: none;
            -webkit-appearance: none;
            appearance: none;
            pointer-events: none;
            z-index: 5;
          }
          .hero-99-range-input::-webkit-slider-thumb {
            -webkit-appearance: none;
            appearance: none;
            width: 14px;
            height: 14px;
            border-radius: 50%;
            background: #0078DB;
            border: 2px solid #FFFFFF;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);
            cursor: pointer;
            pointer-events: auto;
            transition: transform 0.1s ease;
          }
          .hero-99-range-input::-webkit-slider-thumb:hover {
            transform: scale(1.2);
          }
          .hero-99-range-input::-moz-range-thumb {
            width: 14px;
            height: 14px;
            border-radius: 50%;
            background: #0078DB;
            border: 2px solid #FFFFFF;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);
            cursor: pointer;
            pointer-events: auto;
          }
          .hero-99-range-input::-moz-range-track {
            background: transparent;
            border: none;
          }
          .hero-99-handle-badge {
            position: absolute;
            top: 0px;
            background: #0A2540;
            color: #FFFFFF;
            font-size: 0.725rem;
            font-weight: 700;
            padding: 2px 7px;
            border-radius: 4px;
            white-space: nowrap;
            pointer-events: none;
            z-index: 6;
            line-height: 1.2;
            box-shadow: 0 1px 2px rgba(0, 0, 0, 0.15);
          }

          /* Rounded Chips Row (Images 2, 3, 4: Bedroom, Status, Posted By) */
          .hero-99-chips-row {
            display: flex;
            align-items: center;
            gap: 0.65rem;
            flex-wrap: wrap;
            margin-top: 0.65rem;
          }
          .hero-99-chip-btn {
            background: #FFFFFF;
            border: 1px solid #CBD5E1;
            border-radius: 9999px;
            padding: 0.45rem 1.15rem;
            font-size: 0.85rem;
            font-weight: 500;
            color: #334155;
            cursor: pointer;
            transition: all 0.15s ease;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            white-space: nowrap;
            user-select: none;
          }
          .hero-99-chip-btn:hover {
            border-color: #0078DB;
            color: #0078DB;
            background: #F8FAFC;
          }
          .hero-99-chip-btn.selected {
            background: #EBF5FF !important;
            border-color: #0078DB !important;
            color: #0078DB !important;
            font-weight: 600;
          }

          /* Reset all filters button */
          .hero-99-pill-reset-all {
            background: none;
            border: none;
            color: #DC2626;
            font-size: 0.8rem;
            font-weight: 600;
            cursor: pointer;
            padding: 0.35rem 0.5rem;
            white-space: nowrap;
            margin-left: auto;
          }
          .hero-99-pill-reset-all:hover {
            text-decoration: underline;
          }

          /* Desktop Large (>= 1200px) */
          @media (min-width: 1200px) {
            :root {
              --hero-overlap-gap: 58px;
            }
          }

          /* Tablet & Mid-Size Screens (768px to 1199px) */
          @media (min-width: 768px) and (max-width: 1199px) {
            :root {
              --hero-overlap-gap: 55px;
            }
          }

          /* Small Tablet & Phablet (640px to 767px) */
          @media (min-width: 640px) and (max-width: 767px) {
            :root {
              --hero-overlap-gap: 54px;
            }
            .hero-99-showcase-meta {
              flex-direction: column;
              align-items: flex-start;
              gap: 0.35rem;
            }
          }

          /* Smartphones (< 640px) */
          @media (max-width: 639px) {
            :root {
              --hero-overlap-gap: 75px;
            }
            .hero-99-banner-section {
              padding-top: 1.25rem;
              padding-bottom: 1.5rem !important;
            }
            .hero-99-showcase-meta {
              flex-direction: column;
              align-items: flex-start;
              gap: 0.4rem;
            }
            .hero-99-project-switcher {
              border-radius: 10px;
              width: 100%;
              justify-content: flex-start;
            }
            .hero-99-card {
              padding: 0.55rem 0.65rem 0.75rem 0.65rem;
              gap: 0.45rem;
            }
            .hero-99-tabs {
              justify-content: flex-start;
              gap: 0.45rem;
              padding-bottom: 0.15rem;
            }
            .hero-99-tab-btn {
              padding: 0.35rem 0.5rem 0.45rem;
              font-size: 0.9rem;
              min-height: 36px;
            }
            /* Clean stacked search bar for mobile */
            .hero-99-search-bar {
              flex-direction: column;
              align-items: stretch;
              padding: 0.45rem 0.5rem;
              gap: 0.4rem;
            }
            .hero-99-dropdown-wrapper {
              width: 100%;
              border-bottom: 1px solid #F1F5F9;
              padding-bottom: 0.3rem;
            }
            .hero-99-dropdown-trigger {
              width: 100%;
              justify-content: space-between;
              padding: 0.25rem 0.35rem;
              font-size: 0.85rem;
              min-height: 32px;
            }
            .hero-99-divider {
              display: none;
            }
            .hero-99-input-wrapper {
              width: 100%;
              min-width: 0;
              padding: 0.25rem 0.25rem;
            }
            .hero-99-input {
              /* 16px prevents iOS Safari auto-zoom on mobile */
              font-size: 16px !important;
            }
            .hero-99-actions {
              width: 100%;
              gap: 0.5rem;
              margin-top: 0.15rem;
            }
            .hero-99-search-btn {
              flex: 1;
              height: 38px;
            }
            .hero-99-res-panel {
              padding: 0.5rem 0.15rem;
            }
            .hero-99-res-grid {
              grid-template-columns: repeat(2, 1fr);
              gap: 0.65rem 0.5rem;
            }
            .hero-99-filter-pills-row {
              flex-wrap: nowrap;
              overflow-x: auto;
              -webkit-overflow-scrolling: touch;
              padding-bottom: 0.35rem;
              scrollbar-width: none;
            }
            .hero-99-filter-pills-row::-webkit-scrollbar {
              display: none;
            }
            .hero-99-chips-row {
              gap: 0.5rem;
            }
            .hero-99-chip-btn {
              padding: 0.35rem 0.85rem;
              font-size: 0.8rem;
            }
          }

          /* 99acres-Style Voice Search Modal */
          .hero-99-voice-overlay {
            position: fixed;
            inset: 0;
            z-index: 9999;
            background: rgba(15, 23, 42, 0.45);
            backdrop-filter: blur(2px);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 1rem;
            animation: voiceOverlayIn 0.2s ease-out;
          }

          .hero-99-voice-modal {
            position: relative;
            width: 100%;
            max-width: 680px;
            background: #ffffff;
            border-radius: 14px;
            box-shadow: 0 24px 56px rgba(15, 23, 42, 0.22);
            padding: 3rem 2rem 2.75rem;
            text-align: center;
            color: #091e42;
            animation: voiceModalIn 0.22s ease-out;
          }

          .hero-99-voice-close-btn {
            position: absolute;
            top: 1.1rem;
            right: 1.25rem;
            width: 36px;
            height: 36px;
            border: none;
            background: transparent;
            color: #42526e;
            border-radius: 50%;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: background 0.15s ease, color 0.15s ease;
          }

          .hero-99-voice-close-btn:hover {
            background: #f4f5f7;
            color: #091e42;
          }

          .hero-99-voice-title {
            margin: 0 0 1.25rem;
            font-size: 1.65rem;
            font-weight: 700;
            color: #091e42;
            letter-spacing: -0.01em;
          }

          .hero-99-voice-transcript-box {
            margin: 0 auto 1.35rem;
            max-width: 520px;
            background: #f0f7ff;
            border: 1px solid #cce4ff;
            border-radius: 10px;
            padding: 0.75rem 1.1rem;
            display: flex;
            flex-direction: column;
            gap: 0.25rem;
          }

          .hero-99-voice-transcript-label {
            font-size: 0.75rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: #0078db;
          }

          .hero-99-voice-transcript-text {
            font-size: 1.05rem;
            font-weight: 600;
            color: #091e42;
            word-break: break-word;
          }

          .hero-99-voice-cursor {
            display: inline-block;
            width: 2px;
            height: 1em;
            background: #0078db;
            margin-left: 3px;
            vertical-align: -2px;
            animation: voiceCursorBlink 0.9s steps(2, start) infinite;
          }

          .hero-99-voice-try-wrap {
            margin-bottom: 2.25rem;
          }

          .hero-99-voice-try-label {
            font-size: 0.9rem;
            font-weight: 600;
            color: #6b778c;
            margin-bottom: 0.65rem;
          }

          .hero-99-voice-prompts {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 0.3rem;
            animation: voicePromptFade 0.35s ease;
          }

          .hero-99-voice-prompt-btn {
            border: none;
            background: transparent;
            color: #7a869a;
            font-size: 1.02rem;
            font-weight: 500;
            line-height: 1.5;
            cursor: pointer;
            padding: 0.15rem 0.65rem;
            border-radius: 6px;
            transition: color 0.15s ease, background 0.15s ease;
          }

          .hero-99-voice-prompt-btn:hover {
            color: #0078db;
            background: #f4f8fd;
          }

          .hero-99-voice-error {
            margin: -1.1rem auto 1.5rem;
            max-width: 460px;
            padding: 0.55rem 0.9rem;
            border-radius: 8px;
            background: #fff5f5;
            border: 1px solid #fed7d7;
            color: #c53030;
            font-size: 0.875rem;
            font-weight: 500;
          }

          .hero-99-voice-mic-wrap {
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 0.5rem 0;
          }

          .hero-99-voice-mic-btn {
            position: relative;
            width: 68px;
            height: 68px;
            border-radius: 50%;
            border: none;
            background: #0078db;
            color: #ffffff;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            box-shadow: 0 0 0 8px rgba(0, 120, 219, 0.18), 0 0 0 18px rgba(0, 120, 219, 0.08);
            transition: transform 0.18s ease, background 0.18s ease;
          }

          .hero-99-voice-mic-btn:hover {
            background: #0066bd;
            transform: scale(1.03);
          }

          .hero-99-voice-mic-btn.listening {
            animation: voiceMicPulse 1.5s ease-in-out infinite;
          }

          @keyframes voiceMicPulse {
            0% {
              box-shadow: 0 0 0 8px rgba(0, 120, 219, 0.22), 0 0 0 18px rgba(0, 120, 219, 0.1);
            }
            50% {
              box-shadow: 0 0 0 14px rgba(0, 120, 219, 0.16), 0 0 0 28px rgba(0, 120, 219, 0.05);
            }
            100% {
              box-shadow: 0 0 0 8px rgba(0, 120, 219, 0.22), 0 0 0 18px rgba(0, 120, 219, 0.1);
            }
          }

          @keyframes voicePromptFade {
            from {
              opacity: 0;
              transform: translateY(4px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes voiceCursorBlink {
            to {
              visibility: hidden;
            }
          }

          @keyframes voiceOverlayIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }

          @keyframes voiceModalIn {
            from {
              opacity: 0;
              transform: scale(0.96);
            }
            to {
              opacity: 1;
              transform: scale(1);
            }
          }

          @media (max-width: 640px) {
            .hero-99-voice-modal {
              padding: 2.5rem 1.25rem 2.25rem;
            }
            .hero-99-voice-title {
              font-size: 1.4rem;
            }
            .hero-99-voice-prompt-btn {
              font-size: 0.95rem;
            }
          }
        `}</style>

      {/* Property Categories exploration */}
      <section className="section-sm" aria-label="Property Categories" style={{ backgroundColor: '#FFFFFF', borderBottom: '1px solid var(--border-color)', paddingTop: '2.5rem' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(135px, 1fr))', gap: '0.75rem' }}>
            {PROPERTY_CATEGORIES.map((item) => (
              <Link
                key={item.type}
                to={`/properties?propertyType=${item.type}`}
                className="card"
                style={{
                  padding: '1.25rem 1rem',
                  textAlign: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '0.5rem',
                  textDecoration: 'none',
                  border: '1px solid var(--border-color)',
                  backgroundColor: '#FFFFFF',
                }}
              >
                <div
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-gold-50)',
                    color: 'var(--color-gold-600)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <item.icon size={20} aria-hidden="true" />
                </div>
                <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                  {item.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About Us & The Keystone Advantage Section */}
      <section className="section" style={{ backgroundColor: '#FFFFFF', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container" style={{ maxWidth: '1140px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 1fr', gap: '2.5rem', alignItems: 'center' }} className="about-grid">
            <div>
              <span className="section-subtitle">About Keystone Realty Advisor</span>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '1.25rem' }}>
                How Keystone Realty Advisor Works
              </h2>
              <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '1.25rem' }}>
                <strong>Keystone Realty Advisor</strong> advises buyers, tenants and investors on premier residential and commercial properties, from initial shortlisting to private viewings.
              </p>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '2rem' }}>
                For any listing, ask the advisor which documents are available (for projects, the RERA registration; for resale, ownership papers and society dues) and check them yourself or with your lawyer before you pay.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <CheckCircle2 size={20} color="var(--color-gold-500)" aria-hidden="true" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.875rem', color: 'var(--text-primary)' }}>Shortlisting support</strong>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Narrow options by budget, BHK and area</span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <Lock size={20} color="var(--color-gold-500)" aria-hidden="true" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.875rem', color: 'var(--text-primary)' }}>Direct advisor contact</strong>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Enquiries go straight to an advisor</span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <FileCheck2 size={20} color="var(--color-gold-500)" aria-hidden="true" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.875rem', color: 'var(--text-primary)' }}>Document checklist</strong>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Know which papers to ask for</span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <TrendingUp size={20} color="var(--color-gold-500)" aria-hidden="true" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.875rem', color: 'var(--text-primary)' }}>Site visits</strong>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Arrange viewings through the desk</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Credibility & Metrics Showcase Card */}
            <div
              style={{
                backgroundColor: 'var(--color-dark-950)',
                color: '#FFFFFF',
                borderRadius: 'var(--radius-lg)',
                padding: '2.25rem',
                border: '1px solid #1E293B',
                boxShadow: 'var(--shadow-xl)',
                position: 'relative',
              }}
            >
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-gold-400)', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.04em', marginBottom: '1rem' }}>
                <Award size={16} aria-hidden="true" />
                <span>What to expect</span>
              </div>

              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#FFFFFF', marginBottom: '1.25rem', lineHeight: 1.35 }}>
                Advice from first enquiry to site visit
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem', borderTop: '1px solid rgba(212, 175, 55, 0.4)', paddingTop: '1.25rem' }}>
                <div>
                  <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--color-gold-400)', fontFamily: 'var(--font-display)' }}>Buy</div>
                  <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginTop: '6px' }}>Residential and commercial purchases</div>
                </div>
                <div>
                  <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--color-gold-400)', fontFamily: 'var(--font-display)' }}>Rent</div>
                  <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginTop: '6px' }}>Flats, floors and villas</div>
                </div>
                <div>
                  <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--color-gold-400)', fontFamily: 'var(--font-display)' }}>Lease</div>
                  <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginTop: '6px' }}>Office and retail space</div>
                </div>
                <div>
                  <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--color-gold-400)', fontFamily: 'var(--font-display)' }}>Advise</div>
                  <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginTop: '6px' }}>Consultations by appointment</div>
                </div>
              </div>

              <Link to="/contact" className="btn btn-primary btn-block" style={{ justifyContent: 'center', height: '46px', marginTop: '0.5rem' }}>
                Schedule a Confidential Consultation
              </Link>
            </div>
          </div>
        </div>

        <style>{`
          @media (max-width: 900px) {
            .about-grid {
              grid-template-columns: 1fr !important;
              gap: 2rem !important;
            }
          }
        `}</style>
      </section>

      {/* Featured Real Estate Projects Section */}
      {featuredProjects && featuredProjects.length > 0 && (
        <section className="section" style={{ backgroundColor: 'var(--bg-primary)', borderBottom: '1px solid var(--border-color)' }}>
          <div className="container">
            <div className="cards-section-header" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <span className="section-subtitle">Development Portfolio</span>
                <h2 className="section-title" style={{ marginBottom: 0 }}>Featured Real Estate Projects</h2>
              </div>
              <Link to="/projects" className="btn btn-outline" style={{ gap: '0.5rem' }}>
                <span>Explore All Projects</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <div className="home-projects-grid mobile-cards-scroll">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Properties Section - Displayed during loading or when properties exist */}
      {(loading || (featuredProperties && featuredProperties.length > 0)) && (
        <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
          <div className="container">
            <div className="cards-section-header" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <span className="section-subtitle">Portfolio Showcase</span>
                <h2 className="section-title" style={{ marginBottom: 0 }}>Available Properties</h2>
              </div>
              <Link to="/properties" className="btn btn-outline" style={{ gap: '0.5rem' }}>
                <span>View All Properties</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <PropertyGrid
              properties={featuredProperties}
              loading={loading}
              columns={3}
              horizontalScrollOnMobile={true}
            />
          </div>
        </section>
      )}

      {/* Popular Property Searches - Internal Links to High-Intent Landing Pages */}
      <section className="section" style={{ paddingTop: '2.5rem', paddingBottom: '2.5rem', backgroundColor: '#FFFFFF', borderTop: '1px solid var(--border-color)' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
            <div>
              <span className="section-subtitle">Popular Searches</span>
              <h2 className="section-title" style={{ fontSize: '1.5rem', marginBottom: 0 }}>Explore Flats &amp; Builder Floors in Delhi NCR</h2>
            </div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <Link to="/3-bhk-flats-in-gurgaon" className="btn btn-secondary btn-sm">3 BHK Flats in Gurgaon</Link>
            <Link to="/4-bhk-flats-in-gurgaon" className="btn btn-secondary btn-sm">4 BHK Flats in Gurgaon</Link>
            <Link to="/flats-for-sale-in-gurugram" className="btn btn-secondary btn-sm">Flats for Sale in Gurgaon</Link>
            <Link to="/builder-floors-in-gurgaon" className="btn btn-secondary btn-sm">Builder Floors in Gurgaon</Link>
            <Link to="/flats-for-sale-in-noida" className="btn btn-secondary btn-sm">Flats for Sale in Noida</Link>
            <Link to="/flats-for-sale-in-dwarka" className="btn btn-secondary btn-sm">Flats for Sale in Dwarka</Link>
          </div>
        </div>
      </section>

      {/* Developer Projects Ticker Strip - Just Above Footer */}
      <DeveloperTicker />
    </div>
  );
}
