import { MapPin, Clock, Package, ArrowUpRight, Check } from 'lucide-react';
import './DonationCard.css';

export function DietaryIndicator({ dietary }) {
  const normalized = dietary?.toLowerCase() || 'vegetarian';
  const isNonVeg = normalized.includes('non');
  const isVegan = normalized === 'vegan';

  return (
    <span className="dietary-badge" title={dietary}>
      <span
        className={`dietary-badge__box ${
          isNonVeg ? 'dietary-badge__box--nonveg' : 'dietary-badge__box--veg'
        }`}
        aria-hidden="true"
      >
        <span className="dietary-badge__dot" />
      </span>
      <span>{isVegan ? 'Vegan' : isNonVeg ? 'Non-Veg' : 'Veg'}</span>
    </span>
  );
}

export default function DonationCard({
  donation,
  onSelect,
  onClaim,
  compact = false,
}) {
  const isClaimed = donation.status === 'Claimed';
  const isUrgent = donation.status === 'Urgent Pickup';

  return (
    <article
      className={`donation-card ${isClaimed ? 'donation-card--claimed' : ''}`}
    >
      <div
        className="donation-card__media"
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
          className="donation-card__img"
          loading="lazy"
        />
        <span className="donation-card__id">{donation.id}</span>
        <span
          className={`donation-card__status ${
            isUrgent
              ? 'donation-card__status--urgent'
              : isClaimed
              ? 'donation-card__status--claimed'
              : 'donation-card__status--available'
          }`}
        >
          {donation.status}
        </span>
      </div>

      <div className="donation-card__body">
        <div className="donation-card__meta-top">
          <span className="donation-card__category">{donation.category}</span>
          <DietaryIndicator dietary={donation.dietary} />
        </div>

        <h3
          className="donation-card__title"
          onClick={() => onSelect?.(donation)}
        >
          {donation.name}
        </h3>

        {!compact && (
          <p className="donation-card__desc">{donation.description}</p>
        )}

        <dl className="donation-card__specs">
          <div className="donation-card__spec">
            <dt>
              <Package size={14} />
              <span className="sr-only">Quantity</span>
            </dt>
            <dd>{donation.quantity}</dd>
          </div>
          <div className="donation-card__spec">
            <dt>
              <MapPin size={14} />
              <span className="sr-only">Pickup location</span>
            </dt>
            <dd>
              {donation.donorName} · {donation.location}
            </dd>
          </div>
          <div
            className={`donation-card__spec ${
              isUrgent ? 'donation-card__spec--urgent' : ''
            }`}
          >
            <dt>
              <Clock size={14} />
              <span className="sr-only">Pickup deadline</span>
            </dt>
            <dd>Pickup by {donation.pickupDeadline}</dd>
          </div>
        </dl>

        <div className="donation-card__footer">
          <button
            type="button"
            className="btn btn--secondary btn--sm"
            onClick={() => onSelect?.(donation)}
          >
            Details
            <ArrowUpRight size={14} />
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
