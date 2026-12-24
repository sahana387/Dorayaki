import { MapPin, Clock, Check } from 'lucide-react';
import './DonationCard.css';

export function DietaryIndicator({ dietary }) {
  const normalized = dietary?.toLowerCase() || 'vegetarian';
  const isNonVeg = normalized.includes('non');
  const isVegan = normalized === 'vegan';

  return (
    <span className="dietary-mark" title={dietary}>
      <span
        className={`dietary-mark__box ${
          isNonVeg ? 'dietary-mark__box--nonveg' : 'dietary-mark__box--veg'
        }`}
        aria-hidden="true"
      >
        <span className="dietary-mark__dot" />
      </span>
      <span>{isVegan ? 'Vegan' : isNonVeg ? 'Non-Veg' : 'Veg'}</span>
    </span>
  );
}

export default function DonationCard({ donation, onSelect, onClaim }) {
  const isClaimed =
    donation.status === 'Claimed' || donation.status === 'Completed';
  const isUrgent = donation.status === 'Urgent Pickup';

  return (
    <article
      className={`listing-item ${isClaimed ? 'listing-item--claimed' : ''}`}
    >
      <div
        className="listing-item__media"
        onClick={() => onSelect?.(donation)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect?.(donation);
          }
        }}
      >
        <img
          src={donation.image}
          alt={donation.name}
          className="listing-item__img"
          loading="lazy"
        />
      </div>

      <div className="listing-item__body">
        <div className="listing-item__eyebrow">
          <span>
            {donation.category} · <DietaryIndicator dietary={donation.dietary} />
          </span>
          <span
            className={`listing-item__status ${
              isUrgent
                ? 'listing-item__status--urgent'
                : isClaimed
                ? 'listing-item__status--claimed'
                : ''
            }`}
          >
            {donation.status}
          </span>
        </div>

        <h3
          className="listing-item__title"
          onClick={() => onSelect?.(donation)}
        >
          {donation.name}
        </h3>

        <div className="listing-item__primary-meta">
          <span className="listing-item__qty">{donation.quantity}</span>
          <span className="listing-item__sep" aria-hidden="true">
            ·
          </span>
          <span
            className={`listing-item__deadline ${
              isUrgent ? 'listing-item__deadline--urgent' : ''
            }`}
          >
            <Clock size={13} />
            Collect by {donation.pickupDeadline}
          </span>
        </div>

        <div className="listing-item__donor">
          <MapPin size={13} />
          <span>
            {donation.donorName} — {donation.location}
          </span>
        </div>

        <div className="listing-item__actions">
          <button
            type="button"
            className="listing-item__details-btn"
            onClick={() => onSelect?.(donation)}
          >
            Details
          </button>

          {onClaim && (
            <button
              type="button"
              className={`btn btn--sm ${
                isClaimed ? 'btn--ghost' : 'btn--primary'
              }`}
              disabled={isClaimed}
              onClick={() => onClaim(donation.id)}
            >
              {isClaimed ? (
                <>
                  <Check size={14} />
                  Claimed
                </>
              ) : (
                'Claim batch'
              )}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
