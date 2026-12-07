import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import {
  Heart,
  User,
  LogOut,
  LayoutDashboard,
  ShieldCheck,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  ArrowLeft,
  Search,
  LocateFixed,
  Mic,
} from 'lucide-react';

const STICKY_CITIES = [
  'Gurugram',
  'Delhi South West',
  'South Delhi',
  'Noida',
  'Dwarka Expressway',
  'Golf Course Road',
  'Sohna Road',
  'Delhi NCR',
];

const POPULAR_TOP_CITIES = [
  'Delhi NCR', 'Noida', 'Gurgaon', 'Mumbai', 'Bangalore', 'Hyderabad',
  'Chennai', 'Pune', 'Kolkata', 'Ahmedabad', 'Chandigarh', 'Lucknow',
  'Jaipur',
];

const OTHER_TOP_CITIES = [
  'Agra', 'Alapuzzha', 'Allahabad', 'Ambala', 'Amritsar', 'Anand',
  'Aurangabad', 'Belgaum', 'Bharuch', 'Bhopal', 'Bhubaneswar', 'Calicut',
  'Coimbatore', 'Daman / Diu', 'Darjeeling', 'Dehradun', 'Dharwad', 'Durgapur',
  'Goa', 'Guntur', 'Guwahati', 'Gwalior', 'Haridwar', 'Hubli',
  'Indore', 'Jabalpur', 'Jalandar', 'Kanpur', 'Karnal', 'Kochi',
  'Kolhapur', 'Kota', 'Ludhiana', 'Madurai', 'Mangalore', 'Mathura',
  'Meerut', 'Mysore', 'Nadiad', 'Nagpur', 'Nasik', 'Pallakad',
  'Panipat', 'Patiala', 'Patna', 'Pondicherry', 'Raipur', 'Rajkot',
  'Ranchi', 'Ratnagiri', 'Rohtak', 'Salem', 'Shimla', 'Siliguri',
  'Solan', 'Sonipat', 'Surat', 'Trichy', 'Trivandrum', 'Thrissur',
  'Udaipur', 'Vadodara', 'Valsad', 'Vapi', 'Varanasi', 'Vijayawada',
  'Visakhapatnam',
];

const EXPLORE_TABS = [
  { id: 'BUY', label: 'Buy', prefix: 'Buy in' },
  { id: 'RENT', label: 'Rent / Lease', prefix: 'Rent in' },
  { id: 'PLOTS', label: 'Plots/Land', prefix: 'Plots in' },
];

const EXPLORE_CATEGORIES = ['Residential', 'Commercial'];

const RECENT_EXPLORE_KEY = 'ks_recent_explore_cities';

const STICKY_MODES = [
  { id: 'BUY', label: 'Buy' },
  { id: 'RENT', label: 'Rent' },
  { id: 'NEW_LAUNCH', label: 'New Launch' },
  { id: 'COMMERCIAL', label: 'Commercial' },
  { id: 'PLOTS', label: 'Plots/Land' },
  { id: 'PROJECTS', label: 'Projects' },
];

const STICKY_VOICE_PROMPTS = [
  ['“3BHK flats in Sector 63A Gurugram”', '“Ready to move apartments near Golf Course Road”'],
  ['“Luxury villas for sale in DLF Phase 5”', '“Office space for lease on Sohna Road”'],
  ['“Flats for rent in Delhi South West”', '“New launch projects on Dwarka Expressway”'],
];

