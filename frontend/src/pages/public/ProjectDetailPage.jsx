import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useParams, Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Building2, MapPin, Calendar, ShieldCheck, CheckCircle2,
  Download, Eye, Phone, PhoneCall, Mail, ChevronRight, ChevronLeft,
  Layers, Sparkles, Compass, Shield, Maximize2, X, MessageCircle,
  School, Hospital, ShoppingBag, Briefcase, Calculator,
  Landmark, ExternalLink, HelpCircle, Camera, TrendingUp, Star
} from 'lucide-react';
import projectService from '../../services/projectService';
import { enquiryService } from '../../services/enquiryService';
import { useToast } from '../../hooks/useToast';
import { useAuth } from '../../hooks/useAuth';
import Badge from '../../components/common/Badge';
import LoadingSkeleton from '../../components/common/LoadingSkeleton';
import Modal from '../../components/common/Modal';
import SEO from '../../components/common/SEO';
import NoImagePlaceholder from '../../components/common/NoImagePlaceholder';
import { formatPriceRange as formatPrice, formatIndianCurrency } from '../../utils/formatters';

function isSafeUrl(url) {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  return (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('tel:') ||
    trimmed.startsWith('mailto:')
  );
}

function isSafeImageUrl(url) {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  return (
    /^https?:\/\//i.test(trimmed) ||
    /^\/(?!\/)/.test(trimmed)
  );
}

