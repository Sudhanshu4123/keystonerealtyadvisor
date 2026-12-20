import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Mail, Phone, ChevronRight } from 'lucide-react';
import SEO from '../../components/common/SEO';

export default function PrivacyPage() {
  return (
    <div style={{ backgroundColor: '#F8FAFC', minHeight: 'calc(100vh - var(--header-height))', padding: '1.5rem 0 5rem' }}>
      <SEO
        title="Privacy Policy | Keystone Realty Advisor"
        description="Privacy policy of Keystone Realty Advisor detailing personal data collection, usage, client confidentiality, non-disclosure commitment, and data protection rights under Indian law."
        canonicalUrl="/privacy"
        keywords="privacy policy, data protection, client confidentiality, real estate privacy, Keystone Realty Advisor, DPDPA 2023"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Privacy Policy | Keystone Realty Advisor',
          url: 'https://www.keystonerealtyadvisor.com/privacy',
          description: 'Privacy policy of Keystone Realty Advisor detailing personal data collection, client confidentiality, non-disclosure rules, and data rights under Indian law.',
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
          <span style={{ color: '#0F172A', fontWeight: 500 }}>Privacy policy</span>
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
          {/* 99acres Dual-Layer Document / Shield Icon */}
          <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.75rem' }}>
            <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="9" y="8" width="20" height="26" rx="2" fill="#70B5F9" />
              <rect x="14" y="11" width="21" height="27" rx="2" fill="#0078DB" />
              <path d="M24 18L21 24H27L24 30" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <h1
            style={{
              fontSize: '1.85rem',
              fontWeight: 700,
              fontStyle: 'italic',
              color: '#0A1C3E',
              margin: '0 0 0.5rem 0',
              letterSpacing: '-0.01em',
            }}
          >
            Privacy Policy
          </h1>
          <div style={{ fontSize: '0.8125rem', color: '#475569', fontWeight: 500 }}>
            Keystone Realty Advisor &bull; Effective Date: 27 November 2026
          </div>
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
          <ShieldCheck size={20} color="#0078DB" style={{ flexShrink: 0, marginTop: '2px' }} />
          <div>
            <p style={{ margin: '0 0 0.5rem 0' }}>
              Please read this Privacy Policy carefully. Keystone Realty Advisor is committed to protecting the privacy, confidentiality, and security of personal information entrusted to us by our website visitors, prospective buyers, sellers, tenants, landlords, investors, and clients.
            </p>
            <p style={{ margin: 0 }}>
              If you have any questions regarding your personal data or privacy preferences, please contact our Privacy Desk at{' '}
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
              1. Introduction
            </h2>
            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '0.85rem' }}>
              Keystone Realty Advisor is committed to protecting the privacy, confidentiality, and security of personal information entrusted to us by our website visitors, prospective buyers, sellers, tenants, landlords, investors, and clients.
            </p>
            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '0.85rem' }}>
              This Privacy Policy explains how we collect, use, process, store, share, and protect personal information when you visit our website, submit an enquiry, request property information, schedule a site visit, or use our real estate advisory and consultancy services.
            </p>
            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '0.85rem' }}>
              We are committed to handling personal data responsibly and in accordance with applicable Indian laws, including the Information Technology Act, 2000, applicable rules, and the Digital Personal Data Protection Act, 2023, as and when applicable.
            </p>
            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, fontStyle: 'italic' }}>
              By accessing or using our website and services, you acknowledge that you have read this Privacy Policy.
            </p>
          </section>

          <div style={{ borderTop: '1px solid #F1F5F9', margin: '1.75rem 0' }} />

          {/* Section 2: Information We Collect */}
          <section style={{ marginBottom: '2.25rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, fontStyle: 'italic', color: '#0A1C3E', marginBottom: '0.75rem' }}>
              2. Information We Collect
            </h2>
            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '1rem' }}>
              We may collect the following categories of information depending on your interaction with our services:
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', paddingLeft: '0.5rem' }}>
              <div>
                <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#0F172A', marginBottom: '0.35rem' }}>A. Personal Information</h3>
                <ul style={{ margin: 0, paddingLeft: '1.25rem', fontSize: '0.925rem', color: '#334155', fontStyle: 'italic', lineHeight: 1.6 }}>
                  <li>Full name and contact details.</li>
                  <li>Mobile number and WhatsApp number.</li>
                  <li>Email address.</li>
                  <li>Communication preferences.</li>
                </ul>
              </div>

              <div>
                <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#0F172A', marginBottom: '0.35rem' }}>B. Property Requirements</h3>
                <ul style={{ margin: 0, paddingLeft: '1.25rem', fontSize: '0.925rem', color: '#334155', fontStyle: 'italic', lineHeight: 1.6 }}>
                  <li>Preferred property location and micro-market.</li>
                  <li>Property type and configuration.</li>
                  <li>Buying, selling, renting, or leasing preferences.</li>
                  <li>Budget and investment range.</li>
                  <li>Preferred possession timeline.</li>
                  <li>Commercial or residential property requirements.</li>
                </ul>
              </div>

              <div>
                <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#0F172A', marginBottom: '0.35rem' }}>C. Enquiry and Communication Information</h3>
                <ul style={{ margin: 0, paddingLeft: '1.25rem', fontSize: '0.925rem', color: '#334155', fontStyle: 'italic', lineHeight: 1.6 }}>
                  <li>Property enquiries and consultation requests.</li>
                  <li>Site visit bookings and related communications.</li>
                  <li>Records of interactions with our advisory representatives.</li>
                  <li>Feedback, complaints, and service-related correspondence.</li>
                </ul>
              </div>

              <div>
                <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#0F172A', marginBottom: '0.35rem' }}>D. Technical Information</h3>
                <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.925rem', color: '#334155', fontStyle: 'italic', lineHeight: 1.6 }}>
                  When you visit our website, certain technical information may be collected, including IP address, browser type, device information, operating system, website usage data, and cookie-related information, subject to applicable consent requirements.
                </p>
                <p style={{ margin: 0, fontSize: '0.925rem', color: '#64748B', fontStyle: 'italic' }}>
                  We do not intentionally collect sensitive personal information unless it is necessary, lawful, and appropriately authorized.
                </p>
              </div>
            </div>
          </section>

          <div style={{ borderTop: '1px solid #F1F5F9', margin: '1.75rem 0' }} />

          {/* Section 3: How We Use Your Information */}
          <section style={{ marginBottom: '2.25rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, fontStyle: 'italic', color: '#0A1C3E', marginBottom: '0.75rem' }}>
              3. How We Use Your Information
            </h2>
            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '0.75rem' }}>
              We process personal information for legitimate and clearly communicated purposes, including:
            </p>
            <ul style={{ margin: 0, paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.925rem', color: '#334155', fontStyle: 'italic', lineHeight: 1.6 }}>
              <li>Responding to property enquiries and consultation requests.</li>
              <li>Providing residential and commercial property information.</li>
              <li>Sharing relevant property details, brochures, price lists, and floor plans.</li>
              <li>Arranging property inspections and site visits.</li>
              <li>Facilitating communication between interested clients and authorized property owners, developers, builders, or their representatives.</li>
              <li>Providing real estate advisory, market research, and comparative property analysis.</li>
              <li>Supporting transaction coordination and documentation-related assistance.</li>
              <li>Improving our website, services, customer experience, and operational processes.</li>
              <li>Responding to customer complaints and fulfilling legal obligations.</li>
              <li>Sending service-related updates and promotional communications where legally permitted and appropriately consented to.</li>
            </ul>
            <p style={{ marginTop: '0.85rem', fontSize: '0.925rem', color: '#334155', fontStyle: 'italic', lineHeight: 1.6 }}>
              We do not use personal information for purposes unrelated to the purpose for which it was collected without obtaining the necessary consent or other lawful authorization.
            </p>
          </section>

          <div style={{ borderTop: '1px solid #F1F5F9', margin: '1.75rem 0' }} />

          {/* Section 4: Consent and Communication Preferences */}
          <section style={{ marginBottom: '2.25rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, fontStyle: 'italic', color: '#0A1C3E', marginBottom: '0.75rem' }}>
              4. Consent and Communication Preferences
            </h2>
            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '0.85rem' }}>
              Where consent is required under applicable law, we obtain appropriate consent before processing personal information for the relevant purposes.
            </p>
            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '0.85rem' }}>
              By submitting an enquiry or requesting our services, you authorize us to contact you through the communication channels you provide, including telephone, email, SMS, or WhatsApp, for responding to your request and providing relevant service updates.
            </p>
            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '0.85rem' }}>
              You may withdraw your consent or opt out of promotional communications at any time by contacting our Privacy Desk.
            </p>
            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, fontStyle: 'italic' }}>
              Withdrawal of consent does not affect processing already lawfully undertaken or processing that may continue under another lawful basis.
            </p>
          </section>

          <div style={{ borderTop: '1px solid #F1F5F9', margin: '1.75rem 0' }} />

          {/* Section 5: Confidentiality and Non-Disclosure */}
          <section style={{ marginBottom: '2.25rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, fontStyle: 'italic', color: '#0A1C3E', marginBottom: '0.75rem' }}>
              5. Confidentiality and Non-Disclosure Commitment
            </h2>
            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '0.85rem' }}>
              Keystone Realty Advisor respects the confidentiality of client information.
            </p>
            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '0.85rem' }}>
              We do not sell, rent, trade, or commercially distribute personal contact information to third-party telemarketers, lead brokers, or unrelated marketing agencies.
            </p>
            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '0.85rem' }}>
              Personal information may only be shared where necessary for the purposes described in this Policy, with appropriate authorization, or where required or permitted by applicable law.
            </p>
            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, fontStyle: 'italic' }}>
              We aim to restrict access to client information to authorized personnel and service providers who require such information to perform their assigned responsibilities.
            </p>
          </section>

          <div style={{ borderTop: '1px solid #F1F5F9', margin: '1.75rem 0' }} />

          {/* Section 6: Sharing of Personal Information */}
          <section style={{ marginBottom: '2.25rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, fontStyle: 'italic', color: '#0A1C3E', marginBottom: '0.75rem' }}>
              6. Sharing of Personal Information
            </h2>
            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '1rem' }}>
              We may share limited personal information with the following categories of recipients when reasonably necessary:
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', paddingLeft: '0.5rem' }}>
              <div>
                <strong style={{ color: '#0F172A', fontSize: '0.95rem' }}>A. Property Owners and Developers:</strong>
                <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.925rem', color: '#334155', fontStyle: 'italic', lineHeight: 1.6 }}>
                  Information may be shared with relevant property owners, developers, builders, or their authorized representatives to respond to your specific property enquiry, arrange inspections, or facilitate a requested transaction.
                </p>
              </div>

              <div>
                <strong style={{ color: '#0F172A', fontSize: '0.95rem' }}>B. Service Providers:</strong>
                <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.925rem', color: '#334155', fontStyle: 'italic', lineHeight: 1.6 }}>
                  We may engage trusted technology providers, website hosting companies, communication platforms, analytics providers, and IT support services to operate and maintain our services.
                </p>
              </div>

              <div>
                <strong style={{ color: '#0F172A', fontSize: '0.95rem' }}>C. Professional and Legal Advisors:</strong>
                <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.925rem', color: '#334155', fontStyle: 'italic', lineHeight: 1.6 }}>
                  Information may be shared with professional advisors, auditors, or legal representatives where reasonably necessary for business operations or legal compliance.
                </p>
              </div>

              <div>
                <strong style={{ color: '#0F172A', fontSize: '0.95rem' }}>D. Government and Regulatory Authorities:</strong>
                <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.925rem', color: '#334155', fontStyle: 'italic', lineHeight: 1.6 }}>
                  We may disclose information where required by applicable law, court orders, regulatory requirements, or lawful governmental requests.
                </p>
              </div>
            </div>

            <p style={{ marginTop: '1rem', fontSize: '0.925rem', color: '#334155', fontStyle: 'italic', lineHeight: 1.6 }}>
              We expect relevant service providers and authorized recipients to maintain appropriate confidentiality and data protection safeguards. We do not authorize third parties to use your information for unrelated marketing activities merely because it was shared with them for a specific enquiry.
            </p>
          </section>

          <div style={{ borderTop: '1px solid #F1F5F9', margin: '1.75rem 0' }} />

          {/* Section 7: Cookies and Website Analytics */}
          <section style={{ marginBottom: '2.25rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, fontStyle: 'italic', color: '#0A1C3E', marginBottom: '0.75rem' }}>
              7. Cookies and Website Analytics
            </h2>
            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '0.75rem' }}>
              Our website may use cookies and similar technologies to improve website functionality, understand visitor behaviour, analyze traffic, and enhance user experience. These technologies may help us:
            </p>
            <ul style={{ margin: 0, paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.925rem', color: '#334155', fontStyle: 'italic', lineHeight: 1.6 }}>
              <li>Understand website visits and page interactions.</li>
              <li>Improve website performance and navigation.</li>
              <li>Measure marketing campaign effectiveness.</li>
              <li>Remember relevant website preferences.</li>
            </ul>
            <p style={{ marginTop: '0.75rem', fontSize: '0.925rem', color: '#334155', fontStyle: 'italic', lineHeight: 1.6 }}>
              Where required, non-essential cookies and tracking technologies will be activated only after obtaining the appropriate consent. You may manage cookie preferences through available website controls or your browser settings. Disabling certain cookies may affect some website functionalities.
            </p>
          </section>

          <div style={{ borderTop: '1px solid #F1F5F9', margin: '1.75rem 0' }} />

          {/* Section 8: Data Security and Protection */}
          <section style={{ marginBottom: '2.25rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, fontStyle: 'italic', color: '#0A1C3E', marginBottom: '0.75rem' }}>
              8. Data Security and Protection
            </h2>
            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '0.75rem' }}>
              We take reasonable technical and organizational measures to protect personal information against unauthorized access, misuse, alteration, disclosure, loss, or destruction. Depending on our infrastructure and operational requirements, these measures may include:
            </p>
            <ul style={{ margin: 0, paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.925rem', color: '#334155', fontStyle: 'italic', lineHeight: 1.6 }}>
              <li>Secure HTTPS communication.</li>
              <li>Access restrictions and role-based permissions.</li>
              <li>Password protection and authentication controls.</li>
              <li>Secure database and server configurations.</li>
              <li>Regular software maintenance and security assessments.</li>
              <li>Appropriate backup and recovery procedures.</li>
              <li>Restricted access to confidential client information.</li>
            </ul>
            <p style={{ marginTop: '0.75rem', fontSize: '0.925rem', color: '#334155', fontStyle: 'italic', lineHeight: 1.6 }}>
              Although we take reasonable steps to safeguard personal information, no internet-based system or electronic storage method can guarantee absolute security.
            </p>
          </section>

          <div style={{ borderTop: '1px solid #F1F5F9', margin: '1.75rem 0' }} />

          {/* Section 9: Data Retention and Deletion */}
          <section style={{ marginBottom: '2.25rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, fontStyle: 'italic', color: '#0A1C3E', marginBottom: '0.75rem' }}>
              9. Data Retention and Deletion
            </h2>
            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '0.85rem' }}>
              We retain personal information only for as long as reasonably necessary to fulfil the purposes for which it was collected, provide requested services, maintain appropriate business records, and comply with applicable legal obligations.
            </p>
            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '0.85rem' }}>
              When personal information is no longer required, we take reasonable steps to delete or securely dispose of it, subject to applicable legal and regulatory retention requirements.
            </p>
            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, fontStyle: 'italic' }}>
              Clients may request access, correction, updating, or deletion of their personal information by contacting our Privacy Desk. We will review such requests and respond in accordance with applicable laws. Certain information may need to be retained where legally required.
            </p>
          </section>

          <div style={{ borderTop: '1px solid #F1F5F9', margin: '1.75rem 0' }} />

          {/* Section 10: Your Privacy Rights */}
          <section style={{ marginBottom: '2.25rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, fontStyle: 'italic', color: '#0A1C3E', marginBottom: '0.75rem' }}>
              10. Your Privacy Rights
            </h2>
            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '0.75rem' }}>
              Subject to applicable law, you may have the right to:
            </p>
            <ul style={{ margin: 0, paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.925rem', color: '#334155', fontStyle: 'italic', lineHeight: 1.6 }}>
              <li>Request information about the personal data we process.</li>
              <li>Request correction or updating of inaccurate information.</li>
              <li>Request erasure of personal data where legally permissible.</li>
              <li>Withdraw previously provided consent.</li>
              <li>Raise a grievance concerning the processing of your personal data.</li>
              <li>Exercise any other rights available under applicable data protection laws.</li>
            </ul>
            <p style={{ marginTop: '0.75rem', fontSize: '0.925rem', color: '#334155', fontStyle: 'italic', lineHeight: 1.6 }}>
              To exercise these rights, please contact us using the details provided in the Contact and Grievance section below.
            </p>
          </section>

          <div style={{ borderTop: '1px solid #F1F5F9', margin: '1.75rem 0' }} />

          {/* Section 11: Third-Party Websites */}
          <section style={{ marginBottom: '2.25rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, fontStyle: 'italic', color: '#0A1C3E', marginBottom: '0.75rem' }}>
              11. Third-Party Websites and External Links
            </h2>
            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '0.85rem' }}>
              Our website may contain links to third-party websites, developer portals, property resources, payment platforms, or other external services. These external websites operate independently and may have their own privacy policies and terms of use.
            </p>
            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, fontStyle: 'italic' }}>
              Keystone Realty Advisor does not control the privacy practices, security arrangements, or content of third-party websites. Visitors are encouraged to review the applicable privacy policies before submitting personal information to such platforms.
            </p>
          </section>

          <div style={{ borderTop: '1px solid #F1F5F9', margin: '1.75rem 0' }} />

          {/* Section 12: Property Information Disclaimer */}
          <section style={{ marginBottom: '2.25rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, fontStyle: 'italic', color: '#0A1C3E', marginBottom: '0.75rem' }}>
              12. Property Information Disclaimer
            </h2>
            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '0.85rem' }}>
              Property information, photographs, prices, availability, specifications, amenities, floor plans, and project details may be obtained from property owners, developers, builders, authorized representatives, or other relevant sources.
            </p>
            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '0.85rem' }}>
              Although we make reasonable efforts to provide accurate and updated information, property details and availability may change without prior notice.
            </p>
            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, fontStyle: 'italic' }}>
              Clients are encouraged to independently verify property ownership, title documents, approvals, RERA registration where applicable, encumbrances, pricing, and other relevant documentation before making any financial or legal commitment. Keystone Realty Advisor does not replace independent legal, financial, or technical due diligence.
            </p>
          </section>

          <div style={{ borderTop: '1px solid #F1F5F9', margin: '1.75rem 0' }} />

          {/* Section 13: Children's Privacy */}
          <section style={{ marginBottom: '2.25rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, fontStyle: 'italic', color: '#0A1C3E', marginBottom: '0.75rem' }}>
              13. Children&apos;s Privacy
            </h2>
            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '0.85rem' }}>
              Our website and real estate advisory services are primarily intended for adults. We do not knowingly collect personal information from children in circumstances where such collection is prohibited by applicable law.
            </p>
            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, fontStyle: 'italic' }}>
              If we become aware that personal information has been collected in violation of applicable requirements, we will take appropriate steps to address the matter.
            </p>
          </section>

          <div style={{ borderTop: '1px solid #F1F5F9', margin: '1.75rem 0' }} />

          {/* Section 14: Changes to Privacy Policy */}
          <section style={{ marginBottom: '2.25rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, fontStyle: 'italic', color: '#0A1C3E', marginBottom: '0.75rem' }}>
              14. Changes to This Privacy Policy
            </h2>
            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '0.85rem' }}>
              Keystone Realty Advisor reserves the right to update or modify this Privacy Policy from time to time to reflect changes in our business practices, technology, applicable laws, or regulatory requirements.
            </p>
            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, fontStyle: 'italic' }}>
              Any updated version will be published on our website with a revised Effective Date. Visitors are encouraged to review this page periodically to remain informed about our privacy practices.
            </p>
          </section>

          <div style={{ borderTop: '1px solid #F1F5F9', margin: '1.75rem 0' }} />

          {/* Section 15: Contact and Grievance Redressal */}
          <section style={{ marginBottom: '2.25rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, fontStyle: 'italic', color: '#0A1C3E', marginBottom: '0.75rem' }}>
              15. Contact and Grievance Redressal
            </h2>
            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '1rem' }}>
              For privacy-related questions, personal data requests, consent withdrawal, or complaints concerning the processing of personal information, you may contact:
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
              <div><strong>Keystone Realty Advisor – Privacy &amp; Grievance Desk</strong></div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Mail size={15} color="#0078DB" />
                <span>Privacy Email: <a href="mailto:keystonexhelpdesk@gmail.com" style={{ color: '#0078DB', textDecoration: 'underline', fontWeight: 600 }}>keystonexhelpdesk@gmail.com</a></span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Phone size={15} color="#0078DB" />
                <span>Advisory Desk: <a href="tel:+919911956274" style={{ color: '#0078DB', textDecoration: 'none', fontWeight: 600 }}>+91 9911956274</a></span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Phone size={15} color="#0078DB" />
                <span>Corporate Desk: <a href="tel:+911145636766" style={{ color: '#0078DB', textDecoration: 'none', fontWeight: 600 }}>+91 1145636766</a></span>
              </div>
            </div>
          </section>

          <div style={{ borderTop: '1px solid #F1F5F9', margin: '1.75rem 0' }} />

          {/* Section 16: Governing Law and Jurisdiction */}
          <section>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, fontStyle: 'italic', color: '#0A1C3E', marginBottom: '0.75rem' }}>
              16. Governing Law and Jurisdiction
            </h2>
            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '0.85rem' }}>
              This Privacy Policy shall be governed by the laws of India. Any disputes arising in connection with this Policy shall be subject to the jurisdiction of competent courts in India, subject to applicable laws.
            </p>
            <div style={{ marginTop: '1rem', padding: '1rem', backgroundColor: '#EDF5FD', border: '1px solid #DCEBFB', borderRadius: '4px', fontSize: '0.85rem', color: '#0A1C3E' }}>
              <strong>Keystone Realty Advisor</strong><br />
              Professional Real Estate Advisory | Residential &amp; Commercial Property Consulting<br />
              Website: <a href="https://keystonerealtyadvisor.com/" style={{ color: '#0078DB', textDecoration: 'underline' }}>https://keystonerealtyadvisor.com/</a><br />
              Email: <a href="mailto:keystonexhelpdesk@gmail.com" style={{ color: '#0078DB', textDecoration: 'underline' }}>keystonexhelpdesk@gmail.com</a>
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
