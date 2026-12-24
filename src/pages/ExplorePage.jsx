import { useMemo, useState } from 'react';
import { Search, RotateCcw, Plus, SlidersHorizontal } from 'lucide-react';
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
              <span className="index-tag">
                <span className="index-tag__dot index-tag__dot--red" />
                Food Donation Marketplace · Sample Data
              </span>
              <h1 className="explore-header__title">Explore surplus donations</h1>
              <p className="explore-header__subtitle">
                Browse active food batches from local restaurants, campus
                canteens, and bakeries. Filter by dietary preference, category,
                and pickup urgency.
              </p>
            </div>

            <button
              type="button"
              className="btn btn--primary"
              onClick={() => setIsShareModalOpen(true)}
            >
              <Plus size={16} />
              List surplus food
            </button>
          </div>

          {/* Search & Filter Bar */}
          <div className="filter-panel" aria-label="Filter food donations">
            <div className="filter-search">
              <Search size={17} className="filter-search__icon" />
              <input
                type="search"
                placeholder="Search by food, donor kitchen, or neighbourhood..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search food donations"
              />
            </div>

            <div className="filter-controls">
              <div className="filter-select-group">
                <label htmlFor="filter-category">
                  <SlidersHorizontal size={13} /> Category
                </label>
                <select
                  id="filter-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {FOOD_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-select-group">
                <label htmlFor="filter-dietary">Dietary</label>
                <select
                  id="filter-dietary"
                  value={dietary}
                  onChange={(e) => setDietary(e.target.value)}
                >
                  {DIETARY_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-select-group">
                <label htmlFor="filter-availability">Availability</label>
                <select
                  id="filter-availability"
                  value={availability}
                  onChange={(e) => setAvailability(e.target.value)}
                >
                  {AVAILABILITY_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  className="btn btn--ghost btn--sm filter-reset"
                  onClick={resetFilters}
                >
                  <RotateCcw size={14} />
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="explore-results">
        <div className="container">
          <div className="explore-results__bar">
            <span className="explore-results__count">
              Showing <strong>{filteredDonations.length}</strong> of{' '}
              {donations.length} demonstration listings
            </span>
            <span className="demo-pill">Click any card for full pickup specs</span>
          </div>

          {filteredDonations.length > 0 ? (
            <div className="explore-grid">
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
              <h3>No matching food batches found</h3>
              <p>
                Try clearing one of your active filters or searching for another
                neighbourhood or dish.
              </p>
              <button
                type="button"
                className="btn btn--secondary"
                onClick={resetFilters}
              >
                <RotateCcw size={15} />
                Reset all filters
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