export default function ProjectDetailPage() {
  const { id, slug } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const { success, error, info } = useToast();

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [lightboxImage, setLightboxImage] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  // BHK filter state for Configurations and Floor Plans
  const [selectedBhk, setSelectedBhk] = useState('ALL');
  const [brochureSlide, setBrochureSlide] = useState(0);
  const [showStickyNav, setShowStickyNav] = useState(false);

  // Interactive EMI Calculator State
  const [loanAmount, setLoanAmount] = useState(20000000);
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenureYears, setTenureYears] = useState(20);

  // Enquiry Modal State
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [submittingEnquiry, setSubmittingEnquiry] = useState(false);
  const [enquiryForm, setEnquiryForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  // Sync user details into enquiry form when user is authenticated
  useEffect(() => {
    if (user) {
      setEnquiryForm((prev) => ({
        ...prev,
        name: prev.name || user.name || '',
        email: prev.email || user.email || '',
        phone: prev.phone || user.phone || '',
      }));
    }
  }, [user]);

  const lightboxCloseRef = useRef(null);
  const lightboxTriggerRef = useRef(null);
  const quickNavRef = useRef(null);

  const openLightbox = (src, alt, label, items = null, startIndex = 0) => {
    lightboxTriggerRef.current = document.activeElement;
    if (Array.isArray(items) && items.length > 0) {
      const normalized = items.map((item, i) => ({
        src: item.imageUrl || item.src,
        alt: item.caption || `${project?.name || 'Project'} photo ${i + 1}`,
        label: item.caption || `${project?.name || 'Project'} photo ${i + 1}`,
      }));
      const safeIndex = Math.max(0, Math.min(startIndex, normalized.length - 1));
      setLightboxIndex(safeIndex);
      setLightboxImage({ items: normalized, label: label || normalized[safeIndex].label });
    } else {
      setLightboxIndex(0);
      setLightboxImage({ src, alt, label });
    }
  };

  const handleBrochureDownload = async () => {
    if (!user) {
      error('Please login first to download the official brochure.');
      navigate('/login', { state: { from: location } });
      return;
    }

    const docBrochure = Array.isArray(project?.documents)
      ? project.documents.find((d) => d.documentType === 'BROCHURE' && isSafeUrl(d.fileUrl))
      : null;
    const rawUrl = isSafeUrl(project?.brochureUrl)
      ? project.brochureUrl.trim()
      : (docBrochure?.fileUrl ? docBrochure.fileUrl.trim() : '');

    if (!rawUrl) {
      info('Brochure file is not uploaded yet. Submit an enquiry to receive it.');
      setEnquiryModalOpen(true);
      return;
    }

    const safeFileName = `${(project?.slug || project?.name || 'project')
      .toString()
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, '-')}-brochure.pdf`;

    try {
      const response = await fetch(rawUrl);
      if (!response.ok) throw new Error('Download failed');
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = safeFileName;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(blobUrl);
      success('Brochure download started.');
    } catch {
      window.open(rawUrl, '_blank', 'noopener,noreferrer');
    }
  };

  // Handle escape key, arrow navigation, body scroll lock, focus entry/trap, and focus restoration for lightbox
  useEffect(() => {
    if (!lightboxImage) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    lightboxCloseRef.current?.focus();
    const total = Array.isArray(lightboxImage.items) ? lightboxImage.items.length : 0;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightboxImage(null);
      } else if (e.key === 'ArrowRight' && total > 1) {
        e.preventDefault();
        setLightboxIndex((prev) => (prev + 1) % total);
      } else if (e.key === 'ArrowLeft' && total > 1) {
        e.preventDefault();
        setLightboxIndex((prev) => (prev - 1 + total) % total);
      } else if (e.key === 'Tab') {
        e.preventDefault();
        lightboxCloseRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      const trigger = lightboxTriggerRef.current;
      lightboxTriggerRef.current = null;
      if (trigger && trigger.isConnected && typeof trigger.focus === 'function') {
        trigger.focus();
      }
    };
  }, [lightboxImage]);

  // Show Quick-Nav bar after scrolling past hero & sync active tab with scroll position (scroll-spy)
  useEffect(() => {
    const sectionIds = [
      'floorplans',
      'configurations',
      'amenities',
      'masterplan',
      'price-trends',
      'emi-calculator',
      'reviews',
      'connectivity',
      'developer',
      'faqs',
    ];

    const handleScroll = () => {
      setShowStickyNav(window.scrollY > 360);

      let currentSection = '';
      for (const secId of sectionIds) {
        const el = document.getElementById(secId);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 180) {
          currentSection = secId;
        }
      }
      if (currentSection) {
        setActiveTab((prev) => (prev === currentSection ? prev : currentSection));
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [project]);

  // Keep the active tab visible inside the horizontal Quick-Nav bar
  useEffect(() => {
    if (!showStickyNav || !quickNavRef.current) return;
    const container = quickNavRef.current;
    const activeBtn = container.querySelector(`[data-tab-id="${activeTab}"]`);
    if (!activeBtn) return;
    const targetLeft = activeBtn.offsetLeft - (container.clientWidth / 2) + (activeBtn.offsetWidth / 2);
    container.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
  }, [activeTab, showStickyNav]);

  useEffect(() => {
    let isMounted = true;
    const identifier = slug || id;

    if (!identifier) {
      setLoading(false);
      setProject(null);
      return;
    }

    // Reset view state when switching projects
    setSelectedBhk('ALL');
    setBrochureSlide(0);
    setOpenFaqIndex(null);
    setLightboxImage(null);
    setActiveTab('overview');

    const fetchProject = async () => {
      setLoading(true);
      try {
        let res;
        if (isNaN(identifier) || slug) {
          res = await projectService.getProjectBySlug(identifier);
        } else {
          res = await projectService.getProjectById(identifier);
        }
        const data = res?.data || res;
        if (isMounted) {
          setProject(data);
          if (data?.minPrice && Number.isFinite(Number(data.minPrice))) {
            setLoanAmount(Number(data.minPrice));
          }
        }
      } catch (err) {
        if (isMounted) {
          error('Project details not found or project is not currently published.');
          setProject(null);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchProject();
    return () => {
      isMounted = false;
    };
  }, [id, slug]);

  // EMI Calculation Logic with full finite numeric guards
  const emiCalculation = useMemo(() => {
    const validLoan = Number.isFinite(loanAmount) && loanAmount > 0 ? loanAmount : 20000000;
    const validDownPercent = Number.isFinite(downPaymentPercent) && downPaymentPercent >= 0 && downPaymentPercent < 100
      ? downPaymentPercent
      : 20;
    const validRate = Number.isFinite(interestRate) && interestRate > 0 ? interestRate : 8.5;
    const validTenure = Number.isFinite(tenureYears) && tenureYears > 0 ? tenureYears : 20;

    const principal = validLoan * (1 - validDownPercent / 100);
    const monthlyRate = validRate / (12 * 100);
    const totalMonths = validTenure * 12;

    if (principal <= 0 || monthlyRate <= 0 || totalMonths <= 0) {
      return { principal: 0, monthlyEmi: 0, totalInterest: 0, totalPayment: 0, principalShare: 0, interestShare: 0 };
    }

    const factor = Math.pow(1 + monthlyRate, totalMonths);
    const monthlyEmi = (principal * monthlyRate * factor) / (factor - 1);
    const totalPayment = monthlyEmi * totalMonths;
    const totalInterest = totalPayment - principal;

    return {
      principal: Math.round(principal),
      monthlyEmi: Math.round(monthlyEmi),
      totalInterest: Math.round(totalInterest),
      totalPayment: Math.round(totalPayment),
      principalShare: totalPayment > 0 ? Math.round((principal / totalPayment) * 100) : 0,
      interestShare: totalPayment > 0 ? Math.round((totalInterest / totalPayment) * 100) : 0,
    };
  }, [loanAmount, downPaymentPercent, interestRate, tenureYears]);

  const handleEnquirySubmit = async (e) => {
    e.preventDefault();
    if (!enquiryForm.name || !enquiryForm.email || !enquiryForm.phone) {
      error('Please fill in your name, email, and contact phone number.');
      return;
    }

    setSubmittingEnquiry(true);
    try {
      const payload = {
        name: enquiryForm.name,
        email: enquiryForm.email,
        phone: enquiryForm.phone,
        message: enquiryForm.message || `Inquiry for project: ${project?.name || 'Real Estate Project'}`,
        propertyId: null,
      };

      await enquiryService.submitEnquiry(payload);
      success('Your consultation request has been received by Keystone Realty Advisor. A dedicated senior advisor will connect with you shortly.');
      setEnquiryModalOpen(false);
      setEnquiryForm((prev) => ({
        name: user ? user.name : '',
        email: user ? user.email : '',
        phone: user ? user.phone : '',
        message: '',
      }));
    } catch (err) {
      error('Failed to submit consultation request. Please reach us at +91 11 4563 6766 or +91 9911956274.');
    } finally {
      setSubmittingEnquiry(false);
    }
  };

  if (loading) {
    return (
      <div style={{ backgroundColor: 'var(--bg-secondary)', minHeight: '100vh', padding: '3rem 0' }}>
        <h1 style={{ position: 'absolute', width: '1px', height: '1px', padding: 0, margin: '-1px', overflow: 'hidden', clip: 'rect(0,0,0,0)', border: 0 }}>
          Luxury Real Estate Projects | Keystone Realty Advisor
        </h1>
        <div className="container" style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 1.5rem' }}>
          <LoadingSkeleton height="380px" borderRadius="12px" />
          <div style={{ marginTop: '2rem', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 340px', gap: '2rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <LoadingSkeleton height="40px" width="70%" />
              <LoadingSkeleton height="20px" width="40%" />
              <LoadingSkeleton height="150px" />
            </div>
            <LoadingSkeleton height="300px" />
          </div>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div style={{ backgroundColor: 'var(--bg-secondary)', minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <SEO title="Project Not Found" description="This project is not available." noIndex={true} />
        <div className="card" style={{ padding: '3rem', textAlign: 'center', maxWidth: '500px' }}>
          <Building2 size={48} color="var(--color-gold-500)" style={{ margin: '0 auto 1.5rem auto' }} />
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.75rem' }}>Project Not Found</h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.9375rem' }}>
            The requested real estate project is either unavailable or has not been published yet.
          </p>
          <Link to="/projects" className="btn btn-primary">
            Explore All Projects
          </Link>
        </div>
      </div>
    );
  }

  // Derive dynamic facts with safe fallbacks
  const isSignatureGlobal = project.slug?.includes('signature') || project.builderName?.toLowerCase().includes('signature');
  const isConscientParq = project.slug?.includes('conscient') || project.builderName?.toLowerCase().includes('conscient');

  const displayArea = project.projectArea || (isSignatureGlobal ? '5.01 Acres' : (isConscientParq ? '5.6 Acres' : '5+ Acres'));
  const displayTowers = project.totalTowers || (isSignatureGlobal ? 'Stilt + 4 Floors (Low-Rise)' : (isConscientParq ? '4 Towers • 40 Floors' : 'High-Rise Towers'));
  const displayUnits = project.totalUnits || (isSignatureGlobal ? '350+ Luxury Floors' : (isConscientParq ? '448 Units' : 'Verified Units'));
  const displaySizes = project.sizeRange || (isSignatureGlobal ? '1050 - 1400 sq.ft.' : (isConscientParq ? '1063 - 1537 sq.ft.' : 'Spacious Layouts'));
  const displayPossession = project.possessionDate || (isSignatureGlobal ? 'Ready to Move' : (isConscientParq ? 'February 2030' : 'On Schedule'));
  const displayLaunch = project.launchDate || (isSignatureGlobal ? '2022' : (isConscientParq ? 'May 2024' : 'Recent'));
  const displayRate = project.pricePerSqft && Number.isFinite(Number(project.pricePerSqft))
    ? `₹${Number(project.pricePerSqft).toLocaleString('en-IN')} / sq.ft.`
    : (isSignatureGlobal ? '₹19,047 / sq.ft.' : (isConscientParq ? '₹31,980 / sq.ft.' : 'Competitive Rate'));

  const locationLabel = [project.address, project.locality, project.city, project.state].filter(Boolean).join(', ');

  // Group Amenities by Category
  const amenitiesByCategory = (project.amenities || []).reduce((acc, item) => {
    const cat = item.category || 'LIFESTYLE';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(item);
    return acc;
  }, {});

  // Group Specifications by Category
  const specsByCategory = (project.specifications || []).reduce((acc, item) => {
    const cat = item.category || 'GENERAL';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(item);
    return acc;
  }, {});

  // Filter configurations by BHK
  const filteredConfigs = (project.configurations || []).filter((cfg) => {
    if (selectedBhk === 'ALL') return true;
    return String(cfg.bedrooms) === String(selectedBhk);
  });

  // Filter floor plans by BHK
  const filteredFloorPlans = (project.floorPlans || []).filter((fp) => {
    if (selectedBhk === 'ALL') return true;
    if (fp.bedrooms) return String(fp.bedrooms) === String(selectedBhk);
    if (fp.configurationName && fp.configurationName.includes(`${selectedBhk} BHK`)) return true;
    if (fp.title && fp.title.includes(`${selectedBhk} BHK`)) return true;
    return false;
  });

  // Deduplicated gallery images + site/master plan image
  const rawImages = [
    ...(Array.isArray(project.galleryImages) ? project.galleryImages : []),
    ...(Array.isArray(project.images) ? project.images : []),
  ];
  const seenImageUrls = new Set();
  const galleryList = rawImages.reduce((acc, img) => {
    const rawUrl = img?.imageUrl;
    if (!isSafeImageUrl(rawUrl)) return acc;
    const trimmedUrl = rawUrl.trim();
    if (seenImageUrls.has(trimmedUrl)) return acc;
    seenImageUrls.add(trimmedUrl);
    acc.push({ ...img, imageUrl: trimmedUrl });
    return acc;
  }, []);
  if (galleryList.length === 0 && isSafeImageUrl(project.coverImageUrl)) {
    galleryList.push({ id: 'cover', imageUrl: project.coverImageUrl.trim(), caption: `${project.name} Overview` });
  }
  const sitePlanEntry = rawImages.find(
    (img) =>
      isSafeImageUrl(img?.imageUrl) &&
      (img.imageType === 'SITE_PLAN' ||
        img.imageType === 'MASTER_PLAN' ||
        (img.caption && /site\s*plan|master\s*plan/i.test(img.caption)))
  );
  const masterPlanImage =
    sitePlanEntry?.imageUrl?.trim() ||
    (isSafeImageUrl(project.coverImageUrl) ? project.coverImageUrl.trim() : '');

  // Unique BHKs available
  const availableBhks = Array.from(
    new Set((project.configurations || []).map((c) => c.bedrooms).filter((b) => b != null && Number(b) > 0))
  ).sort((a, b) => Number(a) - Number(b)).map(String);

  // Dynamic FAQs
  const dynamicFaqs = [
    {
      q: `What is the exact location and address of ${project.name}?`,
      a: `${project.name} is situated at ${locationLabel || 'Delhi NCR'}. The location provides seamless road connectivity and quick access to prime business corridors.`
    },
    {
      q: `Who is the developer of ${project.name} and what is their track record?`,
      a: `${project.name} is developed by ${project.builderName || 'a reputed developer'}. The developer has an established reputation for quality structural engineering and timely delivery.`
    },
    {
      q: `What is the Haryana RERA registration number for ${project.name}?`,
      a: `The project is legally registered with Haryana Real Estate Regulatory Authority under registration ID: ${project.reraNumber || 'HRERA Registered'}. All statutory approvals are verified.`
    },
    {
      q: `What unit configurations and prices are available in ${project.name}?`,
      a: `${project.name} features ${availableBhks.length > 0 ? availableBhks.map((b) => `${b} BHK`).join(', ') : '2, 3 and 4 BHK'} residences with prices ranging from ${formatPrice(project.minPrice, project.maxPrice, project.priceType)}.`
    },
    {
      q: `What is the possession date and current construction status?`,
      a: `The project status is ${project.status?.replace(/_/g, ' ') || 'Active'}. Possession is scheduled for ${displayPossession}.`
    },
    {
      q: `What are the key clubhouse and lifestyle amenities provided?`,
      a: `Residents get access to an exclusive Clubhouse, Swimming Pool, Fitness Gymnasium, Jogging Track, Landscaped Greens, 3-Tier Security, and Dedicated Parking.`
    },
    {
      q: `How can I schedule a private site visit or receive the official brochure?`,
      a: `You can schedule an accompanied private site inspection or download the complete brochure by clicking 'Request Project Consultation', calling our corporate desk at +91 11 4563 6766, or connecting on WhatsApp at +91 9911956274.`
    }
  ];

  const projectCanonical = `/projects/${project.slug || project.id}`;
  const rawProjectTitle = project.name || 'Luxury Real Estate Project';
  const cleanProjectTitle = rawProjectTitle.length > 40 ? `${rawProjectTitle.slice(0, 37)}...` : rawProjectTitle;
  const projectPageTitle = `${cleanProjectTitle}${project.city ? ` in ${project.city}` : ''} | Keystone Realty`;

  let projectPageDesc = project.shortDescription || '';
  if (projectPageDesc.length < 120 || projectPageDesc.length > 155) {
    const builder = project.builderName ? ` by ${project.builderName}` : '';
    const loc = project.locality ? ` at ${project.locality}, ${project.city || 'Delhi NCR'}` : ` in ${project.city || 'Delhi NCR'}`;
    projectPageDesc = `${project.name}${builder}${loc}. Explore floor plans, amenities, price trends and book consultation.`;
    if (projectPageDesc.length > 155) {
      projectPageDesc = `${project.name}${loc}. Explore floor plans, amenities and book consultation.`;
    }
    if (projectPageDesc.length > 155) {
      projectPageDesc = projectPageDesc.slice(0, 152).trim() + '...';
    }
  }

  // Combined Schemas (RealEstateListing + FAQPage)
  const seoSchemas = (project.slug === 'signature-global-city-63a-sector-63a-gurgaon')
    ? {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Signature Global City 63A Gurgaon | Keystone',
        description: 'Signature Global City 63A in Sector 63A, Gurugram offers EDGE-certified DDJAY Stilt + 4 independent luxury floors designed by Padma Bhushan Architect.',
        url: 'https://www.keystonerealtyadvisor.com/projects/signature-global-city-63a-sector-63a-gurgaon',
        publisher: {
          '@type': 'Organization',
          name: 'Keystone Realty Advisor',
          url: 'https://www.keystonerealtyadvisor.com',
        },
      }
    : [
    {
      '@context': 'https://schema.org',
      '@type': 'RealEstateListing',
      name: project.name,
      description: project.description || project.shortDescription || project.name,
      url: `https://keystonerealtyadvisor.com${projectCanonical}`,
      ...(project.coverImageUrl && isSafeUrl(project.coverImageUrl) ? { image: project.coverImageUrl } : {}),
      ...(project.builderName ? { about: { '@type': 'Organization', name: project.builderName } } : {}),
      ...(project.minPrice || project.maxPrice ? {
        offers: {
          '@type': 'AggregateOffer',
          priceCurrency: 'INR',
          lowPrice: project.minPrice || project.maxPrice,
          highPrice: project.maxPrice || project.minPrice,
        }
      } : {})
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: dynamicFaqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a
        }
      }))
    }
  ];

  return (
    <div style={{ backgroundColor: 'var(--bg-secondary)', minHeight: '100vh', paddingBottom: '6rem' }}>
      <SEO
        title={projectPageTitle}
        description={projectPageDesc}
        canonicalUrl={projectCanonical}
        ogImage={project.coverImageUrl || '/keystone-logo.png'}
        twitterCard="summary_large_image"
        geoPlacename={`${project.locality || 'Gurugram'}, ${project.city || 'Gurgaon'}, India`}
        locality={project.city || project.locality || 'Gurgaon'}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Projects', path: '/projects' },
          { name: project.name, path: projectCanonical },
        ]}
        schema={seoSchemas}
      />

      {/* 1. Top Photo Mosaic + Clean Header (Exact 99acres Showcase Layout) */}
      <div style={{ backgroundColor: 'var(--bg-primary)', borderBottom: '1px solid var(--border-color)', padding: '1.25rem 0 1.75rem 0' }}>
        <div className="container" style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 1.5rem' }}>
          {/* Photo Mosaic: 1 Large Left + 2 Stacked Right */}
          {galleryList.length >= 3 ? (
            <div className="project-hero-mosaic" style={{ display: 'grid', gridTemplateColumns: '1.55fr 1fr', gap: '10px', marginBottom: '1rem' }}>
              <button
                type="button"
                onClick={() => openLightbox(galleryList[0].imageUrl, galleryList[0].caption || `${project.name} Showcase`, `All Photos (${galleryList.length}) — ${project.name}`, galleryList, 0)}
                aria-label={`All Photos (${galleryList.length}): ${galleryList[0].caption || project.name}`}
                style={{ padding: 0, border: '1px solid var(--border-color)', borderRadius: '10px', overflow: 'hidden', position: 'relative', cursor: 'pointer', backgroundColor: '#0F172A', display: 'block', width: '100%', height: '320px' }}
              >
                <img
                  src={galleryList[0].imageUrl}
                  alt=""
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
                <span style={{ position: 'absolute', bottom: '12px', left: '12px', padding: '6px 12px', backgroundColor: 'rgba(11,15,25,0.85)', color: '#FFFFFF', borderRadius: '6px', fontSize: '0.8125rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '6px', border: '1px solid rgba(255,255,255,0.18)' }}>
                  <Camera size={14} color="var(--color-gold-400)" aria-hidden="true" />
                  <span>All Photos ({galleryList.length})</span>
                </span>
              </button>

              <div style={{ display: 'grid', gridTemplateRows: '1fr 1fr', gap: '10px', height: '320px' }}>
                {galleryList.slice(1, 3).map((img, idx) => (
                  <button
                    key={img.imageUrl}
                    type="button"
                    onClick={() => openLightbox(img.imageUrl, img.caption || `${project.name} view ${idx + 2}`, `All Photos (${galleryList.length}) — ${project.name}`, galleryList, idx + 1)}
                    aria-label={`${img.caption || `View ${idx + 2}`} — ${project.name}`}
                    style={{ padding: 0, border: '1px solid var(--border-color)', borderRadius: '10px', overflow: 'hidden', position: 'relative', cursor: 'pointer', backgroundColor: '#0F172A', display: 'block', width: '100%', height: '100%' }}
                  >
                    <img
                      src={img.imageUrl}
                      alt=""
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                    <span style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1.25rem 0.75rem 0.55rem', background: 'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.68) 30%, rgba(0,0,0,0.92) 100%)', color: '#FFFFFF', fontSize: '0.78rem', fontWeight: 600, textAlign: 'left', display: 'block' }}>
                      {img.caption || `View ${idx + 2}`}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : galleryList.length > 0 && (
            <button
              type="button"
              onClick={() => openLightbox(galleryList[0].imageUrl, galleryList[0].caption || `${project.name} Showcase`, `All Photos (${galleryList.length}) — ${project.name}`, galleryList, 0)}
              aria-label={`${galleryList[0].caption || project.name} — Zoom`}
              style={{ width: '100%', padding: 0, border: '1px solid var(--border-color)', borderRadius: '10px', overflow: 'hidden', position: 'relative', cursor: 'pointer', backgroundColor: '#0F172A', display: 'block', marginBottom: '1rem' }}
            >
              <img
                src={galleryList[0].imageUrl}
                alt=""
                style={{ width: '100%', height: 'clamp(220px, 32vw, 340px)', objectFit: 'cover', display: 'block' }}
              />
              <span style={{ position: 'absolute', bottom: '12px', right: '12px', padding: '5px 10px', backgroundColor: 'rgba(11,15,25,0.85)', color: '#FFFFFF', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <Maximize2 size={12} aria-hidden="true" />
                <span>Zoom</span>
              </span>
            </button>
          )}

          {/* Breadcrumb below Photo Mosaic */}
          <nav aria-label="Breadcrumb" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8125rem', color: 'var(--text-muted)', marginBottom: '1rem', flexWrap: 'wrap' }}>
            <Link to="/" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link to="/projects" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Projects</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{project.name}</span>
          </nav>

          {/* Project Title Row + View Number & Rating */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1.25rem', marginBottom: '1rem' }}>
            <div style={{ flex: '1 1 360px', minWidth: 0 }}>
              <h1 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 700, margin: '0 0 0.25rem 0', letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>
                {project.name}
              </h1>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', fontSize: '0.9375rem', marginBottom: '0.75rem' }}>
                <MapPin size={15} color="var(--color-gold-700)" aria-hidden="true" style={{ flexShrink: 0 }} />
                <span>{locationLabel}</span>
              </div>

              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                {project.reraNumber && (
                  <a
                    href="https://haryanarera.gov.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      padding: '4px 10px',
                      backgroundColor: '#0D9488',
                      borderRadius: '4px',
                      color: '#FFFFFF',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      textDecoration: 'none'
                    }}
                    title="Click to verify on Haryana RERA official portal"
                    aria-label={`RERA registration ${project.reraNumber}, click to verify on official portal`}
                  >
                    <ShieldCheck size={13} aria-hidden="true" />
                    <span>RERA</span>
                    <ExternalLink size={11} aria-hidden="true" style={{ opacity: 0.85 }} />
                  </a>
                )}
                <span style={{ padding: '4px 10px', backgroundColor: '#ECFDF5', color: '#047857', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600 }}>
                  Zero Brokerage
                </span>
                {project.floorPlans?.length > 0 && (
                  <span style={{ padding: '4px 10px', backgroundColor: '#F3F4F6', color: 'var(--text-primary)', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600 }}>
                    Floor Plans Available
                  </span>
                )}
                {project.amenities?.length > 0 && (
                  <span style={{ padding: '4px 10px', backgroundColor: '#F3F4F6', color: 'var(--text-primary)', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600 }}>
                    +{project.amenities.length} Top Facilities
                  </span>
                )}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.75rem' }}>
              <button
                type="button"
                onClick={() => setEnquiryModalOpen(true)}
                className="btn btn-primary"
                style={{ padding: '0.65rem 1.35rem', fontSize: '0.9375rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '6px' }}
              >
                <PhoneCall size={15} aria-hidden="true" />
                <span>View Number</span>
              </button>
            </div>
          </div>

          {/* Possession Status Strip */}
          <div style={{ backgroundColor: '#F1F5F9', border: '1px solid var(--border-color)', borderRadius: '10px', padding: '0.9rem 1.25rem', marginBottom: '1.15rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
            <div>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Possession Status
              </div>
              <div style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: '2px' }}>
                {project.possessionDate || 'Ready to Move'}
              </div>
            </div>
            {project.reraNumber && (
              <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                RERA: {project.reraNumber}
              </div>
            )}
          </div>

          {/* Price Range & Download Brochure Bar */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Price Range</span>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.625rem', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '1.625rem', fontWeight: 700, color: 'var(--color-gold-700)', fontFamily: 'var(--font-display)' }}>
                  {formatPrice(project.minPrice, project.maxPrice, project.priceType)}
                </span>
                {project.pricePerSqft && (
                  <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                    ({displayRate})
                  </span>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={handleBrochureDownload}
              className="btn btn-outline-gold"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '0.65rem 1.2rem', fontWeight: 600 }}
            >
              <Download size={15} aria-hidden="true" />
              <span>{user ? 'Download Brochure' : 'Login to Download Brochure'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 3. Sticky Quick-Nav Tabs (Appears fixed below Navbar only when scrolled, 99acres style) */}
      {showStickyNav && (
      <nav aria-label="Project sections" style={{ backgroundColor: 'var(--bg-primary)', borderBottom: '1px solid var(--border-color)', position: 'fixed', top: 'var(--header-height)', left: 0, right: 0, zIndex: 35, boxShadow: '0 4px 14px rgba(15, 23, 42, 0.08)' }}>
        <div className="container" style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 1.5rem', display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
          <button
            type="button"
            aria-label="Scroll tabs left"
            onClick={() => quickNavRef.current?.scrollBy({ left: -240, behavior: 'smooth' })}
            style={{ width: '34px', height: '34px', borderRadius: '9999px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-secondary)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0, boxShadow: '0 2px 6px rgba(15, 23, 42, 0.08)' }}
          >
            <ChevronLeft size={16} aria-hidden="true" />
          </button>

          <div
            ref={quickNavRef}
            onWheel={(e) => {
              if (e.deltaY !== 0 && quickNavRef.current) {
                quickNavRef.current.scrollLeft += e.deltaY;
              }
            }}
            style={{ flex: 1, minWidth: 0, display: 'flex', gap: '1.75rem', overflowX: 'auto', WebkitOverflowScrolling: 'touch', scrollbarWidth: 'none' }}
          >
            {[
              ...(project.floorPlans?.length > 0
                ? [{ id: 'floorplans', label: 'Floor Plans' }]
                : project.configurations?.length > 0
                  ? [{ id: 'configurations', label: 'Floor Plans' }]
                  : []),
              ...(project.amenities?.length > 0 ? [{ id: 'amenities', label: 'Facilities' }] : []),
              { id: 'masterplan', label: 'Brochure' },
              ...(project.priceInsights
                ? [{ id: 'price-trends', label: 'Price Trends' }]
                : [{ id: 'emi-calculator', label: 'EMI' }]),
              ...(project.featureRatings ? [{ id: 'reviews', label: 'Society Reviews' }] : []),
              { id: 'connectivity', label: 'Explore Locality' },
              { id: 'developer', label: 'Builder' },
              { id: 'faqs', label: 'FAQs' },
            ].map((tab) => (
              <button
                key={tab.id}
                data-tab-id={tab.id}
                type="button"
                aria-current={activeTab === tab.id ? 'location' : undefined}
                onClick={() => {
                  setActiveTab(tab.id);
                  const el = document.getElementById(tab.id);
                  if (el) {
                    const y = el.getBoundingClientRect().top + window.scrollY - 135;
                    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
                  }
                }}
                style={{
                  padding: '1.05rem 0.35rem',
                  border: 'none',
                  background: 'transparent',
                  color: activeTab === tab.id ? 'var(--color-gold-700)' : 'var(--text-secondary)',
                  fontWeight: activeTab === tab.id ? 700 : 500,
                  fontSize: '0.9375rem',
                  cursor: 'pointer',
                  borderBottom: activeTab === tab.id ? '2.5px solid var(--color-gold-700)' : '2.5px solid transparent',
                  whiteSpace: 'nowrap',
                  transition: 'all 150ms ease',
                  flexShrink: 0,
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            aria-label="Scroll tabs right"
            onClick={() => quickNavRef.current?.scrollBy({ left: 240, behavior: 'smooth' })}
            style={{ width: '34px', height: '34px', borderRadius: '9999px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-secondary)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0, boxShadow: '0 2px 6px rgba(15, 23, 42, 0.08)' }}
          >
            <ChevronRight size={16} aria-hidden="true" />
          </button>

          <div className="quick-nav-actions" style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', flexShrink: 0, paddingLeft: '0.75rem', borderLeft: '1px solid var(--border-color)' }}>
            <button
              type="button"
              onClick={handleBrochureDownload}
              className="btn btn-sm btn-outline-gold"
              style={{ padding: '0.55rem 1.05rem', fontSize: '0.875rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '6px', whiteSpace: 'nowrap' }}
            >
              <Download size={15} aria-hidden="true" />
              <span>Brochure</span>
            </button>
            <button
              type="button"
              onClick={() => setEnquiryModalOpen(true)}
              className="btn btn-sm btn-primary"
              style={{ padding: '0.55rem 1.1rem', fontSize: '0.875rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '6px', whiteSpace: 'nowrap' }}
            >
              <PhoneCall size={15} aria-hidden="true" />
              <span>View Number</span>
            </button>
          </div>
        </div>
      </nav>
      )}

      {/* 4. Main Body Container */}
      <div className="container project-detail-grid-wrapper" style={{ maxWidth: '1240px', margin: '2.5rem auto 0 auto', padding: '0 1.5rem', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 340px', gap: '2.5rem', alignItems: 'start' }}>

        {/* Left Column: Rich Sections */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>

          {/* Section: Overview & Key Facts */}
          <section id="overview" className="card" style={{ padding: '2rem', scrollMarginTop: '130px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
              <h2 style={{ fontSize: '1.375rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Building2 size={20} color="var(--color-gold-500)" aria-hidden="true" />
                <span>Project Overview & Key Facts</span>
              </h2>

              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '4px 10px', backgroundColor: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)', borderRadius: '4px', fontSize: '0.75rem', color: '#10B981', fontWeight: 600 }}>
                <ShieldCheck size={14} aria-hidden="true" />
                <span>Verified by Keystone Due Diligence</span>
              </div>
            </div>

            {/* Dynamic Key Facts Matrix */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 170px), 1fr))', gap: '1rem', padding: '1.25rem', backgroundColor: 'var(--bg-secondary)', borderRadius: '8px', border: '1px solid var(--border-color)', marginBottom: '1.5rem' }}>
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Project Land Area</span>
                <div style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text-primary)', marginTop: '2px' }}>
                  {displayArea}
                </div>
              </div>
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Towers & Structure</span>
                <div style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text-primary)', marginTop: '2px' }}>
                  {displayTowers}
                </div>
              </div>
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Total Project Inventory</span>
                <div style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text-primary)', marginTop: '2px' }}>
                  {displayUnits}
                </div>
              </div>
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Floor Size Range</span>
                <div style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text-primary)', marginTop: '2px' }}>
                  {displaySizes}
                </div>
              </div>
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Possession Timeline</span>
                <div style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text-primary)', marginTop: '2px' }}>
                  {displayPossession}
                </div>
              </div>
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Launch Date</span>
                <div style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text-primary)', marginTop: '2px' }}>
                  {displayLaunch}
                </div>
              </div>
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Current Status</span>
                <div style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--color-gold-500)', marginTop: '2px' }}>
                  {project.status?.replace(/_/g, ' ') || 'Published'}
                </div>
              </div>
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Average Base Rate</span>
                <div style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text-primary)', marginTop: '2px' }}>
                  {displayRate}
                </div>
              </div>
            </div>

            {project.shortDescription && (
              <p style={{ fontSize: '1.0625rem', fontWeight: 500, color: 'var(--text-primary)', lineHeight: 1.6, marginBottom: '1rem' }}>
                {project.shortDescription}
              </p>
            )}

            {project.description && (
              <div style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', lineHeight: 1.7, whiteSpace: 'pre-line' }}>
                {project.description}
              </div>
            )}

            {Array.isArray(project.phases) && project.phases.length > 0 && (
              <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-color)' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 0.875rem 0' }}>
                  Current Construction Status &amp; RERA Phases
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '0.875rem' }}>
                  {project.phases.map((phase, idx) => {
                    if (!phase || typeof phase !== 'object') return null;
                    return (
                      <div key={phase.id ?? `${phase.name || 'phase'}-${idx}`} style={{ padding: '1rem', backgroundColor: 'var(--bg-secondary)', borderRadius: '8px', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: '0.375rem', minWidth: 0 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                          <strong style={{ fontSize: '0.8125rem', color: 'var(--text-primary)' }}>{phase.name || `Phase ${idx + 1}`}</strong>
                          {phase.status && (
                            <Badge variant={/ready/i.test(phase.status) ? 'success' : 'gold'}>{phase.status}</Badge>
                          )}
                        </div>
                        {phase.towers && (
                          <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>{phase.towers}</span>
                        )}
                        {phase.rera && (
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', overflowWrap: 'anywhere' }}>RERA: {phase.rera}</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </section>

          {/* Section: Configurations & BHK Filter */}
          {project.configurations && project.configurations.length > 0 && (
            <section id="configurations" className="card" style={{ padding: '2rem', scrollMarginTop: '130px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
                <div>
                  <h2 style={{ fontSize: '1.375rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Layers size={20} color="var(--color-gold-500)" aria-hidden="true" />
                    <span>Unit Configurations & Pricing ({filteredConfigs.length})</span>
                  </h2>
                  <p style={{ fontSize: '0.84375rem', color: 'var(--text-secondary)', margin: '4px 0 0 0' }}>
                    Filter by bedroom count to evaluate space parameters and exact unit pricing.
                  </p>
                </div>

                {/* BHK Filter Tabs */}
                {availableBhks.length > 0 && (
                  <div
                    role="group"
                    aria-label="Filter configurations by bedroom count"
                    style={{ display: 'flex', gap: '6px', backgroundColor: 'var(--bg-secondary)', padding: '4px', borderRadius: '8px', border: '1px solid var(--border-color)' }}
                  >
                    <button
                      type="button"
                      aria-pressed={selectedBhk === 'ALL'}
                      onClick={() => setSelectedBhk('ALL')}
                      style={{
                        padding: '6px 12px',
                        borderRadius: '6px',
                        border: 'none',
                        fontSize: '0.8125rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        backgroundColor: selectedBhk === 'ALL' ? 'var(--color-gold-500)' : 'transparent',
                        color: selectedBhk === 'ALL' ? '#070A11' : 'var(--text-secondary)',
                        transition: 'all 150ms ease'
                      }}
                    >
                      All ({project.configurations.length})
                    </button>
                    {availableBhks.map((bhk) => (
                      <button
                        key={bhk}
                        type="button"
                        aria-pressed={selectedBhk === bhk}
                        onClick={() => setSelectedBhk(bhk)}
                        style={{
                          padding: '6px 12px',
                          borderRadius: '6px',
                          border: 'none',
                          fontSize: '0.8125rem',
                          fontWeight: 600,
                          cursor: 'pointer',
                          backgroundColor: selectedBhk === bhk ? 'var(--color-gold-500)' : 'transparent',
                          color: selectedBhk === bhk ? '#070A11' : 'var(--text-secondary)',
                          transition: 'all 150ms ease'
                        }}
                      >
                        {bhk} BHK
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '1.25rem' }}>
                {filteredConfigs.map((cfgItem, idx) => {
                  const cfg = typeof cfgItem === 'string' ? { name: cfgItem } : (cfgItem || {});
                  return (
                    <div
                      key={cfg.id ?? `cfg-${idx}-${cfg.name || ''}`}
                      style={{
                        border: '1px solid var(--border-color)',
                        borderRadius: '8px',
                        padding: '1.25rem',
                        backgroundColor: 'var(--bg-secondary)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.5rem',
                        transition: 'border-color 200ms ease',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                        <h3 style={{ fontSize: '1.0625rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>{cfg.name}</h3>
                        {cfg.availabilityStatus && (
                          <Badge variant="gold">{cfg.availabilityStatus}</Badge>
                        )}
                      </div>

                      <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', display: 'flex', gap: '1rem', marginTop: '0.25rem' }}>
                        {cfg.bedrooms != null && <span><strong>{cfg.bedrooms}</strong> Beds</span>}
                        {cfg.bathrooms != null && <span><strong>{cfg.bathrooms}</strong> Baths</span>}
                        {cfg.area && <span><strong>{cfg.area}</strong> {cfg.areaUnit || 'sq.ft.'}</span>}
                      </div>

                      {cfg.price && Number.isFinite(Number(cfg.price)) && (
                        <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-gold-500)', fontFamily: 'var(--font-display)', marginTop: 'auto', paddingTop: '0.5rem' }}>
                          {formatIndianCurrency(cfg.price)}
                        </div>
                      )}

                      {cfg.description && (
                        <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', margin: '0.25rem 0 0 0' }}>
                          {cfg.description}
                        </p>
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          setEnquiryForm((prev) => ({ ...prev, message: `Inquiring about configuration: ${cfg.name} in ${project.name}` }));
                          setEnquiryModalOpen(true);
                        }}
                        className="btn btn-outline-gold"
                        style={{ marginTop: '0.75rem', padding: '0.4rem 0.75rem', fontSize: '0.8125rem', justifyContent: 'center' }}
                      >
                        Enquire for this Unit
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Section: Floor Plans with Lightbox */}
          {project.floorPlans && project.floorPlans.length > 0 && (
            <section id="floorplans" className="card" style={{ padding: '2rem', scrollMarginTop: '130px' }}>
              <h2 style={{ fontSize: '1.375rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Layers size={20} color="var(--color-gold-500)" aria-hidden="true" />
                <span>Floor Plans & Architectural Layouts ({filteredFloorPlans.length})</span>
              </h2>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                Click any floor plan layout to zoom in high definition and inspect room dimensions.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '1.25rem' }}>
                {filteredFloorPlans.map((fp, idx) => (
                  <div
                    key={fp.id ?? `fp-${idx}`}
                    style={{
                      border: '1px solid var(--border-color)',
                      borderRadius: '8px',
                      overflow: 'hidden',
                      backgroundColor: 'var(--bg-secondary)',
                      display: 'flex',
                      flexDirection: 'column',
                    }}
                  >
                    {fp.imageUrl && isSafeImageUrl(fp.imageUrl) ? (
                      <button
                        type="button"
                        onClick={() => openLightbox(fp.imageUrl, fp.title || 'Floor plan layout', `Full screen floor plan: ${fp.title}`)}
                        aria-label={`Zoom layout for ${fp.title}`}
                        style={{
                          height: '220px',
                          cursor: 'pointer',
                          overflow: 'hidden',
                          backgroundColor: '#FFFFFF',
                          border: 'none',
                          borderBottom: '1px solid var(--border-color)',
                          position: 'relative',
                          width: '100%',
                          padding: 0,
                        }}
                      >
                        <img loading="lazy" decoding="async"
                          src={fp.imageUrl}
                          alt={fp.title}
                          style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                        />
                        <div style={{ position: 'absolute', bottom: '8px', right: '8px', padding: '4px 8px', backgroundColor: 'rgba(0,0,0,0.7)', color: '#FFFFFF', borderRadius: '4px', fontSize: '0.6875rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Maximize2 size={12} aria-hidden="true" />
                          <span>Tap to Zoom</span>
                        </div>
                      </button>
                    ) : (
                      <div style={{ height: '160px', backgroundColor: 'var(--bg-primary)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', fontSize: '0.8125rem', gap: '6px', borderBottom: '1px solid var(--border-color)' }}>
                        <Layers size={28} color="var(--color-gold-500)" aria-hidden="true" />
                        <span>Official Architectural Layout</span>
                      </div>
                    )}

                    <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                        <h3 style={{ fontSize: '1rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>{fp.title}</h3>
                        {fp.area && (
                          <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-gold-500)' }}>
                            {fp.area} {fp.areaUnit || 'sq.ft.'}
                          </span>
                        )}
                      </div>

                      {fp.description && (
                        <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginTop: '0.25rem' }}>
                          <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '4px' }}>Room Dimensions & Details:</strong>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                            {fp.description.split(',').map((room, idx) => (
                              <span key={idx} style={{ padding: '2px 8px', backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border-color)', borderRadius: '4px', fontSize: '0.75rem' }}>
                                {room.trim()}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Section: Amenities & Facilities */}
          {project.amenities && project.amenities.length > 0 && (
            <section id="amenities" className="card" style={{ padding: 'clamp(1.125rem, 3vw, 2rem)', scrollMarginTop: '130px' }}>
              <h2 style={{ fontSize: '1.375rem', fontWeight: 700, marginBottom: '1.25rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Sparkles size={20} color="var(--color-gold-500)" aria-hidden="true" />
                <span>Top Facilities &amp; Project Amenities</span>
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {Object.entries(amenitiesByCategory).map(([category, items]) => (
                  <div key={category}>
                    <h3 style={{ fontSize: '0.875rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-gold-700)', marginBottom: '0.75rem' }}>
                      {category.replace(/_/g, ' ')}
                    </h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 200px), 1fr))', gap: '0.75rem' }}>
                      {items.map((amenity, idx) => (
                        <div
                          key={amenity.id ?? `am-${idx}`}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            padding: '0.75rem 1rem',
                            backgroundColor: 'var(--bg-secondary)',
                            borderRadius: '8px',
                            border: '1px solid var(--border-color)',
                            fontSize: '0.9375rem',
                            fontWeight: 500,
                            color: 'var(--text-primary)',
                          }}
                        >
                          <CheckCircle2 size={15} color="var(--color-gold-700)" aria-hidden="true" style={{ flexShrink: 0 }} />
                          <span>{amenity.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Section: View Official Brochure */}
          <section id="masterplan" className="card" style={{ padding: 'clamp(1.125rem, 3vw, 2rem)', scrollMarginTop: '130px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.5rem' }}>
              <h2 style={{ fontSize: '1.375rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Compass size={20} color="var(--color-gold-500)" aria-hidden="true" />
                <span>View official brochure</span>
              </h2>
              <button
                type="button"
                onClick={handleBrochureDownload}
                className="btn btn-sm btn-primary"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
              >
                <Download size={14} aria-hidden="true" />
                <span>{user ? 'Download Brochure' : 'Login to Download Brochure'}</span>
              </button>
            </div>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
              {project.name} Official Brochure, Master Site Layout &amp; Floor Plan Highlights.
            </p>

            {(() => {
              const brochureSlides = galleryList.length > 0
                ? galleryList
                : (masterPlanImage ? [{ imageUrl: masterPlanImage, caption: `${project.name} Official Brochure` }] : []);
              if (brochureSlides.length === 0) {
                return <NoImagePlaceholder height="260px" />;
              }
              const safeIndex = Math.min(brochureSlide, brochureSlides.length - 1);
              const currentSlide = brochureSlides[safeIndex];
              return (
                <div style={{ borderRadius: '10px', overflow: 'hidden', backgroundColor: '#0F172A', border: '1px solid rgba(255,255,255,0.12)', padding: 'clamp(0.75rem, 2vw, 1.25rem)' }}>
                  <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '260px' }}>
                    <button
                      type="button"
                      onClick={() => openLightbox(currentSlide.imageUrl, currentSlide.caption || `${project.name} Brochure`, `Full screen brochure: ${currentSlide.caption || project.name}`, brochureSlides, safeIndex)}
                      aria-label={`Tap to Zoom: ${currentSlide.caption || `${project.name} Brochure`}`}
                      style={{ width: '100%', padding: 0, border: 'none', backgroundColor: 'transparent', cursor: 'pointer', position: 'relative', display: 'block' }}
                    >
                      <img
                        src={currentSlide.imageUrl}
                        alt=""
                        loading="lazy"
                        style={{ width: '100%', maxHeight: '420px', objectFit: 'contain', borderRadius: '6px', display: 'block', margin: '0 auto' }}
                      />
                      <span style={{ position: 'absolute', bottom: '10px', right: '10px', padding: '5px 10px', backgroundColor: 'rgba(11,15,25,0.84)', color: '#FFFFFF', borderRadius: '6px', fontSize: '0.72rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '5px', border: '1px solid rgba(255,255,255,0.2)' }}>
                        <Maximize2 size={12} aria-hidden="true" />
                        Tap to Zoom
                      </span>
                    </button>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', marginTop: '0.875rem', paddingTop: '0.75rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                    <span style={{ fontSize: '0.8125rem', color: '#E2E8F0', fontWeight: 500 }}>
                      {currentSlide.caption || `${project.name} Brochure`}
                    </span>
                    {brochureSlides.length > 1 && (
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem' }}>
                        <button
                          type="button"
                          aria-label="Previous brochure page"
                          onClick={() => setBrochureSlide((prev) => (prev - 1 + brochureSlides.length) % brochureSlides.length)}
                          style={{ width: '32px', height: '32px', borderRadius: '9999px', border: '1px solid rgba(255,255,255,0.25)', backgroundColor: 'rgba(255,255,255,0.08)', color: '#FFFFFF', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                        >
                          <ChevronLeft size={16} aria-hidden="true" />
                        </button>
                        <span style={{ fontSize: '0.8125rem', color: '#CBD5E1', fontWeight: 600 }}>
                          {safeIndex + 1} of {brochureSlides.length}
                        </span>
                        <button
                          type="button"
                          aria-label="Next brochure page"
                          onClick={() => setBrochureSlide((prev) => (prev + 1) % brochureSlides.length)}
                          style={{ width: '32px', height: '32px', borderRadius: '9999px', border: '1px solid rgba(255,255,255,0.25)', backgroundColor: 'rgba(255,255,255,0.08)', color: '#FFFFFF', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                        >
                          <ChevronRight size={16} aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })()}
          </section>

          {/* Section: Interactive Home Loan EMI Calculator */}
          <section id="emi-calculator" className="card" style={{ padding: '2rem', scrollMarginTop: '130px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.5rem' }}>
              <Calculator size={20} color="var(--color-gold-500)" aria-hidden="true" />
              <h2 style={{ fontSize: '1.375rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>
                Home Loan & Monthly EMI Calculator
              </h2>
            </div>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1.75rem' }}>
              Estimate your monthly investment outflows for {project.name}. Leading public & private banks offer pre-approved financing.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '2rem' }} className="emi-calculator-grid">
              {/* Sliders Form */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.375rem' }}>
                    <label htmlFor="emi-loan-amount" style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Property Valuation / Loan Base</label>
                    <span style={{ fontSize: '0.9375rem', fontWeight: 700, color: 'var(--color-gold-600)' }}>{formatIndianCurrency(loanAmount)}</span>
                  </div>
                  <input
                    id="emi-loan-amount"
                    type="range"
                    min="15000000"
                    max="100000000"
                    step="500000"
                    aria-valuetext={formatIndianCurrency(loanAmount)}
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(Number(e.target.value))}
                    style={{ width: '100%', accentColor: 'var(--color-gold-500)' }}
                  />
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.375rem' }}>
                    <label htmlFor="emi-down-payment" style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Down Payment ({downPaymentPercent}%)</label>
                    <span style={{ fontSize: '0.9375rem', fontWeight: 700, color: 'var(--text-primary)' }}>{formatIndianCurrency((loanAmount * downPaymentPercent) / 100)}</span>
                  </div>
                  <input
                    id="emi-down-payment"
                    type="range"
                    min="10"
                    max="50"
                    step="5"
                    aria-valuetext={`${downPaymentPercent} percent`}
                    value={downPaymentPercent}
                    onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                    style={{ width: '100%', accentColor: 'var(--color-gold-500)' }}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="emi-rate-tenure-grid">
                  <div>
                    <label htmlFor="emi-interest-rate" style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.375rem' }}>Interest Rate (% p.a.)</label>
                    <input
                      id="emi-interest-rate"
                      type="number"
                      step="0.1"
                      min="6.0"
                      max="14.0"
                      value={interestRate}
                      onChange={(e) => {
                        const val = parseFloat(e.target.value);
                        setInterestRate(Number.isFinite(val) ? val : 8.5);
                      }}
                      className="form-control"
                      style={{ padding: '0.5rem 0.75rem', fontSize: '0.9375rem' }}
                    />
                  </div>
                  <div>
                    <label htmlFor="emi-tenure-years" style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.375rem' }}>Loan Tenure (Years)</label>
                    <input
                      id="emi-tenure-years"
                      type="number"
                      min="5"
                      max="30"
                      value={tenureYears}
                      onChange={(e) => {
                        const val = parseInt(e.target.value, 10);
                        setTenureYears(Number.isFinite(val) ? val : 20);
                      }}
                      className="form-control"
                      style={{ padding: '0.5rem 0.75rem', fontSize: '0.9375rem' }}
                    />
                  </div>
                </div>
              </div>

              {/* Output Display Card */}
              <div style={{ padding: '1.5rem', backgroundColor: 'var(--bg-secondary)', borderRadius: '10px', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1rem' }}>
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Estimated Monthly EMI</span>
                  <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--color-gold-500)', fontFamily: 'var(--font-display)', margin: '4px 0' }}>
                    {formatIndianCurrency(emiCalculation.monthlyEmi)} / mo
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.8125rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>Principal Loan Amount:</span>
                    <strong>{formatIndianCurrency(emiCalculation.principal)}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>Total Interest Payable:</span>
                    <strong style={{ color: 'var(--color-gold-600)' }}>{formatIndianCurrency(emiCalculation.totalInterest)}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border-color)', paddingTop: '0.5rem' }}>
                    <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Total Repayment:</span>
                    <strong>{formatIndianCurrency(emiCalculation.totalPayment)}</strong>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setEnquiryForm((prev) => ({ ...prev, message: `Requesting Home Loan pre-qualification assistance for ${project.name} (Estimated Loan: ${formatIndianCurrency(emiCalculation.principal)})` }));
                    setEnquiryModalOpen(true);
                  }}
                  className="btn btn-outline-gold"
                  style={{ width: '100%', justifyContent: 'center', fontSize: '0.875rem', padding: '0.625rem' }}
                >
                  <Landmark size={15} aria-hidden="true" />
                  <span>Check Bank Loan Eligibility</span>
                </button>
              </div>
            </div>
          </section>

          {/* Section: Price Insights & Locality Comparison */}
          {project.priceInsights && (
            <section id="price-trends" className="card" style={{ padding: 'clamp(1.125rem, 3vw, 2rem)', scrollMarginTop: '130px' }}>
              <h2 style={{ fontSize: '1.375rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <TrendingUp size={20} color="var(--color-gold-500)" aria-hidden="true" />
                <span>Price Insights &amp; Micro-Market Trends</span>
              </h2>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                Benchmarking {project.name} against {project.priceInsights.localityName || project.locality || 'the local micro-market'}.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 210px), 1fr))', gap: '1rem', marginBottom: '1.25rem' }}>
                <div style={{ padding: '1rem', backgroundColor: 'var(--bg-secondary)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Avg. Project Rate</span>
                  <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-gold-700)', marginTop: '4px' }}>
                    {Number.isFinite(Number(project.priceInsights.avgRate))
                      ? `₹${Number(project.priceInsights.avgRate).toLocaleString('en-IN')} / sq.ft.`
                      : 'On Request'}
                  </div>
                  <span style={{ fontSize: '0.75rem', color: '#047857', fontWeight: 600 }}>
                    {project.priceInsights.oneYearGrowth} (1 Yr) • {project.priceInsights.threeYearGrowth} (3 Yr)
                  </span>
                </div>
                <div style={{ padding: '1rem', backgroundColor: 'var(--bg-secondary)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>{project.priceInsights.localityName || 'Locality Avg. Rate'}</span>
                  <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: '4px' }}>
                    {Number.isFinite(Number(project.priceInsights.localityRate))
                      ? `₹${Number(project.priceInsights.localityRate).toLocaleString('en-IN')} / sq.ft.`
                      : 'On Request'}
                  </div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                    {project.priceInsights.localityOneYear} (1 Yr) • {project.priceInsights.localityThreeYear} (3 Yr)
                  </span>
                </div>
                <div style={{ padding: '1rem', backgroundColor: 'var(--bg-secondary)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Entry Ticket Size</span>
                  <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: '4px' }}>
                    {project.priceInsights.startingPriceLabel}
                  </div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    Strong value vs locality benchmark
                  </span>
                </div>
              </div>
            </section>
          )}

          {/* Section: Society Feature Ratings */}
          {project.featureRatings && (
            <section id="reviews" className="card" style={{ padding: 'clamp(1.125rem, 3vw, 2rem)', scrollMarginTop: '130px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
                <div>
                  <h2 style={{ fontSize: '1.375rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Star size={20} color="var(--color-gold-500)" aria-hidden="true" />
                    <span>Society Ratings by Features</span>
                  </h2>
                  <p style={{ fontSize: '0.84375rem', color: 'var(--text-secondary)', margin: '4px 0 0 0' }}>
                    Based on {project.featureRatings.totalReviews} verified resident reviews
                  </p>
                </div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '0.5rem 0.875rem', backgroundColor: 'rgba(194,155,56,0.14)', border: '1px solid rgba(194,155,56,0.35)', borderRadius: '8px' }}>
                  <Star size={16} color="var(--color-gold-700)" fill="var(--color-gold-500)" aria-hidden="true" />
                  <span className="sr-only">Overall rating: </span>
                  <span style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--text-primary)' }}>{project.featureRatings.overall}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>/ 5</span>
                </div>
              </div>

              {Array.isArray(project.featureRatings.breakdown) && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 160px), 1fr))', gap: '0.875rem' }}>
                  {project.featureRatings.breakdown.map((item) => (
                    <div key={item.label} style={{ padding: '0.875rem', backgroundColor: 'var(--bg-secondary)', borderRadius: '8px', border: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '0.84375rem', fontWeight: 600, color: 'var(--text-primary)' }}>{item.label}</span>
                      <span style={{ fontSize: '0.84375rem', fontWeight: 700, color: 'var(--color-gold-700)' }}>{item.score}/5</span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Section: Location, Infrastructure & Nearby Places */}
          <section id="connectivity" className="card" style={{ padding: '2rem', scrollMarginTop: '130px' }}>
            <h2 style={{ fontSize: '1.375rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MapPin size={20} color="var(--color-gold-500)" aria-hidden="true" />
              <span>Location, Expressways & Micro-Market Connectivity</span>
            </h2>
            <div style={{ marginBottom: '1.5rem', fontSize: '0.9375rem', color: 'var(--text-secondary)' }}>
              <strong>Address: </strong>
              {project.connectivity?.address || locationLabel}
            </div>

            {/* Strategic Highways Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '1rem', marginBottom: '2rem' }}>
              {(Array.isArray(project.connectivity?.highways) && project.connectivity.highways.length > 0 ? project.connectivity.highways : [
                { name: isSignatureGlobal ? 'Golf Course Extension Road' : 'NH-48 Highway', detail: isSignatureGlobal ? '2 minutes signal-free direct connectivity' : 'Within 3 minutes easy highway commute' },
                { name: 'Southern Peripheral Road (SPR)', detail: 'Direct access to Cyber City II & transit corridors' },
                { name: 'IGI Airport Terminal 3', detail: 'Approx 30-35 minutes via rapid expressways' },
                { name: isSignatureGlobal ? 'Rapid Metro Station Sec 55-56' : 'Dwarka Expressway & Cloverleaf', detail: isSignatureGlobal ? '3.8 km (~8 minutes drive)' : 'Quick 12 km drive connecting Delhi NCR' }
              ]).map((hw, idx) => (
                <div key={idx} style={{ padding: '1rem', backgroundColor: 'var(--bg-secondary)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-gold-600)', fontWeight: 700, textTransform: 'uppercase' }}>Key Transit Route</div>
                  <div style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text-primary)', marginTop: '4px' }}>{hw.name}</div>
                  <div style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', marginTop: '2px' }}>{hw.detail}</div>
                </div>
              ))}
            </div>

            {/* Categorized Nearby Destinations */}
            <h3 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '1rem' }}>
              Essential Social Infrastructure Nearby
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '1.25rem' }}>
              {(Array.isArray(project.connectivity?.nearby) && project.connectivity.nearby.length > 0 ? project.connectivity.nearby : [
                {
                  category: 'Schools & Education',
                  items: isSignatureGlobal
                    ? ['The Shriram Millennium School (2.2 km)', 'DPS International (1.5 km)', 'St. Xavier’s High School (3 km)', 'Heritage Xperiential Learning School (4.5 km)']
                    : ['Ompee Global School (3.5 km)', 'St. Xavier’s School (4 km)', 'Delhi Public School (5 km)', 'MatriKiran High School (6 km)']
                },
                {
                  category: 'Hospitals & Healthcare',
                  items: isSignatureGlobal
                    ? ['Artemis Hospital (4.5 km)', 'Fortis Memorial Research Institute (7 km)', 'Medanta The Medicity (9 km)', 'W Pratiksha Hospital (4 km)']
                    : ['Miracle Apollo Cradle (4 km)', 'Silver Streak Hospital (5 km)', 'Aarvy Hospital (6 km)', 'Artemis Hospital (12 km)']
                },
                {
                  category: 'Shopping & High Street Malls',
                  items: isSignatureGlobal
                    ? ['WorldMark Gurgaon (3.5 km)', 'AIPL Joy Central (2 km)', 'M3M Urbana (3 km)', 'South Point Mall (7 km)']
                    : ['Sapphire 83 Mall (3 km)', 'Elan Miracle (5 km)', 'Vatika Town Square (4 km)', 'Iris Broadway (4.5 km)']
                },
                {
                  category: 'Business Districts & Hubs',
                  items: isSignatureGlobal
                    ? ['Golf Course Road Financial Corridor (10 mins)', 'Cyber City Gurugram (18 mins)', 'Vatika Business Park (5 km)', 'Spaze I-Tech Park (4.5 km)']
                    : ['DLF Corporate Greens (4 km)', 'American Express Campus (8 km)', 'Manesar Industrial Hub (5 km)']
                }
              ]).map((group, idx) => (
                <div key={idx} style={{ padding: '1.25rem', backgroundColor: 'var(--bg-secondary)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.75rem', color: 'var(--color-gold-500)', fontWeight: 700, fontSize: '0.9375rem' }}>
                    <School size={18} aria-hidden="true" />
                    <span>{group.category}</span>
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.25rem', fontSize: '0.84375rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    {group.items.map((item, itemIdx) => (
                      <li key={itemIdx}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Section: Highlights */}
          {project.highlights && project.highlights.length > 0 && (
            <section id="highlights" className="card" style={{ padding: '2rem', scrollMarginTop: '130px' }}>
              <h2 style={{ fontSize: '1.375rem', fontWeight: 700, marginBottom: '1.25rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Sparkles size={20} color="var(--color-gold-500)" aria-hidden="true" />
                <span>Key Project Highlights ({project.highlights.length})</span>
              </h2>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '0.875rem' }}>
                {project.highlights.map((hlItem, idx) => {
                  const isObj = hlItem && typeof hlItem === 'object';
                  const title = isObj ? hlItem.title : String(hlItem || '');
                  const description = isObj ? hlItem.description : '';
                  return (
                    <div
                      key={(isObj && hlItem.id) ? hlItem.id : `hl-${idx}`}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '12px',
                        padding: '1rem',
                        backgroundColor: 'var(--bg-secondary)',
                        borderRadius: '8px',
                        border: '1px solid var(--border-color)',
                      }}
                    >
                      <CheckCircle2 size={18} color="var(--color-gold-500)" aria-hidden="true" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <div>
                        <h3 style={{ fontSize: '0.9375rem', fontWeight: 600, margin: '0 0 2px 0', color: 'var(--text-primary)' }}>
                          {title}
                        </h3>
                        {description && (
                          <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.4 }}>
                            {description}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Section: Technical Specifications */}
          {project.specifications && project.specifications.length > 0 && (
            <section id="specifications" className="card" style={{ padding: '2rem', scrollMarginTop: '130px' }}>
              <h2 style={{ fontSize: '1.375rem', fontWeight: 700, marginBottom: '1.25rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Compass size={20} color="var(--color-gold-500)" aria-hidden="true" />
                <span>Technical Specifications & Materials</span>
              </h2>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '1rem' }}>
                {Object.entries(specsByCategory).map(([category, items]) => (
                  <div
                    key={category}
                    style={{
                      padding: '1.25rem',
                      backgroundColor: 'var(--bg-secondary)',
                      borderRadius: '8px',
                      border: '1px solid var(--border-color)',
                    }}
                  >
                    <h3 style={{ fontSize: '0.8125rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-gold-600)', marginBottom: '0.75rem' }}>
                      {category.replace(/_/g, ' ')}
                    </h3>
                    <ul style={{ margin: 0, paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                      {items.map((spec, idx) => (
                        <li key={spec.id ?? `sp-${idx}`}>
                          <strong style={{ color: 'var(--text-primary)' }}>{spec.title}: </strong>
                          {spec.details}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Section: Developer Information */}
          <section id="developer" className="card" style={{ padding: '2rem', scrollMarginTop: '130px' }}>
            <h2 style={{ fontSize: '1.375rem', fontWeight: 700, marginBottom: '1.25rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Building2 size={20} color="var(--color-gold-500)" aria-hidden="true" />
              <span>About the Developer — {project.developer?.name || project.builderName || 'Institutional Developer'}</span>
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: '1rem', marginBottom: '1.25rem' }}>
              <div style={{ padding: '1rem', backgroundColor: 'var(--bg-secondary)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Delivery Track Record</span>
                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-gold-500)', marginTop: '2px' }}>
                  {project.developer?.deliveredUnits || (isSignatureGlobal ? '30,000+ Homes' : '12,000+ Homes')}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Proven customer delivery trust</div>
              </div>

              <div style={{ padding: '1rem', backgroundColor: 'var(--bg-secondary)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Market Standing</span>
                <div style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)', marginTop: '4px' }}>
                  {isSignatureGlobal ? 'BSE & NSE Listed Leader' : 'Tier-1 Luxury Developer'}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Institutional standards</div>
              </div>
            </div>

            <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', lineHeight: 1.7, margin: 0 }}>
              {project.developer?.description ||
                `${project.builderName || 'The developer'} is synonymous with precision architecture, sustainable engineering, and timely project delivery across Delhi NCR.`
              }
            </p>

            {/* View All Projects by Developer Link */}
            {(() => {
              const lowerBuilder = (project.builderName || '').toLowerCase();
              const devSlug = isSignatureGlobal
                ? 'signature-global-india-limited'
                : isConscientParq
                  ? 'conscient-infrastructures'
                  : lowerBuilder.includes('m3m')
                    ? 'm3m-india'
                    : lowerBuilder.includes('elan')
                      ? 'elan-group'
                      : lowerBuilder.includes('dlf')
                        ? 'dlf-limited'
                        : lowerBuilder.includes('godrej')
                          ? 'godrej-properties'
                          : lowerBuilder.includes('smart world')
                            ? 'smart-world-developers'
                            : null;
              const builderDisplayName = project.developer?.name || project.builderName || 'this Developer';

              return (
                <div style={{ marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <span style={{ fontSize: '0.84375rem', color: 'var(--text-secondary)' }}>
                    Looking to explore all developments, upcoming launches, and ready floors by <strong>{builderDisplayName}</strong>?
                  </span>
                  <Link
                    to={devSlug ? `/developers/${devSlug}` : `/projects?query=${encodeURIComponent(builderDisplayName)}`}
                    className="btn btn-outline-gold"
                    style={{ fontSize: '0.8125rem', padding: '0.45rem 1rem', gap: '6px' }}
                  >
                    <span>View {builderDisplayName} Portfolio</span>
                    <ChevronRight size={14} />
                  </Link>
                </div>
              );
            })()}
          </section>

          {/* Section: Frequently Asked Questions */}
          <section id="faqs" className="card" style={{ padding: '2rem', scrollMarginTop: '130px' }}>
            <h2 style={{ fontSize: '1.375rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <HelpCircle size={20} color="var(--color-gold-500)" aria-hidden="true" />
              <span>Frequently Asked Questions regarding {project.name}</span>
            </h2>
            <p style={{ fontSize: '0.84375rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
              Verified answers sourced directly from Haryana RERA approvals and Keystone property due diligence.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {dynamicFaqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={idx}
                    style={{
                      border: '1px solid var(--border-color)',
                      borderRadius: '8px',
                      overflow: 'hidden',
                      backgroundColor: 'var(--bg-secondary)',
                    }}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${idx}`}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      style={{
                        width: '100%',
                        padding: '1rem 1.25rem',
                        textAlign: 'left',
                        background: 'transparent',
                        border: 'none',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        cursor: 'pointer',
                        fontSize: '0.9375rem',
                        fontWeight: 600,
                        color: 'var(--text-primary)',
                      }}
                    >
                      <span>{faq.q}</span>
                      <ChevronRight
                        size={16}
                        color="var(--color-gold-500)"
                        aria-hidden="true"
                        style={{
                          transform: isOpen ? 'rotate(90deg)' : 'none',
                          transition: 'transform 200ms ease',
                          flexShrink: 0,
                          marginLeft: '1rem',
                        }}
                      />
                    </button>
                    {isOpen && (
                      <div
                        id={`faq-answer-${idx}`}
                        style={{
                          padding: '0 1.25rem 1.25rem 1.25rem',
                          fontSize: '0.875rem',
                          color: 'var(--text-secondary)',
                          lineHeight: 1.6,
                          borderTop: '1px solid var(--border-color)',
                          paddingTop: '0.75rem',
                        }}
                      >
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

        </div>

        {/* Right Sticky Sidebar (Desktop) */}
        <aside aria-label="Project inquiry and highlights" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', position: 'sticky', top: 'calc(var(--header-height) + 4.5rem)' }}>
          <h2 className="sr-only">Project Inquiry and Highlights</h2>
          <div className="card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
              Private Site Visit &amp; Brochure
            </h3>
            <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
              Connect directly with a dedicated property advisor for {project.name}.
            </p>

            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setEnquiryModalOpen(true)}
              style={{ width: '100%', justifyContent: 'center', marginBottom: '1rem', padding: '0.75rem' }}
            >
              Request Site Visit / Brochure
            </button>

            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.8125rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <PhoneCall size={15} color="var(--color-gold-500)" aria-hidden="true" style={{ flexShrink: 0 }} />
                <a href="tel:+911145636766" style={{ color: 'var(--text-primary)', fontWeight: 600, textDecoration: 'none' }} title="Corporate Desk">
                  +91 11 4563 6766
                </a>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>(Desk)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Phone size={15} color="var(--color-gold-500)" aria-hidden="true" style={{ flexShrink: 0 }} />
                <a href="tel:+919911956274" style={{ color: 'var(--text-primary)', fontWeight: 600, textDecoration: 'none' }} title="Advisory Hotline">
                  +91 9911956274
                </a>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>(Helpline)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Mail size={15} color="var(--color-gold-500)" aria-hidden="true" style={{ flexShrink: 0 }} />
                <a href="mailto:keystonexhelpdesk@gmail.com" style={{ color: 'var(--text-secondary)', textDecoration: 'none', wordBreak: 'break-all' }}>
                  keystonexhelpdesk@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* RERA Certification Note */}
          <div style={{ padding: '1.25rem', backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border-color)', borderRadius: '8px', fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--color-gold-700)', fontWeight: 700, marginBottom: '6px' }}>
              <ShieldCheck size={16} aria-hidden="true" />
              <span>RERA Registered Project</span>
            </div>
            <p style={{ margin: 0, fontSize: '0.78125rem', lineHeight: 1.5 }}>
              Registered with Haryana Real Estate Regulatory Authority. Verify credentials on <strong>haryanarera.gov.in</strong>.
            </p>
          </div>

          {/* Why Consider This Project Card */}
          {(() => {
            const reasons = Array.isArray(project.whyConsider) && project.whyConsider.length > 0
              ? project.whyConsider
              : (project.highlights || []).slice(0, 4).map((h) => (typeof h === 'string' ? h : h?.title)).filter(Boolean);
            if (reasons.length === 0) return null;
            return (
              <div className="card" style={{ padding: '1.25rem' }}>
                <h3 style={{ fontSize: '0.9375rem', fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 0.75rem 0', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Sparkles size={16} color="var(--color-gold-700)" aria-hidden="true" />
                  <span>Why Consider {project.name}?</span>
                </h3>
                <ul role="list" style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                  {reasons.map((reason, idx) => (
                    <li key={`${idx}-${reason}`} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      <CheckCircle2 size={14} color="#047857" style={{ marginTop: '3px', flexShrink: 0 }} aria-hidden="true" />
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })()}
        </aside>

      </div>

      {/* 5. Mobile Sticky Floating Action Bar (99acres style) */}
      <div className="mobile-sticky-bar" style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        backgroundColor: '#0B0F19',
        borderTop: '1px solid rgba(194, 155, 56, 0.4)',
        padding: '0.625rem 1rem',
        display: 'none',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '0.5rem',
        boxShadow: '0 -4px 16px rgba(0,0,0,0.5)'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          <span style={{ fontSize: '0.6875rem', color: '#94A3B8', textTransform: 'uppercase' }}>Price from</span>
          <span style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--color-gold-400)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {formatPrice(project.minPrice, project.maxPrice, project.priceType)}
          </span>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
          <a
            href="tel:+911145636766"
            className="btn btn-sm btn-ghost"
            style={{ color: '#FFFFFF', padding: '0.5rem 0.625rem', border: '1px solid #334155' }}
            title="Call Corporate Desk"
            aria-label="Call corporate desk at +91 11 4563 6766"
          >
            <PhoneCall size={16} color="var(--color-gold-400)" aria-hidden="true" />
          </a>
          <a
            href={`https://api.whatsapp.com/send/?phone=919911956274&text=${encodeURIComponent(`Hello Keystone Realty Advisor, I am inquiring about ${project.name}. Please share details.`)}`}
            target="_blank"
            rel="nofollow noopener noreferrer"
            className="btn btn-sm"
            style={{ backgroundColor: '#0F7A6D', color: '#FFFFFF', padding: '0.5rem 0.75rem', fontWeight: 600 }}
          >
            <MessageCircle size={16} aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={handleBrochureDownload}
            className="btn btn-sm btn-primary"
            style={{ padding: '0.5rem 0.875rem', fontWeight: 600 }}
          >
            Brochure
          </button>
        </div>
      </div>

      {/* 6. Lightbox Modal (supports both single image & full multi-photo gallery) */}
      {lightboxImage && (() => {
        const items = Array.isArray(lightboxImage.items) ? lightboxImage.items : null;
        const activeItem = items ? (items[lightboxIndex] || items[0]) : lightboxImage;
        const activeSrc = typeof activeItem === 'string' ? activeItem : activeItem.src;
        const activeAlt = typeof activeItem === 'string' ? 'Full size image preview' : (activeItem.alt || 'Full size image preview');
        const total = items ? items.length : 1;

        return (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={typeof lightboxImage === 'string' ? 'Full screen image preview' : (lightboxImage.label || 'Full screen image preview')}
          onClick={() => setLightboxImage(null)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.94)',
            zIndex: 10005,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.25rem',
            gap: '0.875rem',
            cursor: 'pointer',
          }}
        >
          {/* Top bar: counter & close */}
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '1100px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              color: '#FFFFFF',
            }}
          >
            <span style={{ fontSize: '0.9rem', fontWeight: 600, color: '#E2E8F0' }}>
              {items ? `${lightboxIndex + 1} / ${total} — ${activeAlt}` : activeAlt}
            </span>
            <button
              ref={lightboxCloseRef}
              type="button"
              aria-label="Close image preview"
              onClick={() => setLightboxImage(null)}
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '9999px',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(15, 23, 42, 0.85)',
                border: '1px solid rgba(255, 255, 255, 0.35)',
                color: '#FFFFFF',
                cursor: 'pointer',
                zIndex: 10006,
              }}
            >
              <X size={22} aria-hidden="true" />
            </button>
          </div>

          {/* Main image + Prev/Next */}
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '1100px',
              flex: 1,
              minHeight: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'default',
            }}
          >
            {items && total > 1 && (
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() => setLightboxIndex((prev) => (prev - 1 + total) % total)}
                style={{
                  position: 'absolute',
                  left: '8px',
                  width: '44px',
                  height: '44px',
                  borderRadius: '9999px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'rgba(15, 23, 42, 0.82)',
                  border: '1px solid rgba(255, 255, 255, 0.35)',
                  color: '#FFFFFF',
                  cursor: 'pointer',
                  zIndex: 10006,
                }}
              >
                <ChevronLeft size={24} aria-hidden="true" />
              </button>
            )}

            <img
              src={activeSrc}
              alt={activeAlt}
              style={{ maxWidth: '100%', maxHeight: items ? '70vh' : '85vh', objectFit: 'contain', borderRadius: '6px' }}
            />

            {items && total > 1 && (
              <button
                type="button"
                aria-label="Next photo"
                onClick={() => setLightboxIndex((prev) => (prev + 1) % total)}
                style={{
                  position: 'absolute',
                  right: '8px',
                  width: '44px',
                  height: '44px',
                  borderRadius: '9999px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'rgba(15, 23, 42, 0.82)',
                  border: '1px solid rgba(255, 255, 255, 0.35)',
                  color: '#FFFFFF',
                  cursor: 'pointer',
                  zIndex: 10006,
                }}
              >
                <ChevronRight size={24} aria-hidden="true" />
              </button>
            )}
          </div>

          {/* All Photos Thumbnail Strip */}
          {items && total > 1 && (
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '100%',
                maxWidth: '1100px',
                display: 'flex',
                gap: '0.5rem',
                overflowX: 'auto',
                padding: '0.35rem 0.25rem',
                justifyContent: total <= 8 ? 'center' : 'flex-start',
                cursor: 'default',
              }}
            >
              {items.map((thumb, idx) => (
                <button
                  key={`${thumb.src}-${idx}`}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`View photo ${idx + 1}: ${thumb.alt}`}
                  style={{
                    padding: 0,
                    flexShrink: 0,
                    width: '74px',
                    height: '54px',
                    borderRadius: '6px',
                    overflow: 'hidden',
                    border: idx === lightboxIndex ? '2px solid var(--color-gold-400)' : '2px solid rgba(255,255,255,0.2)',
                    opacity: idx === lightboxIndex ? 1 : 0.62,
                    cursor: 'pointer',
                    background: '#0F172A',
                  }}
                >
                  <img
                    src={thumb.src}
                    alt=""
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </button>
              ))}
            </div>
          )}
        </div>
        );
      })()}

      {/* 7. Consultation / Brochure Enquiry Modal */}
      {enquiryModalOpen && (
        <Modal
          isOpen={enquiryModalOpen}
          onClose={() => setEnquiryModalOpen(false)}
          title={`Enquire for ${project.name}`}
        >
          <form onSubmit={handleEnquirySubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', margin: 0 }}>
              Speak directly with our senior project advisor to receive the official floor plan brochure, cost sheet breakup, and schedule an accompanied site walkthrough.
            </p>

            <div>
              <label htmlFor="project-enquiry-name" className="form-label">Full Name *</label>
              <input
                id="project-enquiry-name"
                name="name"
                type="text"
                required
                className="form-control"
                placeholder="e.g. Rahul Sharma"
                value={enquiryForm.name}
                onChange={(e) => setEnquiryForm({ ...enquiryForm, name: e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="project-enquiry-email" className="form-label">Email Address *</label>
              <input
                id="project-enquiry-email"
                name="email"
                type="email"
                required
                className="form-control"
                placeholder="rahul@example.com"
                value={enquiryForm.email}
                onChange={(e) => setEnquiryForm({ ...enquiryForm, email: e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="project-enquiry-phone" className="form-label">Phone Number *</label>
              <input
                id="project-enquiry-phone"
                name="phone"
                type="tel"
                required
                className="form-control"
                placeholder="+91 98765 43210"
                value={enquiryForm.phone}
                onChange={(e) => setEnquiryForm({ ...enquiryForm, phone: e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="project-enquiry-message" className="form-label">Consultation Requirement / Comments</label>
              <textarea
                id="project-enquiry-message"
                name="message"
                rows={3}
                className="form-control"
                placeholder="Preferred configuration, budget, or question..."
                value={enquiryForm.message}
                onChange={(e) => setEnquiryForm({ ...enquiryForm, message: e.target.value })}
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-block btn-lg"
              disabled={submittingEnquiry}
              style={{ justifyContent: 'center', marginTop: '0.5rem' }}
            >
              {submittingEnquiry ? 'Sending Consultation Request...' : 'Submit Consultation Request'}
            </button>
          </form>
        </Modal>
      )}

      <style>{`
        @media (max-width: 1024px) {
          .project-detail-grid-wrapper {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 768px) {
          .project-hero-mosaic {
            grid-template-columns: 1fr !important;
          }
          .emi-calculator-grid {
            grid-template-columns: 1fr !important;
          }
          .mobile-sticky-bar {
            display: flex !important;
          }
          .quick-nav-actions {
            display: none !important;
          }
        }
        @media (max-width: 480px) {
          .emi-rate-tenure-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
