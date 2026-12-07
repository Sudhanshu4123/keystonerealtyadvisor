import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Building2, TrendingUp, ChevronRight, ChevronLeft, Check
} from 'lucide-react';
import developerService from '../../services/developerService';
import { enquiryService } from '../../services/enquiryService';
import { useToast } from '../../hooks/useToast';
import { useAuth } from '../../hooks/useAuth';
import Badge from '../../components/common/Badge';
import LoadingSkeleton from '../../components/common/LoadingSkeleton';
import Modal from '../../components/common/Modal';
import SEO from '../../components/common/SEO';

const SIMILAR_BUILDERS = [
  // Row 1 - Verified Keystone Partner Developers (with Listed Projects)
  { name: 'Conscient Infrastructures', slug: 'conscient-infrastructures' },
  { name: 'Signature Global India Limited', slug: 'signature-global-india-limited' },
  { name: 'DLF Homes', slug: 'dlf-limited' },
  { name: 'Godrej Properties', slug: 'godrej-properties' },
  { name: 'Smart World Developers', slug: 'smart-world-developers' },

  // Row 2 - Verified Keystone Partner Developers (with Listed Projects)
  { name: 'M3M India', slug: 'm3m-india' },
  { name: 'Elan Group', slug: 'elan-group' },
  { name: 'Emaar Properties', slug: 'emaar-india' },
  { name: 'Sobha builders', slug: 'sobha-limited' },
  { name: 'Tata Housing', slug: 'tata-housing' },

  // Row 3 - Major National Real Estate Developers
  { name: 'Lodha builders', query: 'Lodha' },
  { name: 'Prestige Group', query: 'Prestige' },
  { name: 'Brigade Group', query: 'Brigade' },
  { name: 'House of Hiranandani', query: 'Hiranandani' },
  { name: 'Kolte Patil', query: 'Kolte Patil' },

  // Row 4 - Major National Real Estate Developers
  { name: 'Sattva Group', query: 'Sattva' },
  { name: 'Kalpataru builders', query: 'Kalpataru' },
  { name: 'Omaxe Ltd', query: 'Omaxe' },
  { name: 'Eldeco Group', query: 'Eldeco' },
  { name: 'Ansal API', query: 'Ansal' },

  // Row 5 - Regional & Institutional Developers
  { name: 'Asset Homes', query: 'Asset Homes' },
  { name: 'DAMAC Properties', query: 'DAMAC' },
  { name: 'G Square Group', query: 'G Square' },
  { name: 'Skyline Builders', query: 'Skyline' },
  { name: 'DS-MAX Properties', query: 'DS-MAX' },

  // Row 6 - North & Central India Developers
  { name: 'CGHS Group Delhi', query: 'CGHS' },
  { name: 'Delhi Development Authority', query: 'DDA' },
  { name: 'India Builders', query: 'India Builders' },
  { name: 'Merlin Group', query: 'Merlin' },
  { name: 'Unitech Group', query: 'Unitech' },

  // Row 7 - South & West India Developers
  { name: 'Casagrand builders', query: 'Casagrand' },
  { name: 'Jain Housing and Construction', query: 'Jain Housing' },
  { name: 'Confident Group', query: 'Confident' },
  { name: 'MP Developers', query: 'MP Developers' },
  { name: 'ATS Infrastructure', query: 'ATS' },
];

