import { X, MapPin, Clock, Package, ShieldAlert, Check } from 'lucide-react';
import { DietaryIndicator } from './DonationCard';
import './DonationDetailModal.css';

export default function DonationDetailModal({ donation, onClose, onClaim }) {
  if (!donation) return null;

  const isClaimed = donation.status === 'Claimed';
  const isUrgent = donation.status === 'Urgent Pickup';

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="detail-modal">
        <div className="detail-modal__media">
          <img src={donation.image} alt={donation.name} />
          <button
            type="button"
            className="detail-modal__close"
            onClick={onClose}
            aria-label="Close details"
          >
            <X size={18} />
          </button>
          <span className="detail-modal__id">{donation.id}</span>
        </div>

        <div className="detail-modal__body">
          <div className="detail-modal__top">
            <span className="detail-modal__category">{donation.category}</span>
            <DietaryIndicator dietary={donation.dietary} />
          </div>

          <h2 id="detail-modal-title" className="detail-modal__title">
            {donation.name}
          </h2>

          <p className="detail-modal__desc">{donation.description}</p>

          <div className="detail-modal__grid">
            <div className="detail-spec">
              <span className="detail-spec__label">
                <Package size={14} /> Quantity
              </span>
              <span className="detail-spec__value">{donation.quantity}</span>
            </div>

            <div className="detail-spec">
              <span className="detail-spec__label">
                <Clock size={14} /> Pickup deadline
              </span>
              <span
                className={`detail-spec__value ${
                  isUrgent ? 'detail-spec__value--urgent' : ''
                }`}
              >
                {donation.pickupDeadline}
              </span>
            </div>

            <div className="detail-spec detail-spec--full">
              <span className="detail-spec__label">
                <MapPin size={14} /> Donor & location
              </span>
              <span className="detail-spec__value">
                {donation.donorName} ({donation.donorType}) — {donation.location} ·{' '}
                {donation.distance}
              </span>
            </div>

            <div className="detail-spec">
              <span className="detail-spec__label">Packaging</span>
              <span className="detail-spec__value">{donation.packaging}</span>
            </div>

            <div className="detail-spec">
              <span className="detail-spec__label">
                <ShieldAlert size={14} /> Allergens
              </span>
              <span className="detail-spec__value">{donation.allergens}</span>
            </div>
          </div>

          <div className="detail-modal__footer">
            <span className="demo-pill">Demo Listing · Simulated Claim</span>

            <div className="detail-modal__actions">
              <button type="button" className="btn btn--secondary" onClick={onClose}>
                Close
              </button>
              <button
                type="button"
                className={`btn ${isClaimed ? 'btn--ghost' : 'btn--primary'}`}
                disabled={isClaimed}
                onClick={() => {
                  onClaim?.(donation.id);
                  onClose();
                }}
              >
                {isClaimed ? (
                  <>
                    <Check size={16} />
                    Already Claimed
                  </>
                ) : (
                  'Claim for NGO pickup'
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
