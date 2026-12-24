import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Plus,
  Search,
  Utensils,
  Building2,
  Truck,
  CheckCircle2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IMPACT_STATS } from '../data/donations';
import HeroPortalVisual from '../components/HeroPortalVisual';
import DonationCard from '../components/DonationCard';
import DonationDetailModal from '../components/DonationDetailModal';
import './LandingPage.css';

const STEPS = [
  {
    num: '01',
    icon: Utensils,
    title: 'Post surplus in two minutes',
    text: 'Restaurants, campus canteens, and event kitchens log extra trays, safe pickup deadlines, and dietary notes.',
  },
  {
    num: '02',
    icon: Building2,
    title: 'Verified NGOs reserve nearby',
    text: 'Local community kitchens and shelters browse live batches and claim what matches their evening meal capacity.',
  },
  {
    num: '03',
    icon: Truck,
    title: 'Tracked handoff to the table',
    text: 'Volunteer couriers or NGO vans collect the sealed batch and confirm delivery before food loses freshness.',
  },
];

export default function LandingPage() {
  const { donations, claimDonation, setIsShareModalOpen } = useApp();
  const [selectedDonation, setSelectedDonation] = useState(null);

  const previewDonations = donations.slice(0, 3);

  return (
    <div className="landing">
      {/* HERO */}
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__content">
            <span className="index-tag">
              <span className="index-tag__dot index-tag__dot--red" />
              Community Food Redistribution · Good food finds a way
            </span>

            <h1 className="hero__title">
              Good food deserves another destination.
            </h1>

            <p className="hero__subtitle">
              Every day, good food goes uneaten while someone nearby could use a
              meal. Dorayaki brings food donors and community organisations
              together to change that.
            </p>

            <div className="hero__actions">
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => setIsShareModalOpen(true)}
              >
                <Plus size={16} strokeWidth={2.4} />
                Share surplus food
              </button>
              <Link to="/explore" className="btn btn--secondary">
                <Search size={16} />
                Find available food
              </Link>
            </div>

            <div className="hero__footnote">
              <CheckCircle2 size={15} />
              <span>
                Built for restaurants, college canteens, event organisers, and
                verified NGOs.
              </span>
            </div>
          </div>

          <div className="hero__visual">
            <HeroPortalVisual />
          </div>
        </div>
      </section>

      {/* PROBLEM EXPLANATION — Editorial asymmetric layout */}
      <section className="section section--white section--bordered">
        <div className="container problem__grid">
          <div className="problem__lead">
            <span className="index-tag">
              <span className="index-tag__dot" />
              The Coordination Gap
            </span>
            <h2 className="section-heading">
              Surplus food rarely fails on generosity. It fails on timing.
            </h2>
            <p className="problem__copy">
              Kitchens finish lunch service or campus events with untouched,
              wholesome trays—yet lack a fast, trustworthy way to reach nearby
              shelters before the safe serving window closes.
            </p>
          </div>

          <div className="problem__list">
            <div className="problem__item">
              <span className="problem__num">A</span>
              <div>
                <h3>Short safety windows</h3>
                <p>
                  Cooked meals need collection within 60–120 minutes, leaving
                  little room for back-and-forth phone calls.
                </p>
              </div>
            </div>
            <div className="problem__item">
              <span className="problem__num">B</span>
              <div>
                <h3>Unclear batch details</h3>
                <p>
                  NGOs need to know serving counts, veg/non-veg status, and
                  packaging before sending a vehicle.
                </p>
              </div>
            </div>
            <div className="problem__item">
              <span className="problem__num">C</span>
              <div>
                <h3>Disconnected last mile</h3>
                <p>
                  Even when donor and shelter agree, someone nearby still needs
                  to bridge the two-kilometre ride.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS IN 3 STEPS */}
      <section id="how-it-works" className="section section--bordered">
        <div className="container">
          <div className="section-header">
            <span className="index-tag">
              <span className="index-tag__dot" />
              How Dorayaki Works
            </span>
            <h2 className="section-heading">
              Three quiet steps from kitchen counter to community table.
            </h2>
          </div>

          <div className="steps__grid">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.num} className="step-item">
                  <div className="step-item__top">
                    <span className="step-item__num">{step.num}</span>
                    <span className="step-item__icon">
                      <Icon size={18} strokeWidth={1.9} />
                    </span>
                  </div>
                  <h3 className="step-item__title">{step.title}</h3>
                  <p className="step-item__text">{step.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PREVIEW OF AVAILABLE DONATIONS */}
      <section className="section section--white section--bordered">
        <div className="container">
          <div className="section-header section-header--split">
            <div>
              <span className="index-tag">
                <span className="index-tag__dot index-tag__dot--red" />
                Live Dispatch Board · Sample Listings
              </span>
              <h2 className="section-heading">
                Available food nearby right now
              </h2>
            </div>

            <Link to="/explore" className="btn btn--secondary">
              Explore all donations
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="donations-preview__grid">
            {previewDonations.map((item) => (
              <DonationCard
                key={item.id}
                donation={item}
                onSelect={setSelectedDonation}
                onClaim={claimDonation}
                compact
              />
            ))}
          </div>
        </div>
      </section>

      {/* IMPACT STATISTICS (Clearly labelled sample/demo data) */}
      <section className="section section--tint section--bordered">
        <div className="container">
          <div className="impact__header">
            <div>
              <span className="index-tag">
                <span className="index-tag__dot" />
                Community Snapshot
              </span>
              <h2 className="section-heading">What steady redistribution looks like</h2>
            </div>
            <span className="demo-pill">Sample / Demonstration Data</span>
          </div>

          <div className="impact__grid">
            {IMPACT_STATS.map((stat) => (
              <div key={stat.id} className="impact__cell">
                <span className="impact__value">{stat.value}</span>
                <span className="impact__label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNER INVITATION */}
      <section id="partners" className="section section--bordered">
        <div className="container">
          <div className="partner-banner">
            <div className="partner-banner__content">
              <span className="index-tag">
                <span className="index-tag__dot" />
                Join the Network
              </span>
              <h2 className="section-heading">
                Run a kitchen, campus canteen, or food recovery NGO?
              </h2>
              <p className="partner-banner__text">
                Start with a role preview account to see how listing surplus,
                claiming batches, and coordinating local pickups work in
                practice.
              </p>
            </div>

            <div className="partner-banner__actions">
              <Link to="/auth?mode=register&role=donor" className="btn btn--primary">
                Register as Food Donor
              </Link>
              <Link to="/auth?mode=register&role=ngo" className="btn btn--secondary">
                Join as Verified NGO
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
