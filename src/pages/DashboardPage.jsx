import { Link } from 'react-router-dom';
import {
  Plus,
  Utensils,
  Building2,
  Bike,
  Clock,
  MapPin,
  CheckCircle2,
  ArrowRight,
  RefreshCw,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ROLES } from '../data/dashboardData';
import './DashboardPage.css';

const ROLE_ICONS = {
  donor: Utensils,
  ngo: Building2,
  volunteer: Bike,
};

export default function DashboardPage() {
  const {
    donations,
    ngoClaims,
    volunteerTasks,
    user,
    previewRole,
    setPreviewRole,
    setIsShareModalOpen,
    claimDonation,
    toggleDonationStatus,
    updateTaskStatus,
  } = useApp();

  const activeRole = previewRole || 'donor';
  const availableBatches = donations.filter((d) => d.status !== 'Claimed');

  return (
    <div className="dashboard-page">
      <section className="dashboard-header">
        <div className="container">
          <div className="dashboard-header__top">
            <div>
              <span className="index-tag">
                <span className="index-tag__dot" />
                Dashboard Preview · Sample Data
              </span>
              <h1 className="dashboard-title">
                {user
                  ? `${user.organisation} Workspace`
                  : 'Role-Specific Workspace Previews'}
              </h1>
              <p className="dashboard-subtitle">
                Switch between Donor, NGO, and Volunteer views to preview how
                each participant coordinates surplus food.
              </p>
            </div>

            <div className="role-switcher" role="tablist" aria-label="Dashboard role preview">
              {ROLES.map((role) => {
                const Icon = ROLE_ICONS[role.id];
                return (
                  <button
                    key={role.id}
                    type="button"
                    role="tab"
                    aria-selected={activeRole === role.id}
                    className={`role-switch-btn ${
                      activeRole === role.id ? 'role-switch-btn--active' : ''
                    }`}
                    onClick={() => setPreviewRole(role.id)}
                  >
                    <Icon size={15} />
                    <span>{role.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="dashboard-body">
        <div className="container">
          {/* DONOR DASHBOARD */}
          {activeRole === 'donor' && (
            <div className="dash-grid">
              <div className="dash-main">
                <div className="dash-panel">
                  <div className="dash-panel__header">
                    <div>
                      <h2>Your food listings</h2>
                      <p>Manage active surplus batches and toggle availability.</p>
                    </div>
                    <button
                      type="button"
                      className="btn btn--primary btn--sm"
                      onClick={() => setIsShareModalOpen(true)}
                    >
                      <Plus size={15} />
                      Post surplus
                    </button>
                  </div>

                  <div className="dash-table-wrap">
                    <table className="dash-table">
                      <thead>
                        <tr>
                          <th>Batch</th>
                          <th>Quantity</th>
                          <th>Deadline</th>
                          <th>Status</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {donations.slice(0, 5).map((item) => (
                          <tr key={item.id}>
                            <td>
                              <div className="dash-cell-title">{item.name}</div>
                              <div className="dash-cell-sub">
                                {item.id} · {item.dietary}
                              </div>
                            </td>
                            <td>{item.quantity}</td>
                            <td>{item.pickupDeadline}</td>
                            <td>
                              <span
                                className={`dash-status ${
                                  item.status === 'Urgent Pickup'
                                    ? 'dash-status--urgent'
                                    : item.status === 'Claimed'
                                    ? 'dash-status--muted'
                                    : 'dash-status--active'
                                }`}
                              >
                                {item.status}
                              </span>
                            </td>
                            <td>
                              <button
                                type="button"
                                className="btn btn--secondary btn--sm"
                                onClick={() => toggleDonationStatus(item.id)}
                              >
                                <RefreshCw size={13} />
                                {item.status === 'Claimed' ? 'Reopen' : 'Mark claimed'}
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <aside className="dash-side">
                <div className="dash-panel">
                  <div className="dash-panel__header">
                    <div>
                      <h2>Incoming NGO claims</h2>
                      <p>Verified organisations requesting pickup.</p>
                    </div>
                  </div>
                  <div className="dash-list">
                    {ngoClaims.map((claim) => (
                      <div key={claim.id} className="dash-list-item">
                        <div className="dash-list-item__top">
                          <span className="dash-mono">{claim.id}</span>
                          <span className="dash-status dash-status--active">
                            {claim.status}
                          </span>
                        </div>
                        <div className="dash-cell-title">{claim.foodName}</div>
                        <div className="dash-cell-sub">
                          {claim.claimedBy || 'Asha Community Kitchen'} ·{' '}
                          {claim.quantity}
                        </div>
                        <div className="dash-cell-sub">
                          Courier: {claim.volunteer}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          )}

          {/* NGO DASHBOARD */}
          {activeRole === 'ngo' && (
            <div className="dash-grid">
              <div className="dash-main">
                <div className="dash-panel">
                  <div className="dash-panel__header">
                    <div>
                      <h2>Available surplus nearby</h2>
                      <p>Reserve verified food batches for your community kitchen.</p>
                    </div>
                    <Link to="/explore" className="btn btn--secondary btn--sm">
                      Full marketplace
                      <ArrowRight size={14} />
                    </Link>
                  </div>

                  {availableBatches.length > 0 ? (
                    <div className="dash-cards">
                      {availableBatches.slice(0, 4).map((item) => (
                        <div key={item.id} className="dash-mini-card">
                          <div className="dash-mini-card__top">
                            <span className="dash-mono">{item.id}</span>
                            <span
                              className={`dash-status ${
                                item.status === 'Urgent Pickup'
                                  ? 'dash-status--urgent'
                                  : 'dash-status--active'
                              }`}
                            >
                              {item.status}
                            </span>
                          </div>
                          <h3>{item.name}</h3>
                          <p className="dash-cell-sub">
                            {item.donorName} · {item.quantity}
                          </p>
                          <div className="dash-mini-card__meta">
                            <span>
                              <MapPin size={13} /> {item.location}
                            </span>
                            <span>
                              <Clock size={13} /> {item.pickupDeadline}
                            </span>
                          </div>
                          <button
                            type="button"
                            className="btn btn--primary btn--sm"
                            onClick={() => claimDonation(item.id)}
                          >
                            Claim for NGO
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="dash-empty-text">
                      All sample batches are currently claimed. Reopen a listing in
                      the Donor view or post a new surplus batch.
                    </p>
                  )}
                </div>
              </div>

              <aside className="dash-side">
                <div className="dash-panel">
                  <div className="dash-panel__header">
                    <div>
                      <h2>Your claimed donations</h2>
                      <p>Track active reservations and deliveries.</p>
                    </div>
                  </div>
                  <div className="dash-list">
                    {ngoClaims.map((claim) => (
                      <div key={claim.id} className="dash-list-item">
                        <div className="dash-list-item__top">
                          <span className="dash-mono">{claim.donationId}</span>
                          <span className="dash-status dash-status--active">
                            {claim.status}
                          </span>
                        </div>
                        <div className="dash-cell-title">{claim.foodName}</div>
                        <div className="dash-cell-sub">
                          From {claim.donorName} · {claim.quantity}
                        </div>
                        <div className="dash-cell-sub">
                          Window: {claim.pickupWindow}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          )}

          {/* VOLUNTEER DASHBOARD */}
          {activeRole === 'volunteer' && (
            <div className="dash-panel">
              <div className="dash-panel__header">
                <div>
                  <h2>Pickup & delivery queue</h2>
                  <p>
                    Accept open neighbourhood routes and update handoff status in
                    real time.
                  </p>
                </div>
                <span className="demo-pill">Volunteer Dispatch · Preview</span>
              </div>

              <div className="volunteer-grid">
                {volunteerTasks.map((task) => {
                  const isDone = task.status === 'Delivered';
                  const isOpen = task.status === 'Open Route';
                  return (
                    <div key={task.id} className="volunteer-card">
                      <div className="dash-list-item__top">
                        <span className="dash-mono">{task.id}</span>
                        <span
                          className={`dash-status ${
                            isDone
                              ? 'dash-status--muted'
                              : isOpen
                              ? 'dash-status--urgent'
                              : 'dash-status--active'
                          }`}
                        >
                          {task.status}
                        </span>
                      </div>

                      <h3 className="volunteer-card__title">{task.foodName}</h3>
                      <p className="dash-cell-sub">{task.quantity}</p>

                      <div className="volunteer-route">
                        <div>
                          <span className="volunteer-route__label">PICKUP</span>
                          <span>{task.from}</span>
                        </div>
                        <div>
                          <span className="volunteer-route__label">DROP-OFF</span>
                          <span>{task.to}</span>
                        </div>
                      </div>

                      <div className="dash-mini-card__meta">
                        <span>
                          <MapPin size={13} /> {task.distance}
                        </span>
                        <span>
                          <Clock size={13} /> {task.deadline}
                        </span>
                      </div>

                      <div className="volunteer-card__actions">
                        {isOpen && (
                          <button
                            type="button"
                            className="btn btn--primary btn--sm"
                            onClick={() => updateTaskStatus(task.id, 'Assigned')}
                          >
                            Accept pickup route
                          </button>
                        )}
                        {task.status === 'Assigned' && (
                          <button
                            type="button"
                            className="btn btn--navy btn--sm"
                            onClick={() => updateTaskStatus(task.id, 'Delivered')}
                          >
                            <CheckCircle2 size={14} />
                            Mark delivered
                          </button>
                        )}
                        {isDone && (
                          <span className="dash-cell-sub">
                            Handoff verified · Thank you
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
