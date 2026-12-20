import React from 'react';
import { Link } from 'react-router-dom';
import { Info, Mail, Phone, ChevronRight } from 'lucide-react';
import SEO from '../../components/common/SEO';

export default function TermsPage() {
  return (
    <div style={{ backgroundColor: '#F8FAFC', minHeight: 'calc(100vh - var(--header-height))', padding: '1.5rem 0 5rem' }}>
      <SEO
        title="Terms & Conditions | Keystone Realty Advisor"
        description="Review the terms and conditions governing the use of Keystone Realty Advisor services, listings and advisory portal. Read them before you use our website."
        canonicalUrl="/terms"
        keywords="terms and conditions, real estate advisory agreement, property consultancy terms, Keystone Realty Advisor terms"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Terms & Conditions | Keystone Realty Advisor',
          url: 'https://www.keystonerealtyadvisor.com/terms',
          description: 'Review the terms and conditions governing the use of Keystone Realty Advisor services, listings and advisory portal.',
          publisher: {
            '@type': 'Organization',
            name: 'Keystone Realty Advisor',
            url: 'https://www.keystonerealtyadvisor.com',
          },
        }}
      />

      <div className="container" style={{ maxWidth: '980px', margin: '0 auto', padding: '0 1rem' }}>
        {/* Top 99acres-Style Breadcrumbs */}
        <nav aria-label="Breadcrumb" style={{ fontSize: '0.85rem', color: '#64748B', marginBottom: '1.25rem' }}>
          <Link to="/" style={{ color: '#0078DB', textDecoration: 'none' }}>Home</Link>
          <span style={{ margin: '0 0.5rem' }}>&gt;</span>
          <span style={{ color: '#0F172A', fontWeight: 500 }}>Terms &amp; conditions</span>
        </nav>

        {/* 99acres-Style Light Blue Hero Box */}
        <div
          style={{
            backgroundColor: '#EDF5FD',
            borderRadius: '6px',
            padding: '2.5rem 1.5rem',
            textAlign: 'center',
            marginBottom: '1.5rem',
            border: '1px solid #DCEBFB',
          }}
        >
          {/* 99acres Dual-Layer Document Icon */}
          <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.75rem' }}>
            <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="9" y="8" width="20" height="26" rx="2" fill="#70B5F9" />
              <rect x="14" y="11" width="21" height="27" rx="2" fill="#0078DB" />
              <path d="M20 18H29M20 23H30M20 28H26" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>

          <h1
            style={{
              fontSize: '1.85rem',
              fontWeight: 700,
              fontStyle: 'italic',
              color: '#0A1C3E',
              margin: 0,
              letterSpacing: '-0.01em',
            }}
          >
            Terms &amp; Conditions
          </h1>
        </div>

        {/* 99acres-Style Important Notice / Callout Card */}
        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid #E2E8F0',
            borderRadius: '6px',
            padding: '1.25rem 1.5rem',
            marginBottom: '2rem',
            boxShadow: '0 1px 3px rgba(0,0,0,0.02)',
            display: 'flex',
            gap: '0.85rem',
            alignItems: 'flex-start',
            fontSize: '0.875rem',
            color: '#334155',
            lineHeight: 1.6,
            fontStyle: 'italic',
          }}
        >
          <Info size={18} color="#0078DB" style={{ flexShrink: 0, marginTop: '3px' }} />
          <div>
            <p style={{ margin: '0 0 0.5rem 0' }}>
              Please read this document carefully. By accessing or using Keystone Realty Advisor, <strong>you agree to be bound by the terms and conditions set forth below</strong>. If you do not agree with any of these terms and conditions, you should not access or use this website.
            </p>
            <p style={{ margin: 0 }}>
              If you have any questions about these terms, please contact{' '}
              <a href="mailto:keystonexhelpdesk@gmail.com" style={{ color: '#0078DB', textDecoration: 'underline', fontStyle: 'normal', fontWeight: 600 }}>
                keystonexhelpdesk@gmail.com
              </a>
            </p>
          </div>
        </div>

        {/* Main Document Content */}
        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid #E2E8F0',
            borderRadius: '6px',
            padding: '2.5rem',
            boxShadow: '0 1px 4px rgba(0,0,0,0.02)',
          }}
        >
          {/* Section 1: Introduction */}
          <section style={{ marginBottom: '2.25rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, fontStyle: 'italic', color: '#0A1C3E', marginBottom: '0.75rem' }}>
              Introduction &amp; Corporate Identity
            </h2>
            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '0.85rem' }}>
              This website (keystonerealtyadvisor.com), including any subdomains, mobile-optimized versions, and affiliated portals, is owned, hosted, and operated by Keystone Realty Advisor (hereinafter referred to as &quot;Keystone&quot;), an advisory and consultancy organization having its principal office in Gurugram, Haryana, India. These terms and conditions, along with our <Link to="/privacy" style={{ color: '#0078DB', textDecoration: 'underline', fontWeight: 600, fontStyle: 'normal' }}>privacy policy</Link> and community guidelines, constitute a legally binding agreement between Keystone and the User.
            </p>
            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, fontStyle: 'italic' }}>
              By utilizing our search tools, developer portfolio directories, enquiry mechanisms, or advisory services, you represent and warrant that you are at least 18 years of age and possess the legal capacity to enter into binding agreements under applicable Indian law.
            </p>
          </section>

          <div style={{ borderTop: '1px solid #F1F5F9', margin: '1.75rem 0' }} />

          {/* Section 2: Advisory Scope */}
          <section style={{ marginBottom: '2.25rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, fontStyle: 'italic', color: '#0A1C3E', marginBottom: '0.75rem' }}>
              Advisory Scope &amp; Nature of Services
            </h2>
            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '0.85rem' }}>
              Keystone Realty Advisor operates as an independent, professional real estate advisory, transaction coordination, and market research practice. Our capabilities include strategic property assessment, primary residential acquisition guidance, commercial leasing consultancy, asset valuation analysis, and developer due diligence.
            </p>
            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, fontStyle: 'italic' }}>
              All recommendations, comparative price analyses, corridor yield projections, and market reports provided by our advisory desk are intended to assist clients in making informed real estate decisions. Keystone acts in an advisory capacity and is committed to upholding the highest standards of transparency and integrity.
            </p>
          </section>

          <div style={{ borderTop: '1px solid #F1F5F9', margin: '1.75rem 0' }} />

          {/* Section 3: Property Information & Due Diligence */}
          <section style={{ marginBottom: '2.25rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, fontStyle: 'italic', color: '#0A1C3E', marginBottom: '0.75rem' }}>
              Property Information, RERA Compliance &amp; Due Diligence
            </h2>
            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '0.85rem' }}>
              While Keystone conducts rigorous pre-screening and verification of property listings, floor plans, developer track records, and HARERA regulatory filings, prospective buyers and tenants are advised to conduct independent physical inspections and legal title verifications prior to executing contracts.
            </p>
            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, fontStyle: 'italic' }}>
              Project specifications, master plans, pricing slabs, possession timelines, and inventory availability are sourced directly from registered developers. All developer promotional offers and payment schedules remain subject to developer discretion and statutory regulatory guidelines.
            </p>
          </section>

          <div style={{ borderTop: '1px solid #F1F5F9', margin: '1.75rem 0' }} />

          {/* Section 4: Client Confidentiality */}
          <section style={{ marginBottom: '2.25rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, fontStyle: 'italic', color: '#0A1C3E', marginBottom: '0.75rem' }}>
              Client Confidentiality &amp; Data Safeguards
            </h2>
            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, fontStyle: 'italic' }}>
              We treat all client consultations, budget thresholds, asset acquisition criteria, and contact records with institutional-grade confidentiality. Keystone Realty Advisor never sells, trades, or disseminates client contact details to third-party telemarketing or advertising entities. Inquiries submitted on our platform are handled solely by designated Keystone real estate advisors.
            </p>
          </section>

          <div style={{ borderTop: '1px solid #F1F5F9', margin: '1.75rem 0' }} />

          {/* Section 5: Intellectual Property */}
          <section style={{ marginBottom: '2.25rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, fontStyle: 'italic', color: '#0A1C3E', marginBottom: '0.75rem' }}>
              Intellectual Property &amp; Website Usage Restrictions
            </h2>
            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, fontStyle: 'italic' }}>
              All original content, branding, visual identity, architectural diagrams, curated property descriptions, code architecture, and database structures on keystonerealtyadvisor.com remain the exclusive intellectual property of Keystone Realty Advisor. Automated web scraping, bulk extraction, framing, or unauthorized commercial reproduction is strictly prohibited.
            </p>
          </section>

          <div style={{ borderTop: '1px solid #F1F5F9', margin: '1.75rem 0' }} />

          {/* Section 6: Contact & Grievance Redressal */}
          <section>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, fontStyle: 'italic', color: '#0A1C3E', marginBottom: '0.75rem' }}>
              Grievance Redressal &amp; Regulatory Contact
            </h2>
            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '1rem' }}>
              For any legal notices, terms clarifications, or compliance inquiries, please connect with our designated compliance and regulatory desk:
            </p>

            <div
              style={{
                backgroundColor: '#F8FAFC',
                border: '1px solid #E2E8F0',
                borderRadius: '6px',
                padding: '1.25rem 1.5rem',
                fontSize: '0.875rem',
                color: '#334155',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
              }}
            >
              <div><strong>Keystone Realty Advisor - Legal &amp; Compliance Cell</strong></div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Mail size={15} color="#0078DB" />
                <span>Email: <a href="mailto:keystonexhelpdesk@gmail.com" style={{ color: '#0078DB', textDecoration: 'underline', fontWeight: 600 }}>keystonexhelpdesk@gmail.com</a></span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Phone size={15} color="#0078DB" />
                <span>Corporate Desk: <a href="tel:+911145636766" style={{ color: '#0078DB', textDecoration: 'none', fontWeight: 600 }}>+91 1145636766</a></span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Phone size={15} color="#0078DB" />
                <span>Advisory Desk: <a href="tel:+919911956274" style={{ color: '#0078DB', textDecoration: 'none', fontWeight: 600 }}>+91 9911956274</a></span>
              </div>
              <div style={{ marginTop: '0.25rem', color: '#64748B', fontSize: '0.8rem' }}>
                Operational Hours: Monday - Saturday | 9:30 AM - 7:00 PM IST
              </div>
            </div>
          </section>
        </div>

        {/* Back to Home CTA */}
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <Link
            to="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              color: '#0078DB',
              fontSize: '0.875rem',
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            <span>Return to Homepage</span>
            <ChevronRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
