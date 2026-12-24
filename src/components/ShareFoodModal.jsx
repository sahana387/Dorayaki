import { useState } from 'react';
import { X, Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import './ShareFoodModal.css';

const INITIAL_FORM = {
  name: '',
  donorName: '',
  category: 'Cooked Meals',
  dietary: 'Vegetarian',
  quantity: '',
  location: '',
  pickupDeadline: 'Today, 8:00 PM',
  description: '',
  urgent: false,
};

export default function ShareFoodModal() {
  const { isShareModalOpen, setIsShareModalOpen, addDonation, user } = useApp();
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  if (!isShareModalOpen) return null;

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Enter a short title for the surplus food.';
    if (!form.quantity.trim()) next.quantity = 'Specify servings or approximate weight.';
    if (!form.location.trim()) next.location = 'Provide a pickup address or landmark.';
    if (!form.pickupDeadline.trim()) next.pickupDeadline = 'Set a safe pickup deadline.';
    if (!form.description.trim()) next.description = 'Add brief packaging or food notes.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    addDonation({
      ...form,
      donorName: form.donorName.trim() || user?.organisation || 'Community Kitchen Partner',
    });
    setForm(INITIAL_FORM);
    setErrors({});
    setIsShareModalOpen(false);
    navigate('/explore');
  };

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-food-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) setIsShareModalOpen(false);
      }}
    >
      <div className="modal-panel">
        <div className="modal-panel__header">
          <div>
            <span className="index-tag">
              <span className="index-tag__dot" />
              New Surplus Dispatch · Demo
            </span>
            <h2 id="share-food-title" className="modal-panel__title">
              Share surplus food
            </h2>
          </div>
          <button
            type="button"
            className="modal-panel__close"
            onClick={() => setIsShareModalOpen(false)}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <form className="share-form" onSubmit={handleSubmit} noValidate>
          <div className="share-form__row">
            <div className="form-field">
              <label htmlFor="sf-name">Food title *</label>
              <input
                id="sf-name"
                type="text"
                placeholder="e.g. Vegetable Pulao & Raita Trays"
                value={form.name}
                onChange={(e) => updateField('name', e.target.value)}
              />
              {errors.name && <span className="form-error">{errors.name}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="sf-donor">Kitchen / Organisation name</label>
              <input
                id="sf-donor"
                type="text"
                placeholder={user?.organisation || 'e.g. Nalanda Campus Canteen'}
                value={form.donorName}
                onChange={(e) => updateField('donorName', e.target.value)}
              />
            </div>
          </div>

          <div className="share-form__row share-form__row--3">
            <div className="form-field">
              <label htmlFor="sf-category">Category</label>
              <select
                id="sf-category"
                value={form.category}
                onChange={(e) => updateField('category', e.target.value)}
              >
                <option value="Cooked Meals">Cooked Meals</option>
                <option value="Bakery & Pastries">Bakery & Pastries</option>
                <option value="Fresh Produce">Fresh Produce</option>
                <option value="Packed Boxes">Packed Boxes</option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="sf-dietary">Dietary type</label>
              <select
                id="sf-dietary"
                value={form.dietary}
                onChange={(e) => updateField('dietary', e.target.value)}
              >
                <option value="Vegetarian">Vegetarian</option>
                <option value="Vegan">Vegan</option>
                <option value="Non-Vegetarian">Non-Vegetarian</option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="sf-qty">Quantity *</label>
              <input
                id="sf-qty"
                type="text"
                placeholder="e.g. 30 servings"
                value={form.quantity}
                onChange={(e) => updateField('quantity', e.target.value)}
              />
              {errors.quantity && <span className="form-error">{errors.quantity}</span>}
            </div>
          </div>

          <div className="share-form__row">
            <div className="form-field">
              <label htmlFor="sf-location">Pickup location *</label>
              <input
                id="sf-location"
                type="text"
                placeholder="e.g. Indiranagar 12th Main, Gate B"
                value={form.location}
                onChange={(e) => updateField('location', e.target.value)}
              />
              {errors.location && <span className="form-error">{errors.location}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="sf-deadline">Pickup deadline *</label>
              <input
                id="sf-deadline"
                type="text"
                placeholder="e.g. Today, 7:30 PM"
                value={form.pickupDeadline}
                onChange={(e) => updateField('pickupDeadline', e.target.value)}
              />
              {errors.pickupDeadline && (
                <span className="form-error">{errors.pickupDeadline}</span>
              )}
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="sf-desc">Description & packaging notes *</label>
            <textarea
              id="sf-desc"
              rows={3}
              placeholder="Briefly describe containers, storage temperature, and any allergens."
              value={form.description}
              onChange={(e) => updateField('description', e.target.value)}
            />
            {errors.description && (
              <span className="form-error">{errors.description}</span>
            )}
          </div>

          <label className="share-form__checkbox">
            <input
              type="checkbox"
              checked={form.urgent}
              onChange={(e) => updateField('urgent', e.target.checked)}
            />
            <span>Mark as urgent pickup (perishable within 90 minutes)</span>
          </label>

          <div className="share-form__actions">
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => setIsShareModalOpen(false)}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn--primary">
              <Plus size={16} />
              Publish demo listing
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
