import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Compass, HeartHandshake } from 'lucide-react';
import './AboutPage.css';

export default function AboutPage() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="container about-hero__inner">
          <span className="index-tag">
            <span className="index-tag__dot" />
            About DORAYAKI
          </span>
          <h1 className="about-hero__title">
            Designed around a simple idea: good food should find its way.
          </h1>
          <p className="about-hero__lead">
            DORAYAKI is a civic food-redistribution platform built for
            restaurants, campus canteens, event organisers, verified NGOs, and
            neighbourhood volunteers. We replace frantic last-minute phone calls
            with a calm, structured dispatch board.
          </p>
        </div>
      </section>

      <section className="section section--white section--bordered">
        <div className="container about-pillars">
          <div className="about-pillar">
            <span className="about-pillar__icon">
              <Compass size={20} />
            </span>
            <h2>Playful clarity, serious logistics</h2>
            <p>
              Inspired by Japanese stationery and imaginative retro-futuristic
              gadgets, our interface keeps critical details—servings, dietary
              marks, and safe pickup windows—impossible to miss.
            </p>
          </div>

          <div className="about-pillar">
            <span className="about-pillar__icon">
              <ShieldCheck size={20} />
            </span>
            <h2>Verified community trust</h2>
            <p>
              Donors know their surplus goes to vetted food recovery
              organisations, and NGOs receive clear packaging, allergen, and
              temperature notes before dispatching a rider.
            </p>
          </div>

          <div className="about-pillar">
            <span className="about-pillar__icon">
              <HeartHandshake size={20} />
            </span>
            <h2>Built for local neighbourhoods</h2>
            <p>
              Food travels best over short distances. Dorayaki focuses on
              hyper-local kitchen-to-shelter handoffs that happen within an
              hour.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--bordered">
        <div className="container about-cta">
          <div>
            <h2>Try the interactive preview</h2>
            <p>
              Explore sample food listings or switch between Donor, NGO, and
              Volunteer dashboard views.
            </p>
          </div>
          <div className="about-cta__actions">
            <Link to="/explore" className="btn btn--primary">
              Explore donations
              <ArrowRight size={16} />
            </Link>
            <Link to="/dashboard" className="btn btn--secondary">
              View role dashboards
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
