import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Building2, MapPin, Calendar, Layers, ShieldCheck, Search, ArrowRight, TrendingUp } from 'lucide-react';
import { getAllDevelopers } from '../../data/developersData';
import SEO from '../../components/common/SEO';
import Breadcrumbs from '../../components/common/Breadcrumbs';

export default function DevelopersListPage() {
  const developers = useMemo(() => getAllDevelopers(), []);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDevelopers = useMemo(() => {
    if (!searchTerm.trim()) return developers;
    const q = searchTerm.toLowerCase();
    return developers.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.shortName?.toLowerCase().includes(q) ||
        d.headquarters?.toLowerCase().includes(q) ||
        (d.operatingCorridors && d.operatingCorridors.some((c) => c.toLowerCase().includes(q)))
    );
  }, [developers, searchTerm]);

  return (
    <div style={{ backgroundColor: 'var(--bg-secondary)', minHeight: 'calc(100vh - var(--header-height))', padding: '2.5rem 0 5rem' }}>
      <SEO
        title="Top Real Estate Developers & Builders | Keystone Realty"
        description="Explore top tier-1 real estate developers in Delhi NCR including Signature Global, Conscient, DLF, Godrej, Elan and M3M. Verified track records, RERA approvals, and complete project portfolios."
        canonicalUrl="/developers"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Developers', path: '/developers' },
        ]}
      />

      <div className="container" style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 1.5rem' }}>
        {/* Breadcrumbs */}
        <Breadcrumbs items={[{ label: 'Developers' }]} />

        {/* Semantic SEO Heading */}
        <h1 className="sr-only">Top Real Estate Developers in Delhi NCR</h1>

        {/* Search Bar */}
        <div style={{ maxWidth: '480px', marginBottom: '2.5rem', position: 'relative' }}>
          <Search
            size={18}
            color="var(--color-light-400)"
            style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
          />
          <input
            type="text"
            className="form-control"
            placeholder="Search by developer name, location, or corridor..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ paddingLeft: '42px', height: '46px', borderRadius: '8px', backgroundColor: '#FFFFFF' }}
          />
        </div>

        {/* Developers Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '1.75rem' }}>
          {filteredDevelopers.map((dev) => {
            const devLink = `/developers/${dev.slug}`;
            const projectCount = dev.projects ? dev.projects.length : 0;

            return (
              <div
                key={dev.id}
                className="card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  padding: '1.75rem',
                  backgroundColor: '#FFFFFF',
                  borderRadius: '12px',
                  border: '1px solid var(--border-color)',
                  boxShadow: 'var(--shadow-sm)',
                  transition: 'transform 200ms ease, box-shadow 200ms ease',
                }}
              >
                {/* Top: Logo & Stock Ticker */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                  <div
                    style={{
                      padding: '6px 12px',
                      backgroundColor: '#FFFFFF',
                      borderRadius: '6px',
                      border: '1px solid #E2E8F0',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      height: '38px',
                    }}
                  >
                    <img
                      src={dev.logo}
                      alt={dev.name}
                      style={{ height: '24px', width: 'auto', maxWidth: '100px', objectFit: 'contain' }}
                    />
                  </div>

                  {dev.stockTicker ? (
                    <span
                      style={{
                        fontSize: '0.6875rem',
                        padding: '3px 8px',
                        backgroundColor: 'rgba(16, 185, 129, 0.1)',
                        border: '1px solid rgba(16, 185, 129, 0.3)',
                        borderRadius: '4px',
                        color: '#10B981',
                        fontWeight: 600,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      <TrendingUp size={11} />
                      <span>Public Listed</span>
                    </span>
                  ) : (
                    <span
                      style={{
                        fontSize: '0.6875rem',
                        padding: '3px 8px',
                        backgroundColor: 'var(--bg-secondary)',
                        border: '1px solid var(--border-color)',
                        borderRadius: '4px',
                        color: 'var(--text-secondary)',
                        fontWeight: 500,
                      }}
                    >
                      Est. {dev.established}
                    </span>
                  )}
                </div>

                {/* Developer Name & Tagline */}
                <h2 style={{ fontSize: '1.25rem', fontWeight: 700, margin: '0 0 0.35rem 0' }}>
                  <Link to={devLink} style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>
                    {dev.name}
                  </Link>
                </h2>

                <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', margin: '0 0 1.25rem 0', lineHeight: 1.5, flex: 1 }}>
                  {dev.tagline}
                </p>

                {/* Quick Stats Grid */}
                {dev.stats && (
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(3, 1fr)',
                      gap: '0.75rem',
                      padding: '0.875rem',
                      backgroundColor: 'var(--bg-secondary)',
                      borderRadius: '8px',
                      border: '1px solid var(--border-color)',
                      marginBottom: '1.25rem',
                      textAlign: 'center',
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--color-gold-600)' }}>
                        {dev.stats.totalProjects}
                      </div>
                      <div style={{ fontSize: '0.6875rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                        Projects
                      </div>
                    </div>
                    <div>
                      <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                        {dev.stats.deliveredHomes}
                      </div>
                      <div style={{ fontSize: '0.6875rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                        Delivered
                      </div>
                    </div>
                    <div>
                      <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                        {dev.stats.deliveredArea}
                      </div>
                      <div style={{ fontSize: '0.6875rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                        Area
                      </div>
                    </div>
                  </div>
                )}

                {/* Bottom Action */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--border-color)', paddingTop: '0.875rem' }}>
                  <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                    <strong>{projectCount}</strong> {projectCount === 1 ? 'Project Listed' : 'Projects Listed'}
                  </span>

                  <Link
                    to={devLink}
                    className="btn btn-primary"
                    style={{ padding: '0.4rem 0.875rem', fontSize: '0.8125rem', gap: '5px' }}
                  >
                    <span>View Portfolio</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
