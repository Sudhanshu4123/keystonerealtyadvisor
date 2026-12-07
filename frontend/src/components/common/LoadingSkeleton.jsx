import React from 'react';

export default function LoadingSkeleton({ width = '100%', height = '20px', borderRadius = '4px', style = {} }) {
  return (
    <div
      className="skeleton"
      style={{
        width,
        height,
        borderRadius,
        ...style,
      }}
    />
  );
}

export function PropertyCardSkeleton() {
  return (
    <div className="kb-showcase-card" style={{ height: '380px' }}>
      <div className="skeleton" style={{ height: '200px', width: '100%', borderRadius: '0' }} />
      <div style={{ padding: '0.9rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
        <div className="skeleton" style={{ height: '20px', width: '75%', borderRadius: '4px' }} />
        <div className="skeleton" style={{ height: '14px', width: '55%', borderRadius: '4px' }} />
        <div className="skeleton" style={{ height: '22px', width: '40%', marginTop: '0.25rem', borderRadius: '4px' }} />
        <div style={{ marginTop: 'auto', display: 'flex', gap: '0.5rem', paddingTop: '0.65rem', borderTop: '1px solid #F1F5F9' }}>
          <div className="skeleton" style={{ height: '34px', flex: 1, borderRadius: '4px' }} />
          <div className="skeleton" style={{ height: '34px', flex: 1, borderRadius: '4px' }} />
        </div>
      </div>
    </div>
  );
}

export function ProjectCardSkeleton() {
  return (
    <div className="kb-showcase-card" style={{ height: '380px' }}>
      <div className="skeleton" style={{ height: '200px', width: '100%', borderRadius: '0' }} />
      <div style={{ padding: '0.9rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
        <div className="skeleton" style={{ height: '20px', width: '75%', borderRadius: '4px' }} />
        <div className="skeleton" style={{ height: '14px', width: '55%', borderRadius: '4px' }} />
        <div className="skeleton" style={{ height: '22px', width: '40%', marginTop: '0.25rem', borderRadius: '4px' }} />
        <div style={{ marginTop: 'auto', display: 'flex', gap: '0.5rem', paddingTop: '0.65rem', borderTop: '1px solid #F1F5F9' }}>
          <div className="skeleton" style={{ height: '34px', flex: 1, borderRadius: '4px' }} />
          <div className="skeleton" style={{ height: '34px', flex: 1, borderRadius: '4px' }} />
        </div>
      </div>
    </div>
  );
}

export function TableRowSkeleton({ columns = 5 }) {
  return (
    <tr>
      {Array.from({ length: columns }).map((_, idx) => (
        <td key={idx}>
          <div className="skeleton" style={{ height: '18px', width: '80%' }} />
        </td>
      ))}
    </tr>
  );
}
