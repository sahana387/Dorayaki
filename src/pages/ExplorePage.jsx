import { useMemo, useState } from 'react';
import { Search, RotateCcw, Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  FOOD_CATEGORIES,
  DIETARY_OPTIONS,
  AVAILABILITY_OPTIONS,
} from '../data/donations';
import DonationCard from '../components/DonationCard';
import DonationDetailModal from '../components/DonationDetailModal';
import './ExplorePage.css';

export default function ExplorePage() {
  const { donations, claimDonation, setIsShareModalOpen } = useApp();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [dietary, setDietary] = useState('All');
  const [availability, setAvailability] = useState('All');
  const [selectedDonation, setSelectedDonation] = useState(null);

  const filteredDonations = useMemo(() => {
    const q = query.trim().toLowerCase();
    return donations.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (dietary !== 'All' && item.dietary !== dietary) return false;
      if (availability !== 'All' && item.status !== availability) return false;
      if (q) {
        const hay = `${item.name} ${item.description} ${item.donorName} ${item.location}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [donations, query, category, dietary, availability]);

  const hasActiveFilters =
    query.trim() !== '' ||
    category !== 'All' ||
    dietary !== 'All' ||
    availability !== 'All';

  const resetFilters = () => {
    setQuery('');
    setCategory('All');
    setDietary('All');
    setAvailability('All');
  };

  return (
    <div className="explore-page">
      <section className="explore-header">
        <div className="container">
          <div className="explore-header__top">
            <div>
              <span className="kicker">
                <span className="kicker__dot kicker__dot--red" />
                Food Marketplace · Sample Listings
              </span>
              <h1 className="explore-header__title">Explore surplus food</h1>
            </div>

            <button
              type="button"
              className="btn btn--primary"
              onClick={() => setIsShareModalOpen(true)}
            >
              <Plus size={15} />
              Share surplus food
            </button>
          </div>

          <div className="explore-controls">
            <div className="explore-search">
              <Search size={16} className="explore-search__icon" />
              <input
                type="search"
                placeholder="Search dish, kitchen, or neighbourhood..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search food donations"
              />
            </div>

            <div className="explore-selects">
              <select
                aria-label="Filter by dietary preference"
                value={dietary}
                onChange={(e) => setDietary(e.target.value)}
              >
                {DIETARY_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    Dietary: {opt}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter by availability"
                value={availability}
                onChange={(e) => setAvailability(e.target.value)}
              >
                {AVAILABILITY_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    Status: {opt}
                  </option>
                ))}
              </select>

              {hasActiveFilters && (
                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  onClick={resetFilters}
                >
                  <RotateCcw size={13} />
                  Reset
                </button>
              )}
            </div>
          </div>

          <div className="category-strip" role="tablist" aria-label="Food categories">
            {FOOD_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                className={`category-tab ${
                  category === cat ? 'category-tab--active' : ''
                }`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="explore-results">
        <div className="container">
          <div className="explore-results__bar">
            <span>
              Showing <strong>{filteredDonations.length}</strong> of{' '}
              {donations.length} demonstration listings
            </span>
          </div>

          {filteredDonations.length > 0 ? (
            <div className="explore-feed">
              {filteredDonations.map((donation) => (
                <DonationCard
                  key={donation.id}
                  donation={donation}
                  onSelect={setSelectedDonation}
                  onClaim={claimDonation}
                />
              ))}
            </div>
          ) : (
            <div className="explore-empty">
              <h3>No matching food batches</h3>
              <p>
                Try clearing one of your active filters or searching for another
                neighbourhood or dish.
              </p>
              <button
                type="button"
                className="btn btn--secondary btn--sm"
                onClick={resetFilters}
              >
                <RotateCcw size={14} />
                Reset filters
              </button>
            </div>
          )}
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
