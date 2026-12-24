import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Heart } from 'lucide-react';
import Modal from '../common/Modal';
import { formatPrice } from '../../utils/formatters';
import { favoriteService } from '../../services/favoriteService';
import { enquiryService } from '../../services/enquiryService';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';
import { getPropertySlug } from '../../utils/slugify';
import NoImagePlaceholder from '../common/NoImagePlaceholder';

export default function PropertyCard({ property, onFavoriteToggle }) {
  const { user, isAuthenticated } = useAuth();
  const { success, error, info } = useToast();
  const [isFavorite, setIsFavorite] = useState(property.isFavorite || false);
  const [loadingFav, setLoadingFav] = useState(false);

  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [submittingEnquiry, setSubmittingEnquiry] = useState(false);
  const [enquiryForm, setEnquiryForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    email: user?.email || '',
    message: `I am interested in "${property.title}". Please connect me with the advisory desk for pricing details, floor layout, and site visit.`,
  });

  const propertySlug = getPropertySlug(property);
  const propertyUrl = `/properties/${propertySlug}`;

  const [imgFailed, setImgFailed] = useState(false);
  const imageSource =
    property.primaryImageUrl ||
    property.imageUrl ||
    property.coverImageUrl ||
    property.images?.[0]?.imagePath ||
    property.images?.[0]?.imageUrl ||
    property.images?.[0]?.url ||
    '';

  const handleFavoriteClick = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      info('Please log in to save properties to your favorites.');
      return;
    }

    setLoadingFav(true);
    try {
      if (isFavorite) {
        await favoriteService.removeFavorite(property.id);
        setIsFavorite(false);
        success('Property removed from favorites');
      } else {
        await favoriteService.addFavorite(property.id);
        setIsFavorite(true);
        success('Property saved to favorites');
      }
      if (onFavoriteToggle) {
        onFavoriteToggle(property.id, !isFavorite);
      }
    } catch (err) {
      console.error('Error toggling favorite:', err);
    } finally {
      setLoadingFav(false);
    }
  };

  const handleEnquirySubmit = async (e) => {
    e.preventDefault();
    setSubmittingEnquiry(true);
    try {
      await enquiryService.submitEnquiry({
        name: enquiryForm.name,
        phone: enquiryForm.phone,
        email: enquiryForm.email,
        message: enquiryForm.message,
        propertyId: property.id,
      });
      success('Inquiry submitted! Our advisory desk will contact you promptly.');
      setEnquiryModalOpen(false);
    } catch (err) {
      error(err?.message || err?.response?.data?.message || 'Failed to submit inquiry. Please call our desk at +91 1145636766.');
    } finally {
      setSubmittingEnquiry(false);
    }
  };

  // Status & Possession text
  let possessionText = property.possessionDate;
  if (!possessionText) {
    if (property.listingType === 'RENT') {
      possessionText = 'Available for Rent';
    } else if (property.status === 'UNDER_CONSTRUCTION') {
      possessionText = 'Under Construction';
    } else {
      possessionText = 'Ready to Move';
    }
  }

  // Subtitle e.g. "3 BHK Apartment in Sector 66, Gurgaon"
  const bhkPrefix = property.bedrooms ? `${property.bedrooms} BHK ` : '';
  const typeText = property.propertyType ? property.propertyType.replace(/_/g, ' ') : 'Apartment';
  const locationText = property.societyName
    ? `${property.societyName}, ${property.city || 'Gurgaon'}`
    : property.location
    ? property.location.includes(property.city)
      ? property.location
      : `${property.location}, ${property.city || 'Gurgaon'}`
    : property.city || 'Gurgaon';
  const subtitle = `${bhkPrefix}${typeText} in ${locationText}`;

  const priceText = formatPrice(property.price, property.listingType);

  return (
    <>
      <article className="kb-showcase-card">
        {/* Media Box */}
        <Link to={propertyUrl} className="kb-card-media-link" tabIndex="-1" aria-hidden="true">
          <div className="kb-card-media-wrapper">
            {imageSource && !imgFailed ? (
              <img
                src={imageSource}
                alt={property.title}
                loading="lazy"
                decoding="async"
                className="kb-card-img"
                onError={() => setImgFailed(true)}
              />
            ) : (
              <NoImagePlaceholder height="100%" />
            )}

            {/* Top-Left RERA / Verified Badge */}
            <div className="kb-card-rera-badge">
              <Check size={11} strokeWidth={3} />
              <span>{property.reraNumber ? 'RERA' : 'VERIFIED'}</span>
            </div>

            {/* Top-Right Favorite Button */}
            <button
              type="button"
              onClick={handleFavoriteClick}
              disabled={loadingFav}
              className={`kb-card-favorite-btn ${isFavorite ? 'favorited' : ''}`}
              aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            >
              <Heart size={16} fill={isFavorite ? '#F43F5E' : 'none'} stroke={isFavorite ? '#F43F5E' : '#FFFFFF'} />
            </button>

            {/* Bottom Possession / Availability Overlay */}
            <div className="kb-card-possession-banner">
              {possessionText}
            </div>
          </div>
        </Link>

        {/* Content Box */}
        <div className="kb-card-content">
          <h3 className="kb-card-title">
            <Link to={propertyUrl} className="kb-card-title-link">
              {property.title}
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
            <Link to={propertyUrl} className="kb-card-details-btn">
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
          title={`Inquire about ${property.title}`}
        >
          <form onSubmit={handleEnquirySubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ padding: '0.6rem 0.75rem', backgroundColor: '#F0F7FF', border: '1px solid #BAE6FD', borderRadius: '6px', fontSize: '0.85rem', color: '#0369A1' }}>
              <strong>{property.title}</strong> &bull; {priceText}
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" htmlFor={`prop-name-${property.id || propertySlug}`}>Your Full Name *</label>
              <input
                id={`prop-name-${property.id || propertySlug}`}
                type="text"
                required
                className="form-control"
                placeholder="e.g. Rahul Sharma"
                value={enquiryForm.name}
                onChange={(e) => setEnquiryForm({ ...enquiryForm, name: e.target.value })}
              />
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" htmlFor={`prop-phone-${property.id || propertySlug}`}>Phone / WhatsApp Number *</label>
              <input
                id={`prop-phone-${property.id || propertySlug}`}
                type="tel"
                required
                className="form-control"
                placeholder="e.g. +91 98765 43210"
                value={enquiryForm.phone}
                onChange={(e) => setEnquiryForm({ ...enquiryForm, phone: e.target.value })}
              />
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" htmlFor={`prop-email-${property.id || propertySlug}`}>Email Address (Optional)</label>
              <input
                id={`prop-email-${property.id || propertySlug}`}
                type="email"
                className="form-control"
                placeholder="e.g. rahul@example.com"
                value={enquiryForm.email}
                onChange={(e) => setEnquiryForm({ ...enquiryForm, email: e.target.value })}
              />
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" htmlFor={`prop-msg-${property.id || propertySlug}`}>Inquiry Requirements</label>
              <textarea
                id={`prop-msg-${property.id || propertySlug}`}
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
