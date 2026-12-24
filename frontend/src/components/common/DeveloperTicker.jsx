import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2 } from 'lucide-react';
import developerService from '../../services/developerService';

// Official Developer Brand Logo Badge Component
const DeveloperLogo = ({ name, logoUrl }) => {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '32px',
        padding: '2px 8px',
        backgroundColor: '#FFFFFF',
        borderRadius: '6px',
        border: '1px solid #E2E8F0',
        boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
        flexShrink: 0,
        transition: 'all 0.2s ease',
      }}
    >
      {logoUrl ? (
        <img
          src={logoUrl}
          alt={`${name} Official Logo`}
          width="80"
          height="22"
          loading="lazy"
          decoding="async"
          style={{
            height: '22px',
            width: 'auto',
            maxWidth: '100px',
            objectFit: 'contain',
            display: 'block',
          }}
        />
      ) : (
        <Building2 size={16} color="var(--color-gold-600)" />
      )}
    </div>
  );
};

export default function DeveloperTicker() {
  const [developers, setDevelopers] = useState([]);

  useEffect(() => {
    let active = true;
    developerService.getAllDevelopers()
      .then((list) => {
        if (active && Array.isArray(list)) setDevelopers(list);
      })
      .catch(() => {
        if (active) setDevelopers([]);
      });
    return () => { active = false; };
  }, []);

  if (developers.length === 0) return null;

  return (
    <section 
      aria-label="Top Developer Projects Portfolio" 
      className="dev-ticker-wrapper"
    >
      {/* Scrolling Track Container */}
      <div className="dev-ticker-track-container">
        <div className="dev-ticker-track">
          {/* First loop of items */}
          {developers.map((dev, index) => (
            <Link
              key={`dev-1-${dev.id || index}`}
              to={`/developers/${dev.slug}`}
              className="dev-ticker-item"
              title={`Explore ${dev.name} Projects`}
            >
              <DeveloperLogo logoUrl={dev.logoUrl || dev.logo} name={dev.name} />
              <span>{dev.name}</span>
              <span className="dev-dot" />
            </Link>
          ))}

          {/* Duplicate loop for seamless infinite loop */}
          {developers.map((dev, index) => (
            <Link
              key={`dev-2-${dev.id || index}`}
              to={`/developers/${dev.slug}`}
              className="dev-ticker-item"
              title={`Explore ${dev.name} Projects`}
            >
              <DeveloperLogo logoUrl={dev.logoUrl || dev.logo} name={dev.name} />
              <span>{dev.name}</span>
              <span className="dev-dot" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