export default function Navbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // 99acres-style sticky scrolled bar state
  const [topCity, setTopCity] = useState('All India');
  const [topCityOpen, setTopCityOpen] = useState(false);
  const [stickyCity, setStickyCity] = useState('Gurugram');
  const [stickyCityOpen, setStickyCityOpen] = useState(false);
  const [stickyMode, setStickyMode] = useState('BUY');
  const [stickyModeOpen, setStickyModeOpen] = useState(false);
  const [stickyQuery, setStickyQuery] = useState('');

  // Explore real estate popover state (Buy, Rent / Lease, Plots/Land — no PG)
  const [exploreTab, setExploreTab] = useState('BUY');
  const [exploreCategory, setExploreCategory] = useState('Residential');
  const [exploreCategoryOpen, setExploreCategoryOpen] = useState(false);
  const [exploreCityInput, setExploreCityInput] = useState('');
  const [showTopCities, setShowTopCities] = useState(false);
  const [recentExploreCities, setRecentExploreCities] = useState(() => {
    if (typeof window === 'undefined') return STICKY_CITIES;
    try {
      const saved = JSON.parse(localStorage.getItem(RECENT_EXPLORE_KEY) || '[]');
      if (Array.isArray(saved) && saved.length > 0) {
        const merged = [
          ...saved.filter((c) => typeof c === 'string' && c.trim()),
          ...STICKY_CITIES.filter((c) => !saved.includes(c)),
        ];
        return merged.slice(0, 8);
      }
    } catch {
      // Ignore malformed storage
    }
    return STICKY_CITIES;
  });

  // Voice search modal state for sticky header
  const [voiceModalOpen, setVoiceModalOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceTranscript, setVoiceTranscript] = useState('');
  const [voiceError, setVoiceError] = useState('');
  const [voicePromptIdx, setVoicePromptIdx] = useState(0);

  const headerRef = useRef(null);
  const recognitionRef = useRef(null);
  const voiceTimerRef = useRef(null);
  const exploreChipsRef = useRef(null);

  const navigate = useNavigate();
  const location = useLocation();

  // Detect scroll across window/document/body (handles html+body overflow-x:hidden)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const getScrollTop = () =>
      Math.max(
        window.scrollY || 0,
        window.pageYOffset || 0,
        document.documentElement?.scrollTop || 0,
        document.body?.scrollTop || 0
      );

    const isDetailPage =
      (location.pathname.startsWith('/projects/') && location.pathname !== '/projects/') ||
      (location.pathname.startsWith('/properties/') && location.pathname !== '/properties/');
    if (isDetailPage) {
      setIsScrolled(true);
      return undefined;
    }

    const onScroll = () => {
      const y = getScrollTop();
      const enterThreshold = location.pathname === '/' ? 240 : 120;
      const exitThreshold = location.pathname === '/' ? 160 : 70;
      setIsScrolled((prev) => {
        if (!prev && y > enterThreshold) return true;
        if (prev && y < exitThreshold) return false;
        return prev;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('scroll', onScroll, { passive: true, capture: true });
    document.body?.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('scroll', onScroll, { capture: true });
      document.body?.removeEventListener('scroll', onScroll);
    };
  }, [location.pathname]);

  // Close open header dropdowns on route change or scrolled state transition
  useEffect(() => {
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
    setTopCityOpen(false);
    setStickyCityOpen(false);
    setStickyModeOpen(false);
    setExploreCategoryOpen(false);
    setShowTopCities(false);
  }, [location.pathname, location.search, isScrolled]);

  // Close dropdowns when clicking outside header or pressing Escape
  useEffect(() => {
    const handleOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setUserDropdownOpen(false);
        setTopCityOpen(false);
        setStickyCityOpen(false);
        setStickyModeOpen(false);
        setExploreCategoryOpen(false);
        setShowTopCities(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setUserDropdownOpen(false);
        setTopCityOpen(false);
        setStickyCityOpen(false);
        setStickyModeOpen(false);
        setExploreCategoryOpen(false);
        setShowTopCities(false);
        setMobileMenuOpen(false);
        if (voiceModalOpen) closeVoiceModal();
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [voiceModalOpen]);

  // Rotate voice prompt suggestions while modal is open
  useEffect(() => {
    if (!voiceModalOpen) return;
    const id = setInterval(() => {
      setVoicePromptIdx((prev) => (prev + 1) % STICKY_VOICE_PROMPTS.length);
    }, 2600);
    return () => clearInterval(id);
  }, [voiceModalOpen]);

  // Cleanup active voice session on unmount
  useEffect(() => {
    return () => {
      if (voiceTimerRef.current) clearTimeout(voiceTimerRef.current);
      try {
        recognitionRef.current?.abort();
      } catch {
        // Ignore cleanup errors
      }
    };
  }, []);

  const handleLogout = () => {
    logout();
    setUserDropdownOpen(false);
    navigate('/login');
  };

  const appendLocationFilter = (params, rawLocation, existingQuery = '') => {
    const clean = (rawLocation || '').trim();
    if (!clean || clean === 'Delhi NCR' || clean === 'All India') return;
    const microMarketMap = {
      'south delhi': { city: 'Delhi', locality: 'South Delhi' },
      'delhi south west': { city: 'Delhi', locality: 'Dwarka' },
      'dwarka expressway': { city: 'Gurgaon', locality: 'Dwarka Expressway' },
      'golf course road': { city: 'Gurgaon', locality: 'Golf Course Road' },
      'sohna road': { city: 'Gurgaon', locality: 'Sohna Road' },
    };
    const mapped = microMarketMap[clean.toLowerCase()];
    if (mapped) {
      params.append('city', mapped.city);
      if (!existingQuery) {
        params.append('query', mapped.locality);
      }
      return;
    }
    if (!existingQuery.toLowerCase().includes(clean.toLowerCase())) {
      params.append('city', clean);
    }
  };

  const handleStickySearchSubmit = (e) => {
    e.preventDefault();
    setStickyCityOpen(false);
    setStickyModeOpen(false);

    const params = new URLSearchParams();
    const trimmedQuery = stickyQuery.trim();
    if (trimmedQuery) {
      params.append('query', trimmedQuery);
    }

    if (stickyMode === 'NEW_LAUNCH') {
      params.append('status', 'UPCOMING');
      appendLocationFilter(params, stickyCity, trimmedQuery);
      navigate(`/projects${params.toString() ? `?${params.toString()}` : ''}`);
      return;
    }

    if (stickyMode === 'PROJECTS') {
      appendLocationFilter(params, stickyCity, trimmedQuery);
      navigate(`/projects${params.toString() ? `?${params.toString()}` : ''}`);
      return;
    }

    if (stickyMode === 'BUY') {
      params.append('listingType', 'SALE');
    } else if (stickyMode === 'RENT') {
      params.append('listingType', 'RENT');
    } else if (stickyMode === 'COMMERCIAL') {
      params.append('propertyCategory', 'Commercial');
    } else if (stickyMode === 'PLOTS') {
      params.append('propertyType', 'PLOT');
    }

    appendLocationFilter(params, stickyCity, trimmedQuery);

    navigate(`/properties${params.toString() ? `?${params.toString()}` : ''}`);
  };

  const recordRecentCity = (cityName) => {
    const clean = (cityName || '').trim();
    if (!clean) return;
    setStickyCity(clean);
    setTopCity(clean);
    if (clean === 'All India') return;
    setRecentExploreCities((prev) => {
      const next = [clean, ...prev.filter((c) => c.toLowerCase() !== clean.toLowerCase())].slice(0, 8);
      try {
        localStorage.setItem(RECENT_EXPLORE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  const handleExploreNavigate = ({
    tab = exploreTab,
    category = exploreCategory,
    city = exploreCityInput.trim() || stickyCity,
  } = {}) => {
    const params = new URLSearchParams();
    if (tab === 'BUY') {
      params.append('listingType', 'SALE');
      setStickyMode(category === 'Commercial' ? 'COMMERCIAL' : 'BUY');
    } else if (tab === 'RENT') {
      params.append('listingType', 'RENT');
      setStickyMode('RENT');
    } else if (tab === 'PLOTS') {
      params.append('propertyType', 'PLOT');
      setStickyMode('PLOTS');
    }

    if (category) {
      params.append('propertyCategory', category);
    }

    const cleanCity = (city || '').trim();
    if (cleanCity) {
      recordRecentCity(cleanCity);
      appendLocationFilter(params, cleanCity);
    }

    setTopCityOpen(false);
    setStickyCityOpen(false);
    setExploreCategoryOpen(false);
    setShowTopCities(false);
    setExploreCityInput('');
    navigate(`/properties${params.toString() ? `?${params.toString()}` : ''}`);
  };

  const handleStickyDetectLocation = () => {
    setStickyQuery((prev) => (prev.trim() === 'Gurugram' ? 'Sector 63A, Gurugram' : 'Gurugram'));
  };

  const closeVoiceModal = () => {
    if (voiceTimerRef.current) {
      clearTimeout(voiceTimerRef.current);
      voiceTimerRef.current = null;
    }
    try {
      recognitionRef.current?.stop();
    } catch {
      // Ignore stop error
    }
    setIsListening(false);
    setVoiceModalOpen(false);
  };

  const startVoiceRecognition = () => {
    if (typeof window === 'undefined') return;
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setVoiceError('Voice search is supported in Chrome, Edge, or Safari browsers.');
      setIsListening(false);
      return;
    }

    if (voiceTimerRef.current) {
      clearTimeout(voiceTimerRef.current);
      voiceTimerRef.current = null;
    }

    try {
      recognitionRef.current?.abort();
    } catch {
      // Ignore abort error
    }

    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;
    recognition.lang = 'en-IN';
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    setVoiceError('');
    setVoiceTranscript('');
    setIsListening(true);

    recognition.onresult = (event) => {
      let combined = '';
      let hasFinal = false;
      for (let i = 0; i < event.results.length; i++) {
        combined += event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          hasFinal = true;
        }
      }
      const cleaned = combined.trim();
      setVoiceTranscript(cleaned);
      if (cleaned) {
        setStickyQuery(cleaned);
      }
      if (hasFinal && cleaned) {
        voiceTimerRef.current = setTimeout(() => {
          setIsListening(false);
          setVoiceModalOpen(false);
        }, 700);
      }
    };

    recognition.onerror = (event) => {
      setIsListening(false);
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        setVoiceError('Microphone permission denied. Please allow mic access and try again.');
      } else if (event.error === 'no-speech') {
        setVoiceError('No speech detected. Tap the mic and speak again.');
      } else if (event.error !== 'aborted') {
        setVoiceError('Could not recognize speech. Please try again.');
      }
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    try {
      recognition.start();
    } catch {
      setIsListening(false);
      setVoiceError('Unable to start microphone right now.');
    }
  };

  const handleOpenVoiceModal = () => {
    setVoiceModalOpen(true);
    setVoiceTranscript('');
    setVoiceError('');
    setVoicePromptIdx(0);
    startVoiceRecognition();
  };

  const activeModeLabel = STICKY_MODES.find((m) => m.id === stickyMode)?.label || 'Buy';
  const LOCATION_PREFIX_MAP = {
    BUY: 'Buy in',
    RENT: 'Rent in',
    NEW_LAUNCH: 'New in',
    COMMERCIAL: 'Commercial in',
    PLOTS: 'Plots in',
    PROJECTS: 'Projects in',
  };
  const locationPrefix = LOCATION_PREFIX_MAP[stickyMode] || 'Buy in';

  const activeExploreTab = EXPLORE_TABS.find((t) => t.id === exploreTab) || EXPLORE_TABS[0];
  const filteredExploreCities = exploreCityInput.trim()
    ? recentExploreCities.filter((city) =>
        city.toLowerCase().includes(exploreCityInput.trim().toLowerCase())
      )
    : recentExploreCities;

  const renderUserDropdown = () => {
    if (!userDropdownOpen) return null;
    if (!isAuthenticated) {
      return (
        <div
          style={{
            position: 'absolute',
            top: 'calc(100% + 10px)',
            right: 0,
            width: '220px',
            backgroundColor: '#FFFFFF',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-md)',
            boxShadow: 'var(--shadow-lg)',
            padding: '0.5rem 0',
            zIndex: 210,
          }}
        >
          <Link
            to="/login"
            onClick={() => setUserDropdownOpen(false)}
            style={{
              display: 'block',
              padding: '0.65rem 1rem',
              fontSize: '0.875rem',
              fontWeight: 600,
              color: '#005CA8',
              textDecoration: 'none',
            }}
          >
            Login / Sign In
          </Link>
          <Link
            to="/register"
            onClick={() => setUserDropdownOpen(false)}
            style={{
              display: 'block',
              padding: '0.6rem 1rem',
              fontSize: '0.875rem',
              color: 'var(--text-primary)',
              textDecoration: 'none',
            }}
          >
            Create Account
          </Link>
          <div style={{ borderTop: '1px solid var(--border-color)', margin: '0.25rem 0' }} />
          <Link
            to="/properties"
            onClick={() => setUserDropdownOpen(false)}
            style={{
              display: 'block',
              padding: '0.55rem 1rem',
              fontSize: '0.84rem',
              color: 'var(--text-secondary)',
              textDecoration: 'none',
            }}
          >
            Browse Properties
          </Link>
          <Link
            to="/projects"
            onClick={() => setUserDropdownOpen(false)}
            style={{
              display: 'block',
              padding: '0.55rem 1rem',
              fontSize: '0.84rem',
              color: 'var(--text-secondary)',
              textDecoration: 'none',
            }}
          >
            Featured Projects
          </Link>
          <Link
            to="/advisory"
            onClick={() => setUserDropdownOpen(false)}
            style={{
              display: 'block',
              padding: '0.55rem 1rem',
              fontSize: '0.84rem',
              color: 'var(--text-secondary)',
              textDecoration: 'none',
            }}
          >
            Advisory Services
          </Link>
        </div>
      );
    }

    return (
      <div
        style={{
          position: 'absolute',
          top: 'calc(100% + 8px)',
          right: 0,
          width: '220px',
          backgroundColor: '#FFFFFF',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-md)',
          boxShadow: 'var(--shadow-lg)',
          padding: '0.5rem 0',
          zIndex: 210,
        }}
      >
        <div style={{ padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-color)' }}>
          <div style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-primary)' }}>{user?.name}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{user?.email}</div>
        </div>

        {isAdmin && (
          <Link
            to="/admin"
            className="btn-ghost"
            onClick={() => setUserDropdownOpen(false)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.625rem 1rem',
              fontSize: '0.875rem',
              color: 'var(--color-gold-600)',
              fontWeight: 600,
            }}
          >
            <ShieldCheck size={16} />
            Admin Console
          </Link>
        )}

        <Link
          to="/dashboard"
          className="btn-ghost"
          onClick={() => setUserDropdownOpen(false)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.625rem 1rem',
            fontSize: '0.875rem',
          }}
        >
          <LayoutDashboard size={16} />
          User Dashboard
        </Link>

        <Link
          to="/dashboard/favorites"
          className="btn-ghost"
          onClick={() => setUserDropdownOpen(false)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.625rem 1rem',
            fontSize: '0.875rem',
          }}
        >
          <Heart size={16} />
          Saved Properties
        </Link>

        <div style={{ borderTop: '1px solid var(--border-color)', margin: '0.25rem 0' }} />

        <button
          type="button"
          onClick={handleLogout}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.625rem 1rem',
            fontSize: '0.875rem',
            width: '100%',
            background: 'none',
            border: 'none',
            textAlign: 'left',
            color: 'var(--color-danger)',
            cursor: 'pointer',
          }}
        >
          <LogOut size={16} />
          Sign Out
        </button>
      </div>
    );
  };

  const renderExplorePopover = (variant = 'sticky') => (
    <div
      className={`ks-explore-popover ${variant === 'top' ? 'ks-explore-popover--top' : ''} ${
        showTopCities ? 'ks-explore-popover--wide' : ''
      }`}
      role="dialog"
      aria-label={showTopCities ? 'Top Cities in India' : 'Explore real estate in India'}
    >
      {showTopCities ? (
        <div className="ks-top-cities-wrap">
          <button
            type="button"
            className="ks-top-cities-back"
            onClick={() => setShowTopCities(false)}
          >
            <ArrowLeft size={16} />
            <span>Top Cities</span>
          </button>

          <div className="ks-top-cities-section">
            <div className="ks-top-cities-label">Popular Cities</div>
            <div className="ks-top-cities-grid">
              {POPULAR_TOP_CITIES.map((city) => (
                <button
                  key={city}
                  type="button"
                  className={`ks-top-city-item ${stickyCity === city ? 'active' : ''}`}
                  onClick={() =>
                    handleExploreNavigate({
                      tab: exploreTab,
                      category: exploreCategory,
                      city,
                    })
                  }
                >
                  {city}
                </button>
              ))}
            </div>
          </div>

          <div className="ks-top-cities-section">
            <div className="ks-top-cities-label">Other Cities</div>
            <div className="ks-top-cities-grid">
              {OTHER_TOP_CITIES.map((city) => (
                <button
                  key={city}
                  type="button"
                  className={`ks-top-city-item ${stickyCity === city ? 'active' : ''}`}
                  onClick={() =>
                    handleExploreNavigate({
                      tab: exploreTab,
                      category: exploreCategory,
                      city,
                    })
                  }
                >
                  {city}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="ks-explore-body">
            <h3 className="ks-explore-heading">Explore real estate in...</h3>

            {/* Tabs: Buy, Rent / Lease, Plots/Land (no PG) */}
            <div className="ks-explore-tabs" role="tablist" aria-label="Property intent">
              {EXPLORE_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={exploreTab === tab.id}
                  className={`ks-explore-tab ${exploreTab === tab.id ? 'active' : ''}`}
                  onClick={() => setExploreTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Inner Search Card */}
            <form
              className="ks-explore-search-card"
              onSubmit={(e) => {
                e.preventDefault();
                handleExploreNavigate();
              }}
            >
              <div className="ks-explore-cat-wrap">
                <button
                  type="button"
                  className="ks-explore-cat-btn"
                  onClick={() => setExploreCategoryOpen((prev) => !prev)}
                  aria-haspopup="listbox"
                  aria-expanded={exploreCategoryOpen}
                >
                  <span>{exploreCategory}</span>
                  <ChevronDown size={14} className={exploreCategoryOpen ? 'ks-rot-180' : ''} />
                </button>

                {exploreCategoryOpen && (
                  <div className="ks-sticky-popover ks-explore-cat-menu" role="listbox" aria-label="Property category">
                    {EXPLORE_CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        role="option"
                        aria-selected={exploreCategory === cat}
                        className={`ks-sticky-pop-item ${exploreCategory === cat ? 'active' : ''}`}
                        onClick={() => {
                          setExploreCategory(cat);
                          setExploreCategoryOpen(false);
                        }}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <span className="ks-explore-v-div" aria-hidden="true" />

              <Search size={17} className="ks-explore-search-icon" aria-hidden="true" />

              <input
                type="text"
                className="ks-explore-city-input"
                placeholder="City Name"
                aria-label="Enter city or locality name"
                value={exploreCityInput}
                onChange={(e) => setExploreCityInput(e.target.value)}
              />

              <span className="ks-explore-v-div" aria-hidden="true" />

              <button type="submit" className="ks-explore-submit-btn">
                Explore
              </button>
            </form>

            {/* Recent / Quick City Pills */}
            <div className="ks-explore-recent-title">Continue browsing where you left off...</div>
            <div className="ks-explore-chips-row">
              <div className="ks-explore-chips-scroll" ref={exploreChipsRef}>
                {(filteredExploreCities.length > 0 ? filteredExploreCities : recentExploreCities).map((city) => (
                  <button
                    key={city}
                    type="button"
                    className={`ks-explore-chip ${stickyCity === city ? 'active' : ''}`}
                    onClick={() =>
                      handleExploreNavigate({
                        tab: exploreTab,
                        category: exploreCategory,
                        city,
                      })
                    }
                  >
                    {activeExploreTab.prefix} {city}
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="ks-explore-scroll-btn"
                aria-label="More cities"
                onClick={() => {
                  exploreChipsRef.current?.scrollBy({ left: 220, behavior: 'smooth' });
                }}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Popover Footer — All India only */}
          <div className="ks-explore-footer">
            <div className="ks-explore-footer-links">
              {['All India', 'Delhi NCR', 'Gurugram', 'South Delhi', 'Noida'].map((city) => (
                <button
                  key={city}
                  type="button"
                  className="ks-explore-footer-link"
                  onClick={() =>
                    handleExploreNavigate({
                      tab: exploreTab,
                      category: exploreCategory,
                      city,
                    })
                  }
                >
                  {city}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="ks-explore-view-all"
              onClick={() => {
                setExploreCategoryOpen(false);
                setShowTopCities(true);
              }}
            >
              <span>View top cities</span>
              <ChevronRight size={14} />
            </button>
          </div>
        </>
      )}
    </div>
  );

  return (
    <>
      <div style={{ height: 'var(--header-height)', flexShrink: 0 }} aria-hidden="true" />
      <header
        ref={headerRef}
        className={isScrolled ? 'ks-header ks-header--scrolled' : 'ks-header'}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          backgroundColor: isScrolled ? '#00569E' : '#FFFFFF',
          borderBottom: isScrolled ? '1px solid rgba(255, 255, 255, 0.16)' : '1px solid var(--border-color)',
          boxShadow: isScrolled ? '0 6px 20px rgba(0, 28, 68, 0.24)' : 'none',
          height: 'var(--header-height)',
          display: 'flex',
          alignItems: 'center',
          transition: 'background-color 0.22s ease, box-shadow 0.22s ease',
        }}
      >
      {isScrolled ? (
        <div className="ks-header-fluid ks-sticky-inner">
          {/* Left: Full Keystone Realty Advisor Brand + Buy in City Selector */}
          <div className="ks-sticky-left">
            <Link
              to="/"
              className="ks-sticky-brand"
              onClick={() => {
                setMobileMenuOpen(false);
                setStickyCityOpen(false);
                setStickyModeOpen(false);
                setUserDropdownOpen(false);
                if (location.pathname === '/' && typeof window !== 'undefined') {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                  if (document.documentElement) document.documentElement.scrollTop = 0;
                  if (document.body) document.body.scrollTop = 0;
                }
              }}
              aria-label="Keystone Realty Advisor Home"
            >
              <span className="ks-sticky-brand-logo">
                <img
                  src="/keystone-logo-sm.webp"
                  alt=""
                  width="32"
                  height="32"
                  decoding="async"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = '/keystone-logo.png';
                  }}
                />
              </span>
              <span className="ks-sticky-brand-text">
                <span className="ks-sticky-brand-title">KEYSTONE</span>
                <span className="ks-sticky-brand-sub">Realty Advisor</span>
              </span>
            </Link>

            <span className="ks-sticky-brand-div" aria-hidden="true" />

            <div className="ks-sticky-loc-wrap">
              <button
                type="button"
                className="ks-sticky-loc-btn"
                onClick={() => {
                  setStickyCityOpen((prev) => {
                    const next = !prev;
                    if (next) {
                      setExploreTab(
                        stickyMode === 'RENT' ? 'RENT' : stickyMode === 'PLOTS' ? 'PLOTS' : 'BUY'
                      );
                      setExploreCategory(stickyMode === 'COMMERCIAL' ? 'Commercial' : 'Residential');
                      setExploreCategoryOpen(false);
                      setShowTopCities(false);
                    }
                    return next;
                  });
                  setStickyModeOpen(false);
                  setUserDropdownOpen(false);
                }}
                aria-expanded={stickyCityOpen}
                aria-haspopup="dialog"
              >
                <span className="ks-sticky-loc-label">{locationPrefix} {stickyCity}</span>
                <ChevronDown size={14} className={stickyCityOpen ? 'ks-rot-180' : ''} />
              </button>

              {stickyCityOpen && renderExplorePopover('sticky')}
            </div>
          </div>

          {/* Center: Compact White Search Pill */}
          <form onSubmit={handleStickySearchSubmit} className="ks-sticky-search-form" role="search">
            <div className="ks-sticky-mode-wrap">
              <button
                type="button"
                className="ks-sticky-mode-btn"
                onClick={() => {
                  setStickyModeOpen((prev) => !prev);
                  setStickyCityOpen(false);
                  setUserDropdownOpen(false);
                }}
                aria-expanded={stickyModeOpen}
                aria-haspopup="listbox"
              >
                <span>{activeModeLabel}</span>
                <ChevronDown size={13} className={stickyModeOpen ? 'ks-rot-180' : ''} />
              </button>

              {stickyModeOpen && (
                <div className="ks-sticky-popover ks-sticky-mode-menu" role="listbox" aria-label="Search Mode">
                  {STICKY_MODES.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      role="option"
                      aria-selected={stickyMode === m.id}
                      className={`ks-sticky-pop-item ${stickyMode === m.id ? 'active' : ''}`}
                      onClick={() => {
                        setStickyMode(m.id);
                        setStickyModeOpen(false);
                      }}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="ks-sticky-v-div ks-sticky-v-div--mode" aria-hidden="true" />

            <input
              type="text"
              className="ks-sticky-input"
              placeholder="Search Locality, Project, Society or Landmark"
              aria-label="Search Locality, Project, Society or Landmark"
              value={stickyQuery}
              onChange={(e) => setStickyQuery(e.target.value)}
            />

            <div className="ks-sticky-pill-actions">
              <button
                type="button"
                className="ks-sticky-circle-icon ks-sticky-locate-btn"
                onClick={handleStickyDetectLocation}
                title="Use current location (Gurugram)"
                aria-label="Detect current location"
              >
                <LocateFixed size={15} />
              </button>

              <button
                type="button"
                className={`ks-sticky-circle-icon ${isListening ? 'listening' : ''}`}
                onClick={handleOpenVoiceModal}
                title="Voice Search"
                aria-label="Voice Search"
              >
                <Mic size={15} />
              </button>

              <div className="ks-sticky-v-div ks-sticky-v-div--search" aria-hidden="true" />

              <button type="submit" className="ks-sticky-submit-btn" aria-label="Search">
                <Search size={18} />
              </button>
            </div>
          </form>

          {/* Right: Quick Links + Account Pill + Mobile Menu */}
          <div className="ks-sticky-right">
            <nav className="ks-sticky-nav-links" aria-label="Quick navigation">
              <NavLink
                to="/properties"
                className={({ isActive }) => `ks-sticky-nav-link ${isActive ? 'active' : ''}`}
              >
                Properties
              </NavLink>
              <NavLink
                to="/projects"
                className={({ isActive }) => `ks-sticky-nav-link ${isActive ? 'active' : ''}`}
              >
                Projects
              </NavLink>
              <NavLink
                to="/advisory"
                className={({ isActive }) => `ks-sticky-nav-link ${isActive ? 'active' : ''}`}
              >
                Advisory
              </NavLink>
            </nav>

            {isAuthenticated && (
              <Link
                to="/dashboard/favorites"
                className="ks-sticky-fav-link"
                title="Saved Properties"
                aria-label="Saved Properties"
              >
                <Heart size={17} />
              </Link>
            )}

            <div className="ks-sticky-user-wrap">
              <button
                type="button"
                className="ks-sticky-user-trigger"
                onClick={() => {
                  setUserDropdownOpen((prev) => !prev);
                  setStickyCityOpen(false);
                  setStickyModeOpen(false);
                }}
                aria-haspopup="menu"
                aria-expanded={userDropdownOpen}
              >
                <span className="ks-sticky-avatar" aria-hidden="true">
                  <User size={15} />
                </span>
                <span className="ks-sticky-user-label">
                  {isAuthenticated
                    ? (isAdmin ? 'Admin' : user?.name?.trim().split(/\s+/)[0] || 'Account')
                    : 'Sign In'}
                </span>
                <ChevronDown size={14} className={userDropdownOpen ? 'ks-rot-180' : ''} />
              </button>

              {renderUserDropdown()}
            </div>

            <button
              type="button"
              className="ks-sticky-mobile-toggle"
              onClick={() => {
                setMobileMenuOpen((prev) => !prev);
                setStickyCityOpen(false);
                setStickyModeOpen(false);
                setUserDropdownOpen(false);
              }}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={23} /> : <Menu size={23} />}
            </button>
          </div>
        </div>
      ) : (
        <div className="ks-header-fluid ks-top-inner">
          {/* Left: Brand Logo + All India Selector */}
          <div className="ks-top-left">
            <Link
              to="/"
              style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none', flexShrink: 0 }}
              onClick={() => {
                setMobileMenuOpen(false);
                setTopCityOpen(false);
              }}
            >
              <img
                src="/keystone-logo-sm.webp"
                alt="Keystone Realty Advisor Logo"
                width="42"
                height="42"
                fetchpriority="high"
                decoding="async"
                style={{ width: '42px', height: '42px', objectFit: 'contain' }}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = '/keystone-logo.png';
                }}
              />
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.1875rem',
                    fontWeight: 700,
                    letterSpacing: '-0.01em',
                    color: 'var(--color-dark-900)',
                    lineHeight: 1.1,
                    whiteSpace: 'nowrap',
                  }}
                >
                  KEYSTONE
                </div>
                <div
                  style={{
                    fontSize: '0.6875rem',
                    fontWeight: 700,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: '#856519',
                    whiteSpace: 'nowrap',
                  }}
                >
                  Realty Advisor
                </div>
              </div>
            </Link>

            <div className="ks-top-loc-wrap">
              <button
                type="button"
                className="ks-top-loc-btn"
                onClick={() => {
                  setTopCityOpen((prev) => {
                    const next = !prev;
                    if (next) {
                      setExploreTab('BUY');
                      setExploreCategory('Residential');
                      setExploreCategoryOpen(false);
                      setShowTopCities(false);
                    }
                    return next;
                  });
                  setUserDropdownOpen(false);
                  setMobileMenuOpen(false);
                }}
                aria-expanded={topCityOpen}
                aria-haspopup="dialog"
              >
                <span>{topCity}</span>
                <ChevronDown size={15} className={topCityOpen ? 'ks-rot-180' : ''} />
              </button>

              {topCityOpen && renderExplorePopover('top')}
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav
            style={{
              display: 'none',
              alignItems: 'center',
              gap: '2rem',
            }}
            className="desktop-nav"
          >
            <NavLink
              to="/"
              style={({ isActive }) => ({
                fontSize: '0.9375rem',
                fontWeight: 500,
                color: isActive ? 'var(--color-gold-500)' : 'var(--text-secondary)',
              })}
            >
              Home
            </NavLink>
            <NavLink
              to="/properties"
              style={({ isActive }) => ({
                fontSize: '0.9375rem',
                fontWeight: 500,
                color: isActive ? 'var(--color-gold-500)' : 'var(--text-secondary)',
              })}
            >
              Properties
            </NavLink>
            <NavLink
              to="/projects"
              style={({ isActive }) => ({
                fontSize: '0.9375rem',
                fontWeight: 500,
                color: isActive ? 'var(--color-gold-500)' : 'var(--text-secondary)',
              })}
            >
              Projects
            </NavLink>
            <NavLink
              to="/advisory"
              style={({ isActive }) => ({
                fontSize: '0.9375rem',
                fontWeight: 500,
                color: isActive ? 'var(--color-gold-500)' : 'var(--text-secondary)',
              })}
            >
              Advisory Services
            </NavLink>
            <NavLink
              to="/contact"
              style={({ isActive }) => ({
                fontSize: '0.9375rem',
                fontWeight: 500,
                color: isActive ? 'var(--color-gold-500)' : 'var(--text-secondary)',
              })}
            >
              Contact
            </NavLink>
          </nav>

          {/* Right Action Area */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {isAuthenticated ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', position: 'relative' }}>
                <Link
                  to="/dashboard/favorites"
                  className="btn btn-ghost btn-sm"
                  title="View Saved Properties"
                  aria-label="View Saved Properties"
                  style={{ display: 'inline-flex', padding: '0.5rem' }}
                >
                  <Heart size={18} />
                </Link>

                {/* User Dropdown Trigger */}
                <button
                  type="button"
                  onClick={() => {
                    setUserDropdownOpen((prev) => !prev);
                    setTopCityOpen(false);
                  }}
                  className="btn btn-primary btn-sm desktop-auth-btn"
                  style={{ gap: '0.5rem', fontWeight: 600 }}
                  aria-haspopup="menu"
                  aria-expanded={userDropdownOpen}
                >
                  <User size={16} />
                  <span style={{ maxWidth: '120px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {isAdmin ? 'Admin Portal' : (user?.name?.trim().split(/\s+/)[0] ? `${user.name.trim().split(/\s+/)[0]}'s Account` : 'My Account')}
                  </span>
                </button>

                {renderUserDropdown()}
              </div>
            ) : (
              <div className="desktop-auth-btn" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Link to="/login" className="btn btn-ghost btn-sm">
                  Sign In
                </Link>
                <Link to="/register" className="btn btn-primary btn-sm">
                  Register
                </Link>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              className="btn btn-ghost btn-sm mobile-toggle"
              onClick={() => {
                setMobileMenuOpen((prev) => !prev);
                setUserDropdownOpen(false);
                setTopCityOpen(false);
              }}
              style={{ padding: '0.5rem', display: 'none' }}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      )}

      {/* Mobile Drawer Backdrop & Menu */}
      {mobileMenuOpen && (
        <>
          <div
            onClick={() => setMobileMenuOpen(false)}
            style={{
              position: 'fixed',
              top: 'var(--header-height)',
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(11, 15, 25, 0.65)',
              backdropFilter: 'blur(4px)',
              WebkitBackdropFilter: 'blur(4px)',
              zIndex: 240,
              animation: 'fadeIn 0.2s ease',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: 'var(--header-height)',
              left: 0,
              right: 0,
              backgroundColor: '#FFFFFF',
              borderBottom: '1px solid var(--border-color)',
              padding: '1.25rem 1.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem',
              boxShadow: 'var(--shadow-xl)',
              maxHeight: 'calc(100vh - var(--header-height))',
              overflowY: 'auto',
              zIndex: 250,
              animation: 'slideDown 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Nav Links */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              <NavLink
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                style={({ isActive }) => ({
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0.75rem 1rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '1rem',
                  fontWeight: 600,
                  color: isActive ? 'var(--color-gold-600)' : 'var(--text-primary)',
                  backgroundColor: isActive ? 'var(--color-gold-50)' : 'transparent',
                })}
              >
                Home
              </NavLink>

              <NavLink
                to="/properties"
                onClick={() => setMobileMenuOpen(false)}
                style={({ isActive }) => ({
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0.75rem 1rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '1rem',
                  fontWeight: 600,
                  color: isActive ? 'var(--color-gold-600)' : 'var(--text-primary)',
                  backgroundColor: isActive ? 'var(--color-gold-50)' : 'transparent',
                })}
              >
                Properties
              </NavLink>

              <NavLink
                to="/projects"
                onClick={() => setMobileMenuOpen(false)}
                style={({ isActive }) => ({
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0.75rem 1rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '1rem',
                  fontWeight: 600,
                  color: isActive ? 'var(--color-gold-600)' : 'var(--text-primary)',
                  backgroundColor: isActive ? 'var(--color-gold-50)' : 'transparent',
                })}
              >
                Projects
              </NavLink>

              <NavLink
                to="/advisory"
                onClick={() => setMobileMenuOpen(false)}
                style={({ isActive }) => ({
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0.75rem 1rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '1rem',
                  fontWeight: 600,
                  color: isActive ? 'var(--color-gold-600)' : 'var(--text-primary)',
                  backgroundColor: isActive ? 'var(--color-gold-50)' : 'transparent',
                })}
              >
                Advisory Services
              </NavLink>

              <NavLink
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                style={({ isActive }) => ({
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0.75rem 1rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '1rem',
                  fontWeight: 600,
                  color: isActive ? 'var(--color-gold-600)' : 'var(--text-primary)',
                  backgroundColor: isActive ? 'var(--color-gold-50)' : 'transparent',
                })}
              >
                Contact
              </NavLink>
            </div>

            {/* Mobile Account Section */}
            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem', marginTop: '0.5rem' }}>
              {isAuthenticated ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div style={{ padding: '0.5rem 1rem', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)' }}>
                    <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--color-gold-600)', fontWeight: 700 }}>
                      Signed in as
                    </div>
                    <div style={{ fontWeight: 600, fontSize: '0.9375rem', color: 'var(--text-primary)' }}>
                      {user?.name}
                    </div>
                  </div>

                  {isAdmin && (
                    <Link
                      to="/admin"
                      onClick={() => setMobileMenuOpen(false)}
                      className="btn btn-outline-gold btn-block"
                      style={{ justifyContent: 'flex-start', padding: '0.625rem 1rem' }}
                    >
                      <ShieldCheck size={16} />
                      <span>Admin Console</span>
                    </Link>
                  )}

                  <Link
                    to="/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="btn btn-outline btn-block"
                    style={{ justifyContent: 'flex-start', padding: '0.625rem 1rem' }}
                  >
                    <LayoutDashboard size={16} />
                    <span>User Dashboard</span>
                  </Link>

                  <Link
                    to="/dashboard/favorites"
                    onClick={() => setMobileMenuOpen(false)}
                    className="btn btn-outline btn-block"
                    style={{ justifyContent: 'flex-start', padding: '0.625rem 1rem' }}
                  >
                    <Heart size={16} />
                    <span>Saved Properties</span>
                  </Link>

                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleLogout();
                    }}
                    className="btn btn-danger btn-block"
                    style={{ marginTop: '0.5rem', justifyContent: 'center' }}
                  >
                    <LogOut size={16} />
                    <span>Sign Out</span>
                  </button>
                </div>
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="btn btn-outline btn-block"
                    style={{ justifyContent: 'center' }}
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="btn btn-primary btn-block"
                    style={{ justifyContent: 'center' }}
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      <style>{`
        .ks-rot-180 {
          transform: rotate(180deg);
        }

        .ks-header-fluid {
          width: 100%;
          max-width: 1680px;
          margin: 0 auto;
          padding: 0 1.5rem;
        }
        @media (max-width: 640px) {
          .ks-header-fluid {
            padding: 0 1rem;
          }
        }

        .ks-top-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
        }

        .ks-top-left {
          display: flex;
          align-items: center;
          gap: 1.15rem;
          flex-shrink: 0;
        }

        .ks-top-loc-wrap {
          position: relative;
        }

        .ks-top-loc-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          background: transparent;
          border: none;
          border-radius: 6px;
          padding: 0.4rem 0.6rem;
          font-size: 0.9rem;
          font-weight: 600;
          color: #0F172A;
          cursor: pointer;
          white-space: nowrap;
          transition: background 0.15s ease, color 0.15s ease;
        }
        .ks-top-loc-btn:hover {
          background: #F1F5F9;
          color: #005CA8;
        }
        @media (max-width: 960px) {
          .ks-top-loc-wrap {
            display: none;
          }
        }

        .ks-sticky-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          width: 100%;
          animation: ksStickyFade 0.18s ease-out;
        }

        @keyframes ksStickyFade {
          from {
            opacity: 0;
            transform: translateY(-4px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .ks-sticky-left {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-shrink: 0;
        }

        .ks-sticky-brand {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          text-decoration: none;
          color: #FFFFFF;
          flex-shrink: 0;
        }

        .ks-sticky-brand-logo {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          background: #FFFFFF;
          padding: 3px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          box-shadow: 0 2px 6px rgba(0, 20, 55, 0.18);
        }
        .ks-sticky-brand-logo img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .ks-sticky-brand-text {
          display: flex;
          flex-direction: column;
          justify-content: center;
          line-height: 1;
        }

        .ks-sticky-brand-title {
          font-family: var(--font-display);
          font-size: 1.0625rem;
          font-weight: 800;
          letter-spacing: 0.01em;
          color: #FFFFFF;
          line-height: 1.05;
          white-space: nowrap;
        }

        .ks-sticky-brand-sub {
          font-size: 0.625rem;
          font-weight: 700;
          letter-spacing: 0.13em;
          text-transform: uppercase;
          color: #FDE68A;
          line-height: 1.15;
          margin-top: 2px;
          white-space: nowrap;
        }

        .ks-sticky-brand-div {
          width: 1px;
          height: 26px;
          background: rgba(255, 255, 255, 0.22);
          flex-shrink: 0;
        }

        .ks-sticky-loc-wrap {
          position: relative;
        }

        .ks-sticky-loc-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          max-width: 175px;
          background: transparent;
          border: none;
          border-radius: 6px;
          color: #FFFFFF;
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          padding: 0.38rem 0.55rem;
          white-space: nowrap;
          transition: background 0.15s ease;
        }
        .ks-sticky-loc-label {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .ks-sticky-loc-btn:hover {
          background: rgba(0, 22, 56, 0.28);
        }

        /* Explore real estate mega-popover */
        .ks-explore-popover {
          position: absolute;
          top: calc(100% + 14px);
          left: -160px;
          width: min(740px, calc(100vw - 2.5rem));
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          border-radius: 14px;
          box-shadow: 0 24px 60px rgba(9, 30, 66, 0.24);
          z-index: 230;
          color: #091E42;
          animation: ksStickyFade 0.16s ease-out;
        }
        .ks-explore-popover--top {
          left: -180px;
          top: calc(100% + 18px);
        }
        @media (max-width: 1180px) {
          .ks-explore-popover {
            left: -100px;
          }
          .ks-explore-popover--top {
            left: -120px;
          }
        }

        .ks-explore-body {
          padding: 1.65rem 1.75rem 1.35rem;
        }

        .ks-explore-heading {
          margin: 0 0 1.05rem;
          font-family: var(--font-display);
          font-size: 1.5rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          color: #091E42;
        }

        .ks-explore-tabs {
          display: flex;
          align-items: center;
          gap: 1.75rem;
          margin-bottom: 0.9rem;
        }

        .ks-explore-tab {
          position: relative;
          background: transparent;
          border: none;
          padding: 0.35rem 0 0.65rem;
          font-size: 0.92rem;
          font-weight: 600;
          color: #64748B;
          cursor: pointer;
          transition: color 0.15s ease;
        }
        .ks-explore-tab:hover {
          color: #091E42;
        }
        .ks-explore-tab.active {
          color: #091E42;
          font-weight: 700;
        }
        .ks-explore-tab.active::after {
          content: '';
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 3px;
          border-radius: 9999px;
          background: #0078DB;
        }

        .ks-explore-search-card {
          display: flex;
          align-items: center;
          gap: 0.55rem;
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          border-radius: 10px;
          box-shadow: 0 8px 22px rgba(9, 30, 66, 0.08);
          padding: 0.42rem 0.45rem 0.42rem 0.75rem;
          margin-bottom: 1.35rem;
        }

        .ks-explore-cat-wrap {
          position: relative;
          flex-shrink: 0;
        }

        .ks-explore-cat-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          background: transparent;
          border: none;
          padding: 0.45rem 0.55rem;
          font-size: 0.875rem;
          font-weight: 700;
          color: #091E42;
          cursor: pointer;
          white-space: nowrap;
        }

        .ks-explore-cat-menu {
          min-width: 150px;
          top: calc(100% + 12px);
        }

        .ks-explore-v-div {
          width: 1px;
          height: 24px;
          background: #E2E8F0;
          flex-shrink: 0;
        }

        .ks-explore-search-icon {
          color: #475569;
          flex-shrink: 0;
          margin-left: 0.35rem;
        }

        .ks-explore-city-input {
          flex: 1;
          min-width: 0;
          border: none;
          outline: none;
          background: transparent;
          padding: 0.45rem 0.4rem;
          font-size: 0.9rem;
          color: #091E42;
        }
        .ks-explore-city-input::placeholder {
          color: #64748B;
        }

        .ks-explore-submit-btn {
          background: #0078DB;
          color: #FFFFFF;
          border: none;
          border-radius: 7px;
          padding: 0.62rem 1.35rem;
          font-size: 0.875rem;
          font-weight: 700;
          cursor: pointer;
          flex-shrink: 0;
          transition: background 0.15s ease;
        }
        .ks-explore-submit-btn:hover {
          background: #005CA8;
        }

        .ks-explore-recent-title {
          font-size: 0.85rem;
          font-weight: 600;
          color: #475569;
          margin-bottom: 0.7rem;
        }

        .ks-explore-chips-row {
          position: relative;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .ks-explore-chips-scroll {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          overflow-x: auto;
          scrollbar-width: none;
          padding: 0.15rem 0.1rem;
          flex: 1;
        }
        .ks-explore-chips-scroll::-webkit-scrollbar {
          display: none;
        }

        .ks-explore-chip {
          flex-shrink: 0;
          padding: 0.44rem 0.95rem;
          border-radius: 9999px;
          border: 1px solid #E2E8F0;
          background: #FFFFFF;
          color: #334155;
          font-size: 0.82rem;
          font-weight: 500;
          cursor: pointer;
          white-space: nowrap;
          transition: border-color 0.15s ease, background 0.15s ease, color 0.15s ease;
        }
        .ks-explore-chip:hover {
          border-color: #93C5FD;
          color: #005CA8;
        }
        .ks-explore-chip.active {
          border: 1.5px solid #93C5FD;
          background: #F0F7FF;
          color: #091E42;
          font-weight: 700;
        }

        .ks-explore-scroll-btn {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 1px solid #E2E8F0;
          background: #FFFFFF;
          color: #334155;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          flex-shrink: 0;
          box-shadow: 0 4px 12px rgba(15, 23, 42, 0.12);
          transition: background 0.15s ease, color 0.15s ease;
        }
        .ks-explore-scroll-btn:hover {
          background: #F8FAFC;
          color: #005CA8;
        }

        .ks-explore-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          background: #F4F7FA;
          border-top: 1px solid #E2E8F0;
          border-radius: 0 0 14px 14px;
          padding: 0.85rem 1.75rem;
        }

        .ks-explore-footer-links {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 1.15rem;
        }

        .ks-explore-footer-link {
          background: transparent;
          border: none;
          padding: 0;
          font-size: 0.82rem;
          font-weight: 600;
          color: #334155;
          text-decoration: none;
          cursor: pointer;
          transition: color 0.15s ease;
        }
        .ks-explore-footer-link:hover {
          color: #005CA8;
        }

        .ks-explore-view-all {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          background: transparent;
          border: none;
          padding: 0;
          font-size: 0.82rem;
          font-weight: 700;
          color: #1E293B;
          cursor: pointer;
          white-space: nowrap;
        }
        .ks-explore-view-all:hover {
          color: #005CA8;
        }

        .ks-explore-popover--wide {
          width: min(820px, calc(100vw - 2.5rem));
        }

        .ks-top-cities-wrap {
          padding: 1.35rem 1.75rem 1.5rem;
          max-height: min(74vh, 540px);
          overflow-y: auto;
        }

        .ks-top-cities-back {
          display: inline-flex;
          align-items: center;
          gap: 0.55rem;
          background: transparent;
          border: none;
          padding: 0.2rem 0;
          margin-bottom: 1.1rem;
          font-family: var(--font-display);
          font-size: 1rem;
          font-weight: 700;
          color: #091E42;
          cursor: pointer;
        }
        .ks-top-cities-back:hover {
          color: #005CA8;
        }

        .ks-top-cities-section + .ks-top-cities-section {
          margin-top: 1.25rem;
        }

        .ks-top-cities-label {
          font-size: 0.85rem;
          font-weight: 600;
          color: #64748B;
          margin-bottom: 0.65rem;
        }

        .ks-top-cities-grid {
          display: grid;
          grid-template-columns: repeat(6, minmax(0, 1fr));
          gap: 0.45rem 1rem;
        }
        @media (max-width: 1180px) {
          .ks-top-cities-grid {
            grid-template-columns: repeat(4, minmax(0, 1fr));
          }
        }

        .ks-top-city-item {
          background: transparent;
          border: none;
          padding: 0.24rem 0;
          text-align: left;
          font-size: 0.86rem;
          font-weight: 500;
          color: #1E293B;
          cursor: pointer;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          transition: color 0.15s ease;
        }
        .ks-top-city-item:hover,
        .ks-top-city-item.active {
          color: #005CA8;
          font-weight: 700;
        }

        .ks-sticky-popover {
          position: absolute;
          top: calc(100% + 10px);
          left: 0;
          min-width: 190px;
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          border-radius: 8px;
          box-shadow: 0 12px 28px rgba(15, 23, 42, 0.18);
          padding: 0.35rem 0;
          z-index: 220;
        }

        .ks-sticky-mode-menu {
          min-width: 155px;
        }

        .ks-sticky-pop-item {
          display: block;
          width: 100%;
          text-align: left;
          background: transparent;
          border: none;
          padding: 0.55rem 0.95rem;
          font-size: 0.86rem;
          font-weight: 500;
          color: #1E293B;
          cursor: pointer;
        }
        .ks-sticky-pop-item:hover {
          background: #F1F5F9;
          color: #005CA8;
        }
        .ks-sticky-pop-item.active {
          background: #EFF6FF;
          color: #005CA8;
          font-weight: 700;
        }

        .ks-sticky-search-form {
          flex: 1;
          min-width: 0;
          max-width: 520px;
          height: 44px;
          background: #FFFFFF;
          border-radius: 8px;
          display: flex;
          align-items: center;
          padding: 0 0.35rem 0 0.25rem;
          box-shadow: 0 4px 14px rgba(0, 25, 65, 0.18);
          transition: box-shadow 0.15s ease;
        }
        .ks-sticky-search-form:focus-within {
          box-shadow: 0 0 0 2px rgba(253, 230, 138, 0.65), 0 4px 14px rgba(0, 25, 65, 0.22);
        }

        .ks-sticky-mode-wrap {
          position: relative;
          flex-shrink: 0;
        }

        .ks-sticky-mode-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          background: transparent;
          border: none;
          color: #091E42;
          font-size: 0.875rem;
          font-weight: 600;
          padding: 0.45rem 0.65rem;
          cursor: pointer;
          white-space: nowrap;
        }

        .ks-sticky-v-div {
          width: 1px;
          height: 22px;
          background: #E2E8F0;
          flex-shrink: 0;
        }
        .ks-sticky-v-div--search {
          margin: 0 0.2rem;
        }

        .ks-sticky-input {
          flex: 1;
          min-width: 0;
          border: none;
          outline: none;
          background: transparent;
          padding: 0 0.75rem;
          font-size: 0.875rem;
          color: #091E42;
        }
        .ks-sticky-input::placeholder {
          color: #64748B;
        }

        .ks-sticky-pill-actions {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          flex-shrink: 0;
        }

        .ks-sticky-circle-icon {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          border: none;
          background: #EFF6FF;
          color: #0078DB;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 0.15s ease, transform 0.15s ease;
        }
        .ks-sticky-circle-icon:hover {
          background: #DBEAFE;
        }
        .ks-sticky-circle-icon.listening {
          background: #0078DB;
          color: #FFFFFF;
        }

        .ks-sticky-submit-btn {
          width: 36px;
          height: 36px;
          border: none;
          background: transparent;
          color: #005CA8;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          border-radius: 50%;
          transition: background 0.15s ease, color 0.15s ease;
        }
        .ks-sticky-submit-btn:hover {
          background: #EFF6FF;
          color: #004785;
        }

        .ks-sticky-right {
          display: flex;
          align-items: center;
          gap: 0.55rem;
          flex-shrink: 0;
        }

        .ks-sticky-nav-links {
          display: flex;
          align-items: center;
          gap: 0.2rem;
        }

        .ks-sticky-nav-link {
          font-size: 0.84rem;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.94);
          padding: 0.4rem 0.62rem;
          border-radius: 6px;
          text-decoration: none;
          white-space: nowrap;
          transition: background 0.15s ease, color 0.15s ease;
        }
        .ks-sticky-nav-link:hover,
        .ks-sticky-nav-link.active {
          background: rgba(0, 22, 56, 0.3);
          color: #FFFFFF;
        }

        .ks-sticky-fav-link {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          color: #FFFFFF;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: background 0.15s ease;
        }
        .ks-sticky-fav-link:hover {
          background: rgba(0, 22, 56, 0.3);
        }

        .ks-sticky-user-wrap {
          position: relative;
        }

        .ks-sticky-user-trigger {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          background: rgba(0, 22, 56, 0.26);
          border: 1px solid rgba(255, 255, 255, 0.32);
          border-radius: 9999px;
          color: #FFFFFF;
          cursor: pointer;
          padding: 0.24rem 0.68rem 0.24rem 0.26rem;
          transition: background 0.15s ease, border-color 0.15s ease;
        }
        .ks-sticky-user-trigger:hover {
          background: rgba(0, 22, 56, 0.4);
          border-color: rgba(255, 255, 255, 0.5);
        }

        .ks-sticky-avatar {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: #FFFFFF;
          color: #005CA8;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .ks-sticky-user-label {
          font-size: 0.82rem;
          font-weight: 600;
          color: #FFFFFF;
          max-width: 84px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .ks-sticky-mobile-toggle {
          display: none;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          padding: 0;
          border: 1px solid rgba(255, 255, 255, 0.28);
          border-radius: 8px;
          background: rgba(0, 22, 56, 0.22);
          color: #FFFFFF;
          cursor: pointer;
          transition: background 0.15s ease;
        }
        .ks-sticky-mobile-toggle:hover {
          background: rgba(0, 22, 56, 0.38);
          color: #FFFFFF;
        }

        /* Sticky Header Voice Modal */
        .ks-sticky-voice-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: rgba(15, 23, 42, 0.45);
          backdrop-filter: blur(2px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
        }
        .ks-sticky-voice-modal {
          position: relative;
          width: 100%;
          max-width: 640px;
          background: #FFFFFF;
          border-radius: 14px;
          box-shadow: 0 24px 56px rgba(15, 23, 42, 0.22);
          padding: 2.75rem 2rem 2.5rem;
          text-align: center;
          color: #091E42;
        }
        .ks-sticky-voice-close {
          position: absolute;
          top: 1rem;
          right: 1.15rem;
          width: 36px;
          height: 36px;
          border: none;
          background: transparent;
          color: #42526E;
          border-radius: 50%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }
        .ks-sticky-voice-close:hover {
          background: #F4F5F7;
        }
        .ks-sticky-voice-title {
          margin: 0 0 1.2rem;
          font-size: 1.6rem;
          font-weight: 700;
        }
        .ks-sticky-voice-transcript {
          margin: 0 auto 1.25rem;
          max-width: 500px;
          background: #F0F7FF;
          border: 1px solid #CCE4FF;
          border-radius: 10px;
          padding: 0.7rem 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
        }
        .ks-sticky-voice-label {
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          color: #0078DB;
        }
        .ks-sticky-voice-text {
          font-size: 1.02rem;
          font-weight: 600;
        }
        .ks-sticky-voice-try {
          margin-bottom: 2rem;
        }
        .ks-sticky-voice-try-label {
          font-size: 0.9rem;
          font-weight: 600;
          color: #6B778C;
          margin-bottom: 0.6rem;
        }
        .ks-sticky-voice-prompts {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.3rem;
        }
        .ks-sticky-voice-prompt {
          border: none;
          background: transparent;
          color: #7A869A;
          font-size: 1rem;
          cursor: pointer;
          padding: 0.15rem 0.65rem;
          border-radius: 6px;
        }
        .ks-sticky-voice-prompt:hover {
          color: #0078DB;
          background: #F4F8FD;
        }
        .ks-sticky-voice-error {
          margin: -1rem auto 1.25rem;
          max-width: 440px;
          padding: 0.5rem 0.9rem;
          border-radius: 8px;
          background: #FFF5F5;
          border: 1px solid #FED7D7;
          color: #C53030;
          font-size: 0.875rem;
        }
        .ks-sticky-voice-mic {
          width: 66px;
          height: 66px;
          border-radius: 50%;
          border: none;
          background: #0078DB;
          color: #FFFFFF;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 0 0 8px rgba(0, 120, 219, 0.18), 0 0 0 18px rgba(0, 120, 219, 0.08);
        }
        .ks-sticky-voice-mic.listening {
          animation: ksStickyPulse 1.5s ease-in-out infinite;
        }
        @keyframes ksStickyPulse {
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

        @media (max-width: 1200px) {
          .ks-sticky-nav-links {
            display: none;
          }
          .ks-sticky-mobile-toggle {
            display: inline-flex;
          }
        }
        @media (max-width: 1020px) {
          .ks-sticky-loc-wrap,
          .ks-sticky-brand-div {
            display: none;
          }
        }
        @media (max-width: 640px) {
          .ks-sticky-user-wrap,
          .ks-sticky-fav-link {
            display: none;
          }
          .ks-sticky-inner {
            gap: 0.5rem;
          }
          .ks-sticky-brand {
            gap: 0.45rem;
          }
          .ks-sticky-brand-logo {
            width: 28px;
            height: 28px;
            border-radius: 6px;
            padding: 2px;
          }
          .ks-sticky-brand-title {
            font-size: 0.88rem;
          }
          .ks-sticky-brand-sub {
            font-size: 0.5rem;
            letter-spacing: 0.08em;
          }
          .ks-sticky-mode-wrap,
          .ks-sticky-v-div--mode {
            display: none;
          }
          .ks-sticky-locate-btn {
            display: none;
          }
          .ks-sticky-search-form {
            height: 38px;
          }
          .ks-sticky-input {
            padding: 0 0.45rem;
            font-size: 0.8rem;
          }
        }
        @media (max-width: 420px) {
          .ks-sticky-brand-logo {
            display: none;
          }
        }

        @keyframes slideDown {
          from {
            transform: translateY(-10px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @media (min-width: 769px) {
          .desktop-nav { display: flex !important; }
          .mobile-toggle { display: none !important; }
        }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-toggle { display: inline-flex !important; }
        }
        @media (max-width: 640px) {
          .desktop-auth-btn { display: none !important; }
        }
      `}</style>
    </header>

      {/* Voice Search Modal for Sticky Header */}
      {voiceModalOpen && (
        <div
          className="ks-sticky-voice-overlay"
          onClick={closeVoiceModal}
          role="presentation"
        >
          <div
            className="ks-sticky-voice-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Voice Search"
          >
            <button
              type="button"
              className="ks-sticky-voice-close"
              onClick={closeVoiceModal}
              aria-label="Close voice search"
            >
              <X size={22} />
            </button>

            <h3 className="ks-sticky-voice-title">
              {isListening
                ? 'Listening...'
                : voiceTranscript
                  ? 'Heard your search'
                  : voiceError
                    ? 'Voice Search'
                    : 'Tap mic to speak'}
            </h3>

            {voiceTranscript && (
              <div className="ks-sticky-voice-transcript" aria-live="polite">
                <span className="ks-sticky-voice-label">Recognizing:</span>
                <span className="ks-sticky-voice-text">"{voiceTranscript}"</span>
              </div>
            )}

            <div className="ks-sticky-voice-try">
              <div className="ks-sticky-voice-try-label">Try Saying</div>
              <div className="ks-sticky-voice-prompts" key={voicePromptIdx}>
                {STICKY_VOICE_PROMPTS[voicePromptIdx].map((promptText) => (
                  <button
                    key={promptText}
                    type="button"
                    className="ks-sticky-voice-prompt"
                    onClick={() => {
                      setStickyQuery(promptText.replace(/^["“]|["”]$/g, ''));
                      closeVoiceModal();
                    }}
                  >
                    {promptText}
                  </button>
                ))}
              </div>
            </div>

            {voiceError && (
              <div className="ks-sticky-voice-error" role="alert">
                {voiceError}
              </div>
            )}

            <button
              type="button"
              className={`ks-sticky-voice-mic ${isListening ? 'listening' : ''}`}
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
      )}
    </>
  );
}
