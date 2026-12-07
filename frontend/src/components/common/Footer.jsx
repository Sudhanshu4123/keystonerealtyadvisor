import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, PhoneCall, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: 'Facebook',
      icon: Facebook,
      href: 'https://www.facebook.com/profile.php?id=61594316288306',
      ariaLabel: 'Follow Keystone Realty on Facebook',
    },
    {
      name: 'Instagram',
      icon: Instagram,
      href: 'https://www.instagram.com/keystonerealty_advisors',
      ariaLabel: 'Follow Keystone Realty on Instagram',
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      href: 'https://www.linkedin.com/company/keyston-realty-advisor/',
      ariaLabel: 'Connect with Keystone Realty on LinkedIn',
    },
    {
      name: 'YouTube',
      icon: Youtube,
      href: 'https://www.youtube.com/@keystonerealtyadvisor',
      ariaLabel: 'Subscribe to Keystone Realty on YouTube',
    },
  ];

  return (
    <footer className="keystone-footer" role="contentinfo">
      {/* Background Decorative Skyline Vector Artwork (Left Corner) */}
      <div className="footer-skyline-wrapper" aria-hidden="true">
        <svg
          viewBox="0 0 520 280"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="footer-skyline-svg"
        >
          <defs>
            <linearGradient id="goldSkylineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#E5C058" stopOpacity="0.85" />
              <stop offset="45%" stopColor="#D4AF37" stopOpacity="0.75" />
              <stop offset="80%" stopColor="#C59B27" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#B38728" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="goldCurveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F5D061" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#D4AF37" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#B38728" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Golden Silhouette Towers & Spires */}
          {/* Building 1 (Far left high-rise) */}
          <path d="M 25 240 L 25 110 L 42 110 L 42 240" stroke="url(#goldSkylineGrad)" strokeWidth="1.2" />
          <line x1="33.5" y1="110" x2="33.5" y2="70" stroke="url(#goldSkylineGrad)" strokeWidth="1.4" />
          <circle cx="33.5" cy="68" r="2" fill="#E5C058" opacity="0.9" />
          {/* Windows on B1 */}
          <line x1="29" y1="125" x2="38" y2="125" stroke="url(#goldSkylineGrad)" strokeWidth="1" strokeDasharray="2 3" />
          <line x1="29" y1="140" x2="38" y2="140" stroke="url(#goldSkylineGrad)" strokeWidth="1" strokeDasharray="2 3" />
          <line x1="29" y1="155" x2="38" y2="155" stroke="url(#goldSkylineGrad)" strokeWidth="1" strokeDasharray="2 3" />
          <line x1="29" y1="170" x2="38" y2="170" stroke="url(#goldSkylineGrad)" strokeWidth="1" strokeDasharray="2 3" />
          <line x1="29" y1="185" x2="38" y2="185" stroke="url(#goldSkylineGrad)" strokeWidth="1" strokeDasharray="2 3" />

          {/* Building 2 (Mid-rise tower) */}
          <path d="M 46 240 L 46 145 L 72 145 L 72 240" stroke="url(#goldSkylineGrad)" strokeWidth="1.2" />
          <line x1="52" y1="158" x2="66" y2="158" stroke="url(#goldSkylineGrad)" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="52" y1="172" x2="66" y2="172" stroke="url(#goldSkylineGrad)" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="52" y1="186" x2="66" y2="186" stroke="url(#goldSkylineGrad)" strokeWidth="1" strokeDasharray="3 3" />

          {/* Building 3 (Major Iconic Center Skyscraper) */}
          <path d="M 76 240 L 76 80 L 86 50 L 96 80 L 96 240" stroke="url(#goldSkylineGrad)" strokeWidth="1.4" />
          <line x1="86" y1="50" x2="86" y2="20" stroke="url(#goldSkylineGrad)" strokeWidth="1.6" />
          <circle cx="86" cy="18" r="2.5" fill="#F5D061" />
          {/* Vertical Architectural Lines */}
          <line x1="82" y1="88" x2="82" y2="235" stroke="url(#goldSkylineGrad)" strokeWidth="0.8" opacity="0.7" />
          <line x1="90" y1="88" x2="90" y2="235" stroke="url(#goldSkylineGrad)" strokeWidth="0.8" opacity="0.7" />

          {/* Building 4 (Tiered Corporate Complex) */}
          <path d="M 100 240 L 100 120 L 108 120 L 108 100 L 126 100 L 126 120 L 134 120 L 134 240" stroke="url(#goldSkylineGrad)" strokeWidth="1.2" />
          <line x1="117" y1="100" x2="117" y2="65" stroke="url(#goldSkylineGrad)" strokeWidth="1.2" />
          <line x1="106" y1="135" x2="128" y2="135" stroke="url(#goldSkylineGrad)" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="106" y1="150" x2="128" y2="150" stroke="url(#goldSkylineGrad)" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="106" y1="165" x2="128" y2="165" stroke="url(#goldSkylineGrad)" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="106" y1="180" x2="128" y2="180" stroke="url(#goldSkylineGrad)" strokeWidth="1" strokeDasharray="3 3" />

          {/* Building 5 (High-Rise with Slanted Crown) */}
          <path d="M 138 240 L 138 105 L 164 130 L 164 240" stroke="url(#goldSkylineGrad)" strokeWidth="1.2" />
          <line x1="145" y1="142" x2="157" y2="142" stroke="url(#goldSkylineGrad)" strokeWidth="0.9" strokeDasharray="2 3" />
          <line x1="145" y1="158" x2="157" y2="158" stroke="url(#goldSkylineGrad)" strokeWidth="0.9" strokeDasharray="2 3" />
          <line x1="145" y1="174" x2="157" y2="174" stroke="url(#goldSkylineGrad)" strokeWidth="0.9" strokeDasharray="2 3" />

          {/* Building 6 (Modern Glass Tower) */}
          <path d="M 168 240 L 168 135 L 195 135 L 195 240" stroke="url(#goldSkylineGrad)" strokeWidth="1.1" />
          <line x1="175" y1="148" x2="188" y2="148" stroke="url(#goldSkylineGrad)" strokeWidth="0.8" strokeDasharray="2 2" />
          <line x1="175" y1="162" x2="188" y2="162" stroke="url(#goldSkylineGrad)" strokeWidth="0.8" strokeDasharray="2 2" />

          {/* Building 7 (Subtle right background towers fading out) */}
          <path d="M 200 240 L 200 160 L 222 160 L 222 240" stroke="url(#goldSkylineGrad)" strokeWidth="1" />
          <path d="M 226 240 L 226 175 L 246 175 L 246 240" stroke="url(#goldSkylineGrad)" strokeWidth="0.9" />
          <path d="M 250 240 L 250 190 L 270 190 L 270 240" stroke="url(#goldSkylineGrad)" strokeWidth="0.8" />

          {/* Sweeping Golden Horizon Arch & Curves at Base */}
          <path d="M 0 240 Q 140 215 320 238 T 520 245" stroke="url(#goldCurveGrad)" strokeWidth="2" fill="none" />
          <path d="M 0 248 Q 160 226 360 246 T 520 252" stroke="url(#goldCurveGrad)" strokeWidth="1.2" opacity="0.65" fill="none" />
          <path d="M 0 256 Q 190 238 400 254" stroke="url(#goldCurveGrad)" strokeWidth="0.8" opacity="0.4" fill="none" />
        </svg>
      </div>

      <div className="container footer-content-container">
        {/* Main 5-Column Grid with Golden Vertical Dividers */}
        <div className="footer-columns-grid">
          {/* Column 1: Brand & Tagline */}
          <div className="footer-col footer-col-brand">
            <Link to="/" className="footer-brand-link" aria-label="Keystone Realty Advisor Home">
              <img
                src="/keystone-logo-sm.webp"
                alt="Keystone Realty Advisor Logo"
                width="48"
                height="48"
                className="footer-brand-logo-img"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = '/keystone-logo.png';
                }}
              />
              <div className="footer-brand-text">
                <span className="footer-brand-title">KEYSTONE</span>
                <div className="footer-brand-separator" />
                <span className="footer-brand-sub">REALTY ADVISOR</span>
              </div>
            </Link>

            <p className="footer-tagline">Build Your Better Tomorrow</p>
          </div>

          {/* Column 2: Navigation */}
          <div className="footer-col footer-col-nav">
            <h3 className="footer-col-heading">Navigation</h3>
            <ul className="footer-links-list">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/properties">Available Properties</Link></li>
              <li><Link to="/projects">Real Estate Projects</Link></li>
              <li><Link to="/advisory">Advisory Services</Link></li>
              <li><Link to="/contact">Enquiries &amp; Contact</Link></li>
              <li><Link to="/terms">Terms &amp; Conditions</Link></li>
              <li><Link to="/privacy">Privacy Policy</Link></li>
              <li><Link to="/sitemap">HTML Sitemap</Link></li>
            </ul>
          </div>

          {/* Column 3: Featured Projects */}
          <div className="footer-col footer-col-projects">
            <h3 className="footer-col-heading">Featured Projects</h3>
            <ul className="footer-links-list">
              <li><Link to="/projects/conscient-parq-sector-80-gurgaon">Conscient Parq Sector 80</Link></li>
              <li><Link to="/projects/signature-global-city-63a-sector-63a-gurgaon">Signature Global City 63A</Link></li>
              <li><Link to="/developers/signature-global-india-limited">Signature Global Portfolio</Link></li>
              <li><Link to="/developers">Top Real Estate Developers</Link></li>
              <li><Link to="/projects">All Real Estate Projects</Link></li>
              <li><Link to="/advisory">Residential Acquisition</Link></li>
              <li><Link to="/advisory">Commercial Leasing Advisory</Link></li>
            </ul>
          </div>

          {/* Column 4: Popular Searches */}
          <div className="footer-col footer-col-searches">
            <h3 className="footer-col-heading">Popular Searches</h3>
            <ul className="footer-links-list">
              <li><Link to="/properties-in-delhi">Properties in Delhi</Link></li>
              <li><Link to="/properties-in-gurugram">Properties in Gurugram</Link></li>
              <li><Link to="/properties-in-noida">Properties in Noida</Link></li>
              <li><Link to="/flats-for-rent-in-gurugram">Flats for Rent in Gurgaon</Link></li>
              <li><Link to="/properties">Flats for Sale in Delhi NCR</Link></li>
            </ul>
          </div>

          {/* Column 5: Contact Us */}
          <div className="footer-col footer-col-contact">
            <h3 className="footer-col-heading">Contact Us</h3>
            <ul className="footer-contact-list">
              <li>
                <Mail size={15} className="footer-contact-icon" aria-hidden="true" />
                <a href="mailto:keystonexhelpdesk@gmail.com" className="footer-contact-link">
                  keystonexhelpdesk@gmail.com
                </a>
              </li>
              <li>
                <PhoneCall size={15} className="footer-contact-icon" aria-hidden="true" />
                <a
                  href="tel:+911145636766"
                  className="footer-contact-link"
                  title="Corporate Office Landline"
                  aria-label="Call Keystone Corporate Landline +91 11 4563 6766"
                >
                  +91 1145636766
                </a>
              </li>
              <li>
                <Phone size={15} className="footer-contact-icon" aria-hidden="true" />
                <a
                  href="tel:+919911956274"
                  className="footer-contact-link"
                  title="Direct Advisory Hotline"
                  aria-label="Call Keystone Advisory Hotline +91 9911956274"
                >
                  +91 9911956274
                </a>
              </li>
            </ul>

            {/* Social Media Circular Buttons */}
            <div className="footer-social-row">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.ariaLabel}
                    title={social.name}
                    className="footer-social-circle"
                  >
                    <Icon size={16} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal Links Bar */}
        <div className="footer-bottom-bar">
          <div className="footer-copyright-text">
            &copy; {currentYear} Keystone Realty Advisor. All rights reserved.
          </div>
          <div className="footer-bottom-legal-links">
            <Link to="/terms">Terms</Link>
            <span className="footer-bottom-separator">|</span>
            <Link to="/privacy">Privacy</Link>
            <span className="footer-bottom-separator">|</span>
            <Link to="/sitemap">HTML Sitemap</Link>
          </div>
        </div>
      </div>

      <style>{`
        .keystone-footer {
          position: relative;
          background: #060B18;
          background: radial-gradient(circle at 10% 90%, #0c1833 0%, #060B18 60%, #040710 100%);
          color: #E2E8F0;
          border-top: 1px solid #1E293B;
          margin-top: auto;
          overflow: hidden;
        }

        .footer-skyline-wrapper {
          position: absolute;
          left: 0;
          bottom: 0;
          height: 100%;
          width: clamp(240px, 32vw, 480px);
          pointer-events: none;
          z-index: 1;
          opacity: 0.85;
          overflow: hidden;
        }

        .footer-skyline-svg {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: left bottom;
        }

        .footer-content-container {
          position: relative;
          z-index: 2;
          padding-top: 3.25rem;
          padding-bottom: 2rem;
        }

        /* 5-Column Grid with Golden Vertical Dividers */
        .footer-columns-grid {
          display: grid;
          grid-template-columns: 1.35fr 1fr 1.15fr 1fr 1.2fr;
          gap: 1.5rem;
          align-items: flex-start;
        }

        .footer-col {
          position: relative;
          padding-right: 1.5rem;
          border-right: 1px solid rgba(212, 175, 55, 0.45);
        }

        /* Last column has no right divider */
        .footer-col:last-child {
          border-right: none;
          padding-right: 0;
        }

        /* Column 1: Brand */
        .footer-col-brand {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          justify-content: flex-start;
        }

        .footer-brand-link {
          display: inline-flex;
          align-items: center;
          gap: 0.85rem;
          text-decoration: none;
          margin-bottom: 0.95rem;
        }

        .footer-brand-logo-img {
          width: 48px;
          height: 48px;
          object-fit: contain;
          filter: drop-shadow(0 2px 8px rgba(212, 175, 55, 0.35));
        }

        .footer-brand-text {
          display: flex;
          flex-direction: column;
        }

        .footer-brand-title {
          font-family: var(--font-display, "Playfair Display", serif);
          font-size: 1.25rem;
          font-weight: 700;
          color: #FFFFFF;
          line-height: 1.1;
          letter-spacing: 0.04em;
        }

        .footer-brand-separator {
          height: 2px;
          background: linear-gradient(90deg, #E5C058 0%, #D4AF37 70%, transparent 100%);
          margin: 4px 0 3px 0;
          width: 100%;
          border-radius: 1px;
        }

        .footer-brand-sub {
          font-size: 0.68rem;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #E5C058;
          line-height: 1.1;
        }

        .footer-tagline {
          font-size: 0.9rem;
          font-weight: 500;
          color: #F8FAFC;
          letter-spacing: 0.02em;
          margin: 0.45rem 0 0 0;
          line-height: 1.4;
          text-shadow: 0 1px 4px rgba(0, 0, 0, 0.6);
        }

        /* Headings in Gold */
        .footer-col-heading {
          font-size: 1rem;
          font-weight: 600;
          color: #E5C058;
          letter-spacing: 0.02em;
          margin-bottom: 1.15rem;
          line-height: 1.3;
        }

        /* Navigation & Content Lists */
        .footer-links-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
        }

        .footer-links-list li a {
          color: #CBD5E1;
          text-decoration: none;
          font-size: 0.85rem;
          line-height: 1.4;
          transition: color 0.18s ease, transform 0.18s ease;
          display: inline-block;
        }

        .footer-links-list li a:hover {
          color: #FFFFFF;
          transform: translateX(2px);
        }

        /* Contact List */
        .footer-contact-list {
          list-style: none;
          margin: 0 0 1.25rem 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .footer-contact-list li {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }

        .footer-contact-icon {
          color: #E5C058;
          flex-shrink: 0;
        }

        .footer-contact-link {
          color: #CBD5E1;
          text-decoration: none;
          font-size: 0.85rem;
          line-height: 1.35;
          transition: color 0.18s ease;
        }

        .footer-contact-link:hover {
          color: #FFFFFF;
        }

        /* Social Icons Row */
        .footer-social-row {
          display: flex;
          align-items: center;
          gap: 0.65rem;
        }

        .footer-social-circle {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: #101B33;
          border: 1px solid rgba(212, 175, 55, 0.4);
          color: #E2E8F0;
          text-decoration: none;
          transition: all 0.2s ease;
        }

        .footer-social-circle:hover {
          background: #D4AF37;
          border-color: #D4AF37;
          color: #060B18;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(212, 175, 55, 0.35);
        }

        /* Bottom Copyright Bar */
        .footer-bottom-bar {
          margin-top: 2.75rem;
          padding-top: 1.25rem;
          border-top: 1px solid rgba(212, 175, 55, 0.25);
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
          font-size: 0.8125rem;
          color: #94A3B8;
        }

        .footer-copyright-text {
          color: #94A3B8;
        }

        .footer-bottom-legal-links {
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
        }

        .footer-bottom-legal-links a {
          color: #94A3B8;
          text-decoration: none;
          transition: color 0.18s ease;
        }

        .footer-bottom-legal-links a:hover {
          color: #E5C058;
        }

        .footer-bottom-separator {
          color: rgba(212, 175, 55, 0.4);
          font-size: 0.75rem;
        }

        /* Responsive Breakpoints */
        @media (max-width: 1200px) {
          .footer-columns-grid {
            grid-template-columns: 1.35fr 1fr 1.1fr 1fr 1.15fr;
            gap: 1.15rem;
          }
          .footer-col {
            padding-right: 1.15rem;
          }
        }

        @media (max-width: 1024px) {
          .footer-columns-grid {
            grid-template-columns: repeat(3, 1fr) !important;
            gap: 2rem !important;
          }
          .footer-col {
            border-right: none !important;
            padding-right: 0 !important;
          }
          .footer-skyline-wrapper {
            opacity: 0.35;
          }
        }

        @media (max-width: 768px) {
          .footer-columns-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 1.75rem !important;
          }
          .footer-col-brand {
            grid-column: 1 / -1;
          }
        }

        @media (max-width: 500px) {
          .footer-columns-grid {
            grid-template-columns: 1fr !important;
            gap: 1.75rem !important;
          }
          .footer-bottom-bar {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.75rem;
          }
        }
      `}</style>
    </footer>
  );
}
