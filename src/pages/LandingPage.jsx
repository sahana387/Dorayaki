import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Plus, Clock, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IMPACT_STATS } from '../data/donations';
import DonationDetailModal from '../components/DonationDetailModal';
import './LandingPage.css';

const STEPS = [
  {
    num: '01',
    title: 'Log surplus in two minutes',
    detail: 'For restaurants, canteens & events',
    text: 'Post extra trays, serving counts, dietary notes, and a safe collection deadline before service ends.',
  },
  {
    num: '02',
    title: 'Verified NGOs claim nearby',
    detail: 'For community kitchens & shelters',
    text: 'Local organisations see real-time batches within a few kilometres and reserve what fits their evening meal.',
  },
  {
    num: '03',
    title: 'Tracked handoff to the table',
    detail: 'For volunteer couriers & NGO vans',
    text: 'A nearby courier collects the sealed batch and confirms delivery while the food is still fresh.',
  },
];

export default function LandingPage() {
  const { donations, claimDonation, setIsShareModalOpen } = useApp();
  const [selectedDonation, setSelectedDonation] = useState(null);

  const featured = donations[0];
  const secondary = donations.slice(1, 3);

  return (
    <div className="landing">
      {/* HERO — Asymmetric Japanese Editorial Composition */}
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__content">
            <span className="kicker">
              <span className="kicker__dot kicker__dot--red" />
              Good food finds a way
            </span>

            <h1 className="hero__title">
              Good food deserves another destination.
            </h1>

            <p className="hero__subtitle">
              Every day, good food goes uneaten while someone nearby could use a
              meal. Dorayaki connects kitchens with community organisations to
              bridge that last mile.
            </p>

            <div className="hero__actions">
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => setIsShareModalOpen(true)}
              >
                <Plus size={15} strokeWidth={2.2} />
                Share surplus food
              </button>
              <Link to="/explore" className="btn btn--secondary">
                Find available food
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <div className="hero__composition">
            <div className="hero__paper-back" aria-hidden="true" />
            <figure className="hero__photo-frame">
              <img
                src="/images/food-bento.jpg"
                alt="Freshly packed bento meal boxes prepared for community redistribution"
                className="hero__photo"
              />
            </figure>

            {/* Subtle 4D-pocket stationery dispatch ticket */}
            {featured && (
              <button
                type="button"
                className="dispatch-slip"
                onClick={() => setSelectedDonation(featured)}
              >
                <div className="dispatch-slip__notch" aria-hidden="true" />
                <div className="dispatch-slip__top">
                  <span className="dispatch-slip__code">
                    <span className="kicker__dot kicker__dot--red" />
                    ACTIVE DISPATCH · {featured.id}
                  </span>
                  <span className="dispatch-slip__qty">{featured.quantity}</span>
                </div>
                <div className="dispatch-slip__title">{featured.name}</div>
                <div className="dispatch-slip__meta">
                  <span>{featured.donorName}</span>
                  <span>Pickup by {featured.pickupDeadline}</span>
                </div>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* THE PROBLEM — Editorial Typographic Split */}
      <section className="section section--white section--bordered">
        <div className="container problem__grid">
          <div className="problem__lead">
            <span className="kicker">
              <span className="kicker__dot" />
              Why surplus goes uncollected
            </span>
            <h2 className="editorial-heading">
              Surplus food rarely fails on generosity. It fails on timing.
            </h2>
          </div>

          <div className="problem__rows">
            <div className="problem__row">
              <span className="problem__label">01 / Window</span>
              <p>
                Cooked meals stay safe for 60 to 120 minutes after service—too
                short for ad-hoc phone calls and spreadsheets.
              </p>
            </div>
            <div className="problem__row">
              <span className="problem__label">02 / Clarity</span>
              <p>
                Shelters need exact serving counts, dietary marks, and packaging
                details before sending a vehicle across town.
              </p>
            </div>
            <div className="problem__row">
              <span className="problem__label">03 / Last mile</span>
              <p>
                Even when a donor and NGO agree, a nearby volunteer courier is
                often all that is missing to complete the handoff.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS — Japanese Stationery Ledger */}
      <section id="how-it-works" className="section section--bordered">
        <div className="container">
          <div className="ledger-header">
            <span className="kicker">
              <span className="kicker__dot" />
              How Dorayaki Works
            </span>
            <h2 className="editorial-heading">
              Three quiet steps from kitchen counter to community table.
            </h2>
          </div>

          <div className="ledger">
            {STEPS.map((step) => (
              <div key={step.num} className="ledger__row">
                <span className="ledger__num">{step.num}</span>
                <div className="ledger__title-col">
                  <h3>{step.title}</h3>
                  <span className="ledger__detail">{step.detail}</span>
                </div>
                <p className="ledger__text">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LIVE SURPLUS PREVIEW — Asymmetric Featured + List */}
      <section className="section section--white section--bordered">
        <div className="container">
          <div className="preview-header">
            <div>
              <span className="kicker">
                <span className="kicker__dot kicker__dot--red" />
                Live Dispatch Board · Sample Listings
              </span>
              <h2 className="editorial-heading">Available food nearby</h2>
            </div>
            <Link to="/explore" className="preview-header__link">
              View all {donations.length} listings
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="preview-asymmetric">
            {featured && (
              <article
                className="featured-listing"
                onClick={() => setSelectedDonation(featured)}
              >
                <div className="featured-listing__media">
                  <img src={featured.image} alt={featured.name} />
                </div>
                <div className="featured-listing__body">
                  <div className="featured-listing__top">
                    <span className="featured-listing__cat">
                      {featured.category} · {featured.dietary}
                    </span>
                    <span className="featured-listing__status">
                      {featured.status}
                    </span>
                  </div>
                  <h3>{featured.name}</h3>
                  <p className="featured-listing__desc">{featured.description}</p>
                  <div className="featured-listing__meta">
                    <span>
                      <strong>{featured.quantity}</strong> · {featured.donorName}
                    </span>
                    <span>
                      <MapPin size={13} /> {featured.location}
                    </span>
                    <span className={featured.urgent ? 'text-urgent' : ''}>
                      <Clock size={13} /> Collect by {featured.pickupDeadline}
                    </span>
                  </div>
                </div>
              </article>
            )}

            <div className="secondary-listings">
              {secondary.map((item) => (
                <article
                  key={item.id}
                  className="compact-listing"
                  onClick={() => setSelectedDonation(item)}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="compact-listing__thumb"
                  />
                  <div className="compact-listing__info">
                    <div className="compact-listing__top">
                      <span className="compact-listing__cat">
                        {item.category}
                      </span>
                      <span
                        className={`compact-listing__deadline ${
                          item.urgent ? 'text-urgent' : ''
                        }`}
                      >
                        {item.pickupDeadline}
                      </span>
                    </div>
                    <h3>{item.name}</h3>
                    <p className="compact-listing__sub">
                      {item.quantity} · {item.donorName}
                    </p>
                    <span className="compact-listing__loc">
                      {item.location} ({item.distance})
                    </span>
                  </div>
                </article>
              ))}

              <div className="secondary-listings__cta">
                <p>
                  Looking for a specific dietary preference or pickup window?
                </p>
                <Link to="/explore" className="btn btn--secondary btn--sm">
                  Open full marketplace
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* IMPACT + PARTNER ANCHOR */}
      <section id="partners" className="section section--bordered">
        <div className="container anchor-grid">
          <div className="anchor-stats">
            <div className="anchor-stats__top">
              <span className="kicker">
                <span className="kicker__dot" />
                Community Snapshot
              </span>
              <span className="anchor-stats__note">Sample / Demo Data</span>
            </div>

            <div className="anchor-stats__grid">
              {IMPACT_STATS.map((stat) => (
                <div key={stat.id} className="anchor-stat">
                  <span className="anchor-stat__val">{stat.value}</span>
                  <span className="anchor-stat__lbl">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="anchor-partner">
            <span className="kicker">
              <span className="kicker__dot kicker__dot--red" />
              Join the Network
            </span>
            <h2 className="editorial-heading">
              Partner with Dorayaki in your neighbourhood.
            </h2>
            <p className="anchor-partner__copy">
              Whether you manage a campus canteen, bakery, restaurant kitchen,
              or verified food recovery NGO, you can preview the full workflow
              right now.
            </p>
            <div className="anchor-partner__actions">
              <Link to="/auth?mode=register&role=donor" className="btn btn--navy">
                Register as Donor
              </Link>
              <Link to="/auth?mode=register&role=ngo" className="btn btn--secondary">
                Join as NGO
              </Link>
            </div>
          </div>
        </div>
      </section>

      <DonationDetailModal
        donation={selectedDonation}
        onClose={() => setSelectedDonation(null)}
        onClaim={claimDonation}
      />
    </div>
  );
}
