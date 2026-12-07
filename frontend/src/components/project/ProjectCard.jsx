import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Check } from 'lucide-react';
import Modal from '../common/Modal';
import { getProjectSlug } from '../../utils/slugify';
import { formatPriceRange as formatPrice } from '../../utils/formatters';
import { enquiryService } from '../../services/enquiryService';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';

export default function ProjectCard({ project }) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { success, error } = useToast();

  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [submittingEnquiry, setSubmittingEnquiry] = useState(false);
  const [enquiryForm, setEnquiryForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    email: user?.email || '',
    message: `I am interested in ${project.name}. Please share official floor plans, price sheet, and site inspection details.`,
  });

  const projectSlug = getProjectSlug(project);
  const projectUrl = `/projects/${projectSlug}`;

  const coverSrc =
    project.coverImageUrl ||
    project.imageUrl ||
    project.galleryImages?.[0]?.imageUrl ||
    project.galleryImages?.[0]?.url ||
    project.images?.[0]?.imageUrl ||
    project.images?.[0]?.imagePath ||
    'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80';

  // Possession banner text
  let possessionText = project.possessionDate;
  if (!possessionText) {
    if (project.status === 'READY_TO_MOVE' || project.status === 'COMPLETED' || project.status === 'DELIVERED') {
      possessionText = 'Ready to Move';
    } else if (project.status === 'UNDER_CONSTRUCTION') {
      possessionText = 'Under Construction';
    } else {
      possessionText = 'Possession on Request';
    }
  }

  // Subtitle e.g. "Luxury Residences in Sector 66, Golf Course ..."
  const typeLabel =
    project.propertyTypeLabel ||
    (project.projectType ? project.projectType.replace(/_/g, ' ') : 'Luxury Residences');
  const locationLabel = project.locality
    ? `${project.locality}, ${project.city || 'Gurgaon'}`
    : project.city || 'Gurgaon';
  const subtitle = `${typeLabel} in ${locationLabel}`;

  const priceText = formatPrice(project.minPrice, project.maxPrice, project.priceType);

  const handleEnquirySubmit = async (e) => {
    e.preventDefault();
    setSubmittingEnquiry(true);
    try {
      await enquiryService.submitEnquiry({
        name: enquiryForm.name,
        phone: enquiryForm.phone,
        email: enquiryForm.email,
        message: enquiryForm.message,
        projectId: project.id,
      });
      success('Inquiry submitted! Our advisory desk will contact you promptly.');
      setEnquiryModalOpen(false);
    } catch (err) {
      error(err?.message || err?.response?.data?.message || 'Failed to submit inquiry. Please call our desk at +91 1145636766.');
    } finally {
      setSubmittingEnquiry(false);
    }
  };

  return (
    <>
      <article className="kb-showcase-card">
        {/* Media Box */}
        <Link to={projectUrl} className="kb-card-media-link" tabIndex="-1" aria-hidden="true">
          <div className="kb-card-media-wrapper">
            <img
              src={coverSrc}
              alt={project.name}
              loading="lazy"
              decoding="async"
              className="kb-card-img"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80';
              }}
            />

            {/* Top-Left RERA Badge */}
            <div className="kb-card-rera-badge">
              <Check size={11} strokeWidth={3} />
              <span>RERA</span>
            </div>

            {/* Bottom Possession Overlay */}
            <div className="kb-card-possession-banner">
              {possessionText}
            </div>
          </div>
        </Link>

        {/* Content Box */}
        <div className="kb-card-content">
          <h3 className="kb-card-title">
            <Link to={projectUrl} className="kb-card-title-link">
              {project.name}
            </Link>
          </h3>

          <p className="kb-card-sub" title={subtitle}>
            {subtitle}
          </p>

          <div className="kb-card-price">
            {priceText}
          </div>

          {/* Action Buttons: Inquire Now & View Details */}
          <div className="kb-card-actions">
            <button
              type="button"
              onClick={() => setEnquiryModalOpen(true)}
              className="kb-card-inquire-btn"
            >
              Inquire Now
            </button>
            <Link to={projectUrl} className="kb-card-details-btn">
              View Details
            </Link>
          </div>
        </div>
      </article>

      {/* Quick Enquiry Modal */}
      {enquiryModalOpen && (
        <Modal
          isOpen={enquiryModalOpen}
          onClose={() => setEnquiryModalOpen(false)}
          title={`Inquire about ${project.name}`}
        >
          <form onSubmit={handleEnquirySubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ padding: '0.6rem 0.75rem', backgroundColor: '#F0F7FF', border: '1px solid #BAE6FD', borderRadius: '6px', fontSize: '0.85rem', color: '#0369A1' }}>
              <strong>{project.name}</strong> &bull; {priceText}
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" htmlFor={`proj-name-${project.id || projectSlug}`}>Your Full Name *</label>
              <input
                id={`proj-name-${project.id || projectSlug}`}
                type="text"
                required
                className="form-control"
                placeholder="e.g. Rahul Sharma"
                value={enquiryForm.name}
                onChange={(e) => setEnquiryForm({ ...enquiryForm, name: e.target.value })}
              />
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" htmlFor={`proj-phone-${project.id || projectSlug}`}>Phone / WhatsApp Number *</label>
              <input
                id={`proj-phone-${project.id || projectSlug}`}
                type="tel"
                required
                className="form-control"
                placeholder="e.g. +91 98765 43210"
                value={enquiryForm.phone}
                onChange={(e) => setEnquiryForm({ ...enquiryForm, phone: e.target.value })}
              />
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" htmlFor={`proj-email-${project.id || projectSlug}`}>Email Address (Optional)</label>
              <input
                id={`proj-email-${project.id || projectSlug}`}
                type="email"
                className="form-control"
                placeholder="e.g. rahul@example.com"
                value={enquiryForm.email}
                onChange={(e) => setEnquiryForm({ ...enquiryForm, email: e.target.value })}
              />
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" htmlFor={`proj-msg-${project.id || projectSlug}`}>Inquiry Requirements</label>
              <textarea
                id={`proj-msg-${project.id || projectSlug}`}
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
      )}
    </>
  );
}