export default function DeveloperProfilePage() {
  const { slug } = useParams();
  const { user } = useAuth();
  const { success, error } = useToast();

  const [developer, setDeveloper] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeNavTab, setActiveNavTab] = useState('overview');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [showFullAbout, setShowFullAbout] = useState(false);

  // Carousel ref and scroll indicators
  const carouselRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Enquiry Modal State
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [selectedProjectName, setSelectedProjectName] = useState('');
  const [submittingEnquiry, setSubmittingEnquiry] = useState(false);
  const [enquiryForm, setEnquiryForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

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

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setStatusFilter('ALL');
    setShowFullAbout(false);

    developerService
      .getDeveloperBySlug(slug)
      .then((data) => {
        if (isMounted) {
          setDeveloper(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (isMounted) {
          error(err.message || 'Developer portfolio not found.');
          setDeveloper(null);
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [slug]);

  const updateScrollButtons = () => {
    if (carouselRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const handleCarouselScroll = (direction) => {
    if (carouselRef.current) {
      const scrollDistance = 360;
      carouselRef.current.scrollBy({
        left: direction === 'left' ? -scrollDistance : scrollDistance,
        behavior: 'smooth',
      });
    }
  };

  const scrollToSection = (sectionId, tabKey) => {
    setActiveNavTab(tabKey);
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const handleOpenEnquiry = (projectName = '') => {
    setSelectedProjectName(projectName);
    const developerName = developer?.name || 'Developer';
    setEnquiryForm((prev) => ({
      ...prev,
      message: projectName
        ? `Inquiring about ${projectName} by ${developerName}. Please share official brochure, price sheet, and site inspection details.`
        : `Interested in property developments by ${developerName}. Please connect me with a senior advisor.`,
    }));
    setEnquiryModalOpen(true);
  };

  const handleEnquirySubmit = async (e) => {
    e.preventDefault();
    if (!enquiryForm.name || !enquiryForm.phone) {
      error('Please provide your name and contact phone number.');
      return;
    }
    setSubmittingEnquiry(true);
    try {
      await enquiryService.submitEnquiry({
        name: enquiryForm.name,
        email: enquiryForm.email || undefined,
        phone: enquiryForm.phone,
        message: enquiryForm.message,
        source: `Developer Portfolio: ${developer?.name || slug}`,
      });
      success('Thank you! Our property advisor will contact you shortly.');
      setEnquiryModalOpen(false);
    } catch (err) {
      error(err.message || 'Failed to send inquiry. Please call our desk.');
    } finally {
      setSubmittingEnquiry(false);
    }
  };

  const projects = developer?.projects || [];

  const filteredProjects = useMemo(() => {
    if (statusFilter === 'ALL') return projects;
    if (statusFilter === 'ONGOING') {
      return projects.filter((p) => p.status === 'UNDER_CONSTRUCTION' || p.status === 'ONGOING');
    }
    if (statusFilter === 'UPCOMING') {
      return projects.filter((p) => p.status === 'UPCOMING' || p.status === 'NEW_LAUNCH');
    }
    if (statusFilter === 'DELIVERED') {
      return projects.filter((p) => p.status === 'READY_TO_MOVE' || p.status === 'DELIVERED');
    }
    return projects;
  }, [projects, statusFilter]);

  if (loading) {
    return (
      <div style={{ backgroundColor: '#F8FAFC', minHeight: '100vh', padding: '2.5rem 0' }}>
        <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
          <LoadingSkeleton height="240px" borderRadius="8px" />
          <div style={{ marginTop: '2rem', display: 'flex', gap: '1.25rem', overflow: 'hidden' }}>
            <LoadingSkeleton height="340px" width="320px" borderRadius="8px" />
            <LoadingSkeleton height="340px" width="320px" borderRadius="8px" />
            <LoadingSkeleton height="340px" width="320px" borderRadius="8px" />
          </div>
        </div>
      </div>
    );
  }

  if (!developer) {
    return (
      <div style={{ backgroundColor: '#F8FAFC', minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <SEO title="Developer Not Found | Keystone Realty" description="The requested builder profile is unavailable." noIndex={true} />
        <div className="card" style={{ padding: '3rem', textAlign: 'center', maxWidth: '500px', background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '8px' }}>
          <Building2 size={44} color="#D4AF37" style={{ margin: '0 auto 1.25rem auto' }} />
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.75rem', color: '#0F172A' }}>
            Developer Portfolio Not Found
          </h1>
          <p style={{ color: '#64748B', marginBottom: '1.5rem', fontSize: '0.9375rem', lineHeight: 1.5 }}>
            The requested builder portfolio could not be located. Explore our verified developer network.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/developers" className="btn btn-primary">
              All Top Developers
            </Link>
            <Link to="/projects" className="btn btn-outline">
              Explore All Projects
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const pageTitle = `${developer.name} Projects & Developments | Keystone Realty`;
  const pageDescription = `Explore all residential and commercial projects by ${developer.name}. Review verified prices, floor plans, RERA approvals, delivery track record, and book site visits.`;
  const canonicalUrl = `/developers/${developer.slug}`;

  // SEO Schema
  const seoSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'RealEstateAgent',
      name: developer.name,
      description: developer.tagline || pageDescription,
      url: `https://keystonerealtyadvisor.com${canonicalUrl}`,
      image: `https://keystonerealtyadvisor.com${developer.logo}`,
      address: {
        '@type': 'PostalAddress',
        addressLocality: developer.headquarters || 'Gurugram',
        addressRegion: 'Haryana',
        addressCountry: 'India'
      }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: `Real Estate Projects by ${developer.name}`,
      itemListElement: projects.map((p, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: `https://keystonerealtyadvisor.com/projects/${p.slug}`,
        name: p.name
      }))
    }
  ];

  const fullAboutText = Array.isArray(developer.about) ? developer.about.join(' ') : (developer.about || '');

  return (
    <div className="dev-99-page-wrapper">
      <SEO
        title={pageTitle}
        description={pageDescription}
        canonicalUrl={canonicalUrl}
        ogImage={developer.logo || '/keystone-logo.png'}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Developers', path: '/developers' },
          { name: developer.name, path: canonicalUrl },
        ]}
        schema={seoSchema}
      />

      {/* Top Breadcrumb */}
      <nav aria-label="Breadcrumb" className="dev-99-breadcrumb-bar">
        <div className="container dev-99-container">
          <Link to="/" className="dev-99-breadcrumb-link">Home</Link>
          <span className="dev-99-breadcrumb-sep">&gt;</span>
          <Link to="/developers" className="dev-99-breadcrumb-link">Builders &amp; Developers</Link>
          <span className="dev-99-breadcrumb-sep">&gt;</span>
          <span className="dev-99-breadcrumb-current">{developer.shortName || developer.name}</span>
        </div>
      </nav>

      {/* Top 99acres-Style Sub-Navigation Tabs */}
      <div className="dev-99-nav-tabs-bar">
        <div className="container dev-99-container">
          <div className="dev-99-nav-tabs-list" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={activeNavTab === 'overview'}
              className={`dev-99-nav-tab ${activeNavTab === 'overview' ? 'active' : ''}`}
              onClick={() => scrollToSection('dev-section-overview', 'overview')}
            >
              Overview
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeNavTab === 'projects'}
              className={`dev-99-nav-tab ${activeNavTab === 'projects' ? 'active' : ''}`}
              onClick={() => scrollToSection('dev-section-projects', 'projects')}
            >
              Projects By Builder
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeNavTab === 'similar'}
              className={`dev-99-nav-tab ${activeNavTab === 'similar' ? 'active' : ''}`}
              onClick={() => scrollToSection('dev-section-similar', 'similar')}
            >
              Similar Builders across India
            </button>
          </div>
        </div>
      </div>

      <main className="container dev-99-container dev-99-main-content">
        {/* Section 1: Overview Card (99acres Screenshot 1 match) */}
        <section id="dev-section-overview" className="dev-99-overview-card">
          <div className="dev-99-overview-logo-box">
            {developer.logo ? (
              <img
                src={developer.logo}
                alt={`${developer.name} Logo`}
                className="dev-99-overview-logo-img"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = '/keystone-logo.png';
                }}
              />
            ) : (
              <Building2 size={36} color="#0056B3" />
            )}
          </div>

          <div className="dev-99-overview-info">
            <div className="dev-99-overview-header-row">
              <h1 className="dev-99-overview-title">{developer.name}</h1>
              {developer.stockTicker && (
                <span className="dev-99-ticker-badge">
                  <TrendingUp size={13} aria-hidden="true" />
                  <span>{developer.stockTicker}</span>
                </span>
              )}
            </div>

            <p className="dev-99-overview-description">
              {showFullAbout ? fullAboutText : `${fullAboutText.slice(0, 360)}...`}
              {fullAboutText.length > 360 && (
                <button
                  type="button"
                  onClick={() => setShowFullAbout(!showFullAbout)}
                  className="dev-99-readmore-btn"
                >
                  {showFullAbout ? ' less' : ' more'}
                </button>
              )}
            </p>

            {/* Quick Metrics Strip */}
            {developer.stats && (
              <div className="dev-99-stats-row">
                <div className="dev-99-stat-item">
                  <span className="dev-99-stat-val">{developer.stats.deliveredHomes || '30,000+'}</span>
                  <span className="dev-99-stat-lbl">Homes Delivered</span>
                </div>
                <div className="dev-99-stat-divider" />
                <div className="dev-99-stat-item">
                  <span className="dev-99-stat-val">{developer.stats.deliveredArea || '19+ Mn sq.ft'}</span>
                  <span className="dev-99-stat-lbl">Area Developed</span>
                </div>
                <div className="dev-99-stat-divider" />
                <div className="dev-99-stat-item">
                  <span className="dev-99-stat-val">{developer.stats.totalProjects || '40+'}</span>
                  <span className="dev-99-stat-lbl">Total Projects</span>
                </div>
                <div className="dev-99-stat-divider" />
                <div className="dev-99-stat-item">
                  <span className="dev-99-stat-val">100%</span>
                  <span className="dev-99-stat-lbl">RERA Approved</span>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Section 2: Explore Projects Carousel (99acres Screenshot 2 match) */}
        <section id="dev-section-projects" className="dev-99-projects-section">
          <div className="dev-99-projects-header">
            <h2 className="dev-99-section-heading">
              Explore {developer.name} projects
            </h2>

            {/* Status Filter Pills: Ongoing | Upcoming | Delivered | All */}
            <div className="dev-99-filter-pills" role="group" aria-label="Filter projects by completion status">
              <button
                type="button"
                className={`dev-99-pill ${statusFilter === 'ONGOING' ? 'active' : ''}`}
                onClick={() => setStatusFilter('ONGOING')}
              >
                Ongoing
              </button>
              <button
                type="button"
                className={`dev-99-pill ${statusFilter === 'UPCOMING' ? 'active' : ''}`}
                onClick={() => setStatusFilter('UPCOMING')}
              >
                Upcoming
              </button>
              <button
                type="button"
                className={`dev-99-pill ${statusFilter === 'DELIVERED' ? 'active' : ''}`}
                onClick={() => setStatusFilter('DELIVERED')}
              >
                Delivered
              </button>
              <button
                type="button"
                className={`dev-99-pill ${statusFilter === 'ALL' ? 'active' : ''}`}
                onClick={() => setStatusFilter('ALL')}
              >
                All ({projects.length})
              </button>
            </div>
          </div>

          {/* Horizontal Slider / Carousel with Left & Right Arrow Buttons */}
          <div className="dev-99-carousel-wrapper">
            {canScrollLeft && (
              <button
                type="button"
                className="dev-99-carousel-btn dev-99-carousel-prev"
                onClick={() => handleCarouselScroll('left')}
                aria-label="Scroll projects left"
              >
                <ChevronLeft size={20} />
              </button>
            )}

            <div
              ref={carouselRef}
              onScroll={updateScrollButtons}
              className="dev-99-carousel-track"
            >
              {filteredProjects.length === 0 ? (
                <div className="dev-99-empty-card">
                  <Building2 size={36} color="#0056B3" />
                  <p>No projects currently listed under this filter.</p>
                  <button type="button" onClick={() => setStatusFilter('ALL')} className="dev-99-pill active">
                    View All {projects.length} Projects
                  </button>
                </div>
              ) : (
                filteredProjects.map((project) => {
                  const projectUrl = `/projects/${project.slug}`;
                  const isReady = project.status === 'READY_TO_MOVE' || project.status === 'DELIVERED';
                  const possessionText = project.possessionDate || (isReady ? 'Ready to Move' : 'Under Construction');

                  return (
                    <article key={project.id || project.slug} className="dev-99-project-card">
                      <Link to={projectUrl} className="dev-99-card-media-link" tabIndex="-1" aria-hidden="true">
                        <div className="dev-99-card-media-wrapper">
                          <img
                            src={project.coverImageUrl}
                            alt={`${project.name} by ${developer.name}`}
                            className="dev-99-card-img"
                            loading="lazy"
                          />

                          {/* Top-Left RERA Badge (matching 99acres screenshot) */}
                          <div className="dev-99-rera-badge">
                            <Check size={11} strokeWidth={3} className="dev-99-rera-check" />
                            <span>RERA</span>
                          </div>

                          {/* Bottom Possession Banner */}
                          <div className="dev-99-possession-banner">
                            {possessionText}
                          </div>
                        </div>
                      </Link>

                      <div className="dev-99-card-content">
                        <h3 className="dev-99-card-title">
                          <Link to={projectUrl} className="dev-99-card-title-link">
                            {project.name}
                          </Link>
                        </h3>

                        <p className="dev-99-card-sub">
                          {project.propertyTypeLabel || 'Apartments'} in {project.locality || 'Gurgaon'}
                        </p>

                        <div className="dev-99-card-price">
                          {project.priceType || 'Price on Request'}
                        </div>

                        <div className="dev-99-card-actions">
                          <button
                            type="button"
                            onClick={() => handleOpenEnquiry(project.name)}
                            className="dev-99-card-inquire-btn"
                          >
                            Inquire Now
                          </button>
                          <Link to={projectUrl} className="dev-99-card-details-btn">
                            View Details
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })
              )}
            </div>

            {canScrollRight && filteredProjects.length > 3 && (
              <button
                type="button"
                className="dev-99-carousel-btn dev-99-carousel-next"
                onClick={() => handleCarouselScroll('right')}
                aria-label="Scroll projects right"
              >
                <ChevronRight size={20} />
              </button>
            )}
          </div>
        </section>

        {/* Section 3: Similar Builders across India (99acres Screenshot 2 match) */}
        <section id="dev-section-similar" className="dev-99-similar-section">
          <h2 className="dev-99-section-heading">
            Similar Builders across India
          </h2>

          <div className="dev-99-similar-grid">
            {SIMILAR_BUILDERS.map((builder) => {
              const builderLink = builder.slug
                ? `/developers/${builder.slug}`
                : `/projects?query=${encodeURIComponent(builder.query || builder.name)}`;

              return (
                <div key={builder.name} className="dev-99-similar-col">
                  <Link to={builderLink} className="dev-99-similar-link">
                    {builder.name}
                  </Link>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Enquiry Modal */}
      <Modal
        isOpen={enquiryModalOpen}
        onClose={() => setEnquiryModalOpen(false)}
        title={`Consult on ${developer.name}`}
      >
        <form onSubmit={handleEnquirySubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {selectedProjectName && (
            <div style={{ padding: '0.5rem 0.75rem', backgroundColor: '#F1F5F9', borderRadius: '6px', fontSize: '0.8125rem', color: '#0F172A', fontWeight: 600 }}>
              Project: {selectedProjectName}
            </div>
          )}

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label" htmlFor="dev-enquiry-name">Your Full Name *</label>
            <input
              id="dev-enquiry-name"
              type="text"
              required
              className="form-control"
              placeholder="e.g. Rahul Sharma"
              value={enquiryForm.name}
              onChange={(e) => setEnquiryForm({ ...enquiryForm, name: e.target.value })}
            />
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label" htmlFor="dev-enquiry-phone">Phone / WhatsApp Number *</label>
            <input
              id="dev-enquiry-phone"
              type="tel"
              required
              className="form-control"
              placeholder="e.g. +91 98765 43210"
              value={enquiryForm.phone}
              onChange={(e) => setEnquiryForm({ ...enquiryForm, phone: e.target.value })}
            />
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label" htmlFor="dev-enquiry-email">Email Address (Optional)</label>
            <input
              id="dev-enquiry-email"
              type="email"
              className="form-control"
              placeholder="e.g. rahul@example.com"
              value={enquiryForm.email}
              onChange={(e) => setEnquiryForm({ ...enquiryForm, email: e.target.value })}
            />
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label" htmlFor="dev-enquiry-msg">Inquiry Details</label>
            <textarea
              id="dev-enquiry-msg"
              rows={3}
              className="form-control"
              value={enquiryForm.message}
              onChange={(e) => setEnquiryForm({ ...enquiryForm, message: e.target.value })}
            />
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => setEnquiryModalOpen(false)}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={submittingEnquiry}
            >
              {submittingEnquiry ? 'Sending...' : 'Request Consultation'}
            </button>
          </div>
        </form>
      </Modal>

      <style>{`
        .dev-99-page-wrapper {
          background-color: #F8FAFC;
          min-height: 100vh;
          color: #0F172A;
          padding-bottom: 5rem;
        }

        .dev-99-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1.25rem;
        }

        /* Breadcrumb Bar */
        .dev-99-breadcrumb-bar {
          background: #FFFFFF;
          border-bottom: 1px solid #E2E8F0;
          padding: 0.75rem 0;
          font-size: 0.8125rem;
        }
        .dev-99-breadcrumb-link {
          color: #64748B;
          text-decoration: none;
        }
        .dev-99-breadcrumb-link:hover {
          color: #0056B3;
          text-decoration: underline;
        }
        .dev-99-breadcrumb-sep {
          margin: 0 0.5rem;
          color: #94A3B8;
        }
        .dev-99-breadcrumb-current {
          color: #0F172A;
          font-weight: 600;
        }

        /* Sub-Navigation Tabs Bar (99acres Screenshot 1) */
        .dev-99-nav-tabs-bar {
          background: #FFFFFF;
          border-bottom: 1px solid #E2E8F0;
          position: sticky;
          top: 0;
          z-index: 20;
          box-shadow: 0 2px 4px rgba(0,0,0,0.03);
        }
        .dev-99-nav-tabs-list {
          display: flex;
          gap: 2rem;
          overflow-x: auto;
          scrollbar-width: none;
        }
        .dev-99-nav-tabs-list::-webkit-scrollbar {
          display: none;
        }
        .dev-99-nav-tab {
          padding: 1rem 0;
          background: transparent;
          border: none;
          border-bottom: 2px solid transparent;
          font-size: 0.9375rem;
          font-weight: 600;
          color: #475569;
          cursor: pointer;
          white-space: nowrap;
          transition: all 0.2s ease;
        }
        .dev-99-nav-tab:hover {
          color: #0056B3;
        }
        .dev-99-nav-tab.active {
          color: #0056B3;
          border-bottom-color: #0056B3;
          font-weight: 700;
        }

        .dev-99-main-content {
          padding-top: 1.5rem;
        }

        /* Section 1: Overview Card (Screenshot 1) */
        .dev-99-overview-card {
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          border-radius: 8px;
          padding: 1.5rem;
          display: flex;
          gap: 1.5rem;
          align-items: flex-start;
          margin-bottom: 2.5rem;
          box-shadow: 0 1px 3px rgba(0,0,0,0.02);
        }
        .dev-99-overview-logo-box {
          flex: 0 0 120px;
          height: 100px;
          border: 1px solid #E2E8F0;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0.75rem;
          background: #FFFFFF;
        }
        .dev-99-overview-logo-img {
          max-width: 100%;
          max-height: 100%;
          object-fit: contain;
        }
        .dev-99-overview-info {
          flex: 1;
        }
        .dev-99-overview-header-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 0.75rem;
          margin-bottom: 0.5rem;
        }
        .dev-99-overview-title {
          font-size: 1.35rem;
          font-weight: 700;
          color: #0F172A;
          margin: 0;
          line-height: 1.3;
        }
        .dev-99-ticker-badge {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 3px 8px;
          background: #ECFDF5;
          border: 1px solid #A7F3D0;
          border-radius: 4px;
          color: #059669;
          font-size: 0.75rem;
          font-weight: 600;
        }
        .dev-99-overview-description {
          font-size: 0.875rem;
          color: #334155;
          line-height: 1.6;
          margin: 0 0 1rem 0;
        }
        .dev-99-readmore-btn {
          background: none;
          border: none;
          color: #0056B3;
          font-weight: 600;
          cursor: pointer;
          padding: 0;
          margin-left: 4px;
          font-size: 0.875rem;
        }
        .dev-99-readmore-btn:hover {
          text-decoration: underline;
        }

        /* Stats strip inside overview card */
        .dev-99-stats-row {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          padding-top: 1rem;
          border-top: 1px solid #F1F5F9;
          flex-wrap: wrap;
        }
        .dev-99-stat-item {
          display: flex;
          flex-direction: column;
        }
        .dev-99-stat-val {
          font-size: 1.15rem;
          font-weight: 700;
          color: #0F172A;
        }
        .dev-99-stat-lbl {
          font-size: 0.75rem;
          color: #64748B;
        }
        .dev-99-stat-divider {
          width: 1px;
          height: 28px;
          background: #E2E8F0;
        }

        /* Section 2: Projects Section & Filter Pills (Screenshot 2) */
        .dev-99-projects-section {
          margin-bottom: 3.5rem;
        }
        .dev-99-projects-header {
          margin-bottom: 1.25rem;
        }
        .dev-99-section-heading {
          font-size: 1.35rem;
          font-weight: 700;
          color: #0F172A;
          margin: 0 0 1rem 0;
        }
        .dev-99-filter-pills {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex-wrap: wrap;
        }
        .dev-99-pill {
          padding: 0.4rem 1.1rem;
          border-radius: 9999px;
          border: 1px solid #CBD5E1;
          background: #FFFFFF;
          color: #475569;
          font-size: 0.84rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.15s ease;
        }
        .dev-99-pill:hover {
          border-color: #0056B3;
          color: #0056B3;
        }
        .dev-99-pill.active {
          border-color: #0056B3;
          background: #F0F7FF;
          color: #0056B3;
          font-weight: 600;
          box-shadow: 0 0 0 1px #0056B3;
        }

        /* Carousel Slider (Screenshot 2) */
        .dev-99-carousel-wrapper {
          position: relative;
          width: 100%;
        }
        .dev-99-carousel-track {
          display: flex;
          gap: 1.25rem;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          scrollbar-width: none;
          padding: 0.5rem 0.25rem 1rem 0.25rem;
        }
        .dev-99-carousel-track::-webkit-scrollbar {
          display: none;
        }

        /* Arrow buttons (circular blue buttons from screenshot) */
        .dev-99-carousel-btn {
          position: absolute;
          top: 40%;
          transform: translateY(-50%);
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: #0078DB;
          color: #FFFFFF;
          border: 2px solid #FFFFFF;
          box-shadow: 0 4px 12px rgba(0,0,0,0.25);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 10;
          transition: all 0.2s ease;
        }
        .dev-99-carousel-btn:hover {
          background: #0056B3;
          transform: translateY(-50%) scale(1.08);
        }
        .dev-99-carousel-prev {
          left: -16px;
        }
        .dev-99-carousel-next {
          right: -16px;
        }

        /* Individual Project Card (Screenshot 2) */
        .dev-99-project-card {
          flex: 0 0 300px;
          max-width: 300px;
          scroll-snap-align: start;
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          border-radius: 8px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          box-shadow: 0 2px 6px rgba(0,0,0,0.04);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .dev-99-project-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 20px rgba(0,0,0,0.08);
        }
        .dev-99-card-media-link {
          display: block;
          text-decoration: none;
        }
        .dev-99-card-media-wrapper {
          position: relative;
          height: 180px;
          background: #0B0F19;
          overflow: hidden;
        }
        .dev-99-card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }
        .dev-99-project-card:hover .dev-99-card-img {
          transform: scale(1.05);
        }

        /* RERA Badge */
        .dev-99-rera-badge {
          position: absolute;
          top: 10px;
          left: 10px;
          background: rgba(0, 150, 136, 0.95);
          color: #FFFFFF;
          font-size: 0.68rem;
          font-weight: 700;
          padding: 2px 6px;
          border-radius: 3px;
          display: flex;
          align-items: center;
          gap: 3px;
          letter-spacing: 0.02em;
        }

        /* Possession overlay at bottom of image */
        .dev-99-possession-banner {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 70%, transparent 100%);
          color: #FFFFFF;
          font-size: 0.72rem;
          font-weight: 500;
          padding: 6px 10px;
        }

        /* Content info inside card */
        .dev-99-card-content {
          padding: 0.9rem;
          display: flex;
          flex-direction: column;
          flex: 1;
        }
        .dev-99-card-title {
          font-size: 0.95rem;
          font-weight: 700;
          color: #0F172A;
          margin: 0 0 0.35rem 0;
          line-height: 1.3;
        }
        .dev-99-card-title-link {
          color: #0F172A;
          text-decoration: none;
        }
        .dev-99-card-title-link:hover {
          color: #0056B3;
        }
        .dev-99-card-sub {
          font-size: 0.78rem;
          color: #64748B;
          margin: 0 0 0.5rem 0;
          line-height: 1.35;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .dev-99-card-price {
          font-size: 1.05rem;
          font-weight: 700;
          color: #0F172A;
          margin-bottom: 0.75rem;
        }
        .dev-99-card-actions {
          margin-top: auto;
          display: flex;
          gap: 0.5rem;
          padding-top: 0.65rem;
          border-top: 1px solid #F1F5F9;
        }
        .dev-99-card-inquire-btn {
          flex: 1;
          padding: 0.35rem 0.5rem;
          font-size: 0.78rem;
          font-weight: 600;
          background: #F0F7FF;
          border: 1px solid #0078DB;
          color: #0078DB;
          border-radius: 4px;
          cursor: pointer;
        }
        .dev-99-card-inquire-btn:hover {
          background: #0078DB;
          color: #FFFFFF;
        }
        .dev-99-card-details-btn {
          flex: 1;
          padding: 0.35rem 0.5rem;
          font-size: 0.78rem;
          font-weight: 600;
          background: #0078DB;
          border: 1px solid #0078DB;
          color: #FFFFFF;
          border-radius: 4px;
          text-align: center;
          text-decoration: none;
        }
        .dev-99-card-details-btn:hover {
          background: #0056B3;
        }

        .dev-99-empty-card {
          width: 100%;
          background: #FFFFFF;
          border: 1px dashed #CBD5E1;
          border-radius: 8px;
          padding: 2.5rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.75rem;
        }

        /* Section 3: Similar Builders Across India (Screenshot 2) */
        .dev-99-similar-section {
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          border-radius: 8px;
          padding: 1.75rem;
          margin-bottom: 2.5rem;
        }
        .dev-99-similar-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 0.85rem 1.25rem;
          margin-top: 1rem;
        }
        .dev-99-similar-link {
          font-size: 0.84rem;
          color: #0056B3;
          text-decoration: none;
          line-height: 1.4;
          display: inline-block;
          transition: color 0.15s ease;
        }
        .dev-99-similar-link:hover {
          color: #0A3672;
          text-decoration: underline;
        }

        /* Responsive Breakpoints */
        @media (max-width: 1024px) {
          .dev-99-similar-grid {
            grid-template-columns: repeat(3, 1fr);
          }
          .dev-99-carousel-prev {
            left: 0;
          }
          .dev-99-carousel-next {
            right: 0;
          }
        }

        @media (max-width: 768px) {
          .dev-99-overview-card {
            flex-direction: column;
            align-items: flex-start;
          }
          .dev-99-similar-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 480px) {
          .dev-99-project-card {
            flex: 0 0 270px;
          }
          .dev-99-similar-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
