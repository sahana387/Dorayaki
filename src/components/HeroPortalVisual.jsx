import { useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, MapPin } from 'lucide-react';
import './HeroPortalVisual.css';

const PORTAL_MODES = [
  {
    id: 'donor',
    step: '01',
    label: 'Kitchen Logged',
    source: 'Nalanda Campus Canteen',
    batch: '45 Veg Biryani Trays',
    window: 'Pickup before 7:30 PM',
    status: 'Ready for dispatch',
  },
  {
    id: 'transit',
    step: '02',
    label: 'Portal Matched',
    source: 'Volunteer Courier · 1.4 km',
    batch: '45 Veg Biryani Trays',
    window: 'ETA 18 mins',
    status: 'In insulated transit',
  },
  {
    id: 'ngo',
    step: '03',
    label: 'Table Reached',
    source: 'Asha Community Kitchen',
    batch: '45 Meals Received',
    window: 'Verified handoff',
    status: 'Redistributed',
  },
];

export default function HeroPortalVisual() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = PORTAL_MODES[activeIndex];

  return (
    <div className="portal-card" aria-label="Interactive food-sharing portal diagram">
      <div className="portal-card__header">
        <span className="portal-card__code">DISPATCH UNIT · D-04</span>
        <span className="portal-card__pill">Interactive Preview</span>
      </div>

      {/* Original retro-futuristic sharing portal schematic */}
      <div className="portal-stage">
        <div className="portal-node portal-node--left">
          <span className="portal-node__tag">FROM</span>
          <span className="portal-node__name">Kitchen</span>
        </div>

        <div className="portal-ring-wrap">
          <svg
            className="portal-ring"
            viewBox="0 0 140 140"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="70"
              cy="70"
              r="62"
              stroke="#263B50"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <circle
              cx="70"
              cy="70"
              r="48"
              fill="#DCECF4"
              stroke="#263B50"
              strokeWidth="1.75"
            />
            <path
              d="M22 70H118"
              stroke="#263B50"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <circle
              cx="70"
              cy="70"
              r="22"
              fill="#FFFFFF"
              stroke="#263B50"
              strokeWidth="1.75"
            />
            <circle
              cx="70"
              cy="70"
              r="6"
              fill={activeIndex === 2 ? '#2D7A4D' : activeIndex === 1 ? '#69B9E8' : '#D94B4B'}
              stroke="#263B50"
              strokeWidth="1.5"
            />
          </svg>
          <span className="portal-ring__step">{current.step}</span>
        </div>

        <div className="portal-node portal-node--right">
          <span className="portal-node__tag">TO</span>
          <span className="portal-node__name">NGO</span>
        </div>
      </div>

      {/* Live readout */}
      <div className="portal-readout">
        <div className="portal-readout__top">
          <span className="portal-readout__batch">{current.batch}</span>
          <span className="portal-readout__status">
            <CheckCircle2 size={13} />
            {current.status}
          </span>
        </div>
        <div className="portal-readout__meta">
          <span>
            <MapPin size={13} />
            {current.source}
          </span>
          <span>
            <Clock size={13} />
            {current.window}
          </span>
        </div>
      </div>

      {/* Step selector tabs */}
      <div className="portal-tabs" role="tablist" aria-label="Transfer stages">
        {PORTAL_MODES.map((mode, idx) => (
          <button
            key={mode.id}
            type="button"
            role="tab"
            aria-selected={activeIndex === idx}
            className={`portal-tab ${activeIndex === idx ? 'portal-tab--active' : ''}`}
            onClick={() => setActiveIndex(idx)}
          >
            <span className="portal-tab__num">{mode.step}</span>
            <span className="portal-tab__label">{mode.label}</span>
            {idx < PORTAL_MODES.length - 1 && (
              <ArrowRight size={12} className="portal-tab__arrow" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
