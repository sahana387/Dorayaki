import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Utensils,
  Building2,
  Bike,
  Clock,
  MapPin,
  Check,
  X,
  ArrowRight,
  RotateCcw,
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
    resolveClaim,
    updateTaskStatus,
  } = useApp();

  const [donorTab, setDonorTab] = useState('active');
  const activeRole = previewRole || 'donor';

  // Donor slices
  const activeDonations = donations.filter(
    (d) => d.status === 'Available Now' || d.status === 'Urgent Pickup'
  );
  const completedDonations = donations.filter(
    (d) => d.status === 'Claimed' || d.status === 'Completed'
  );
  const pendingClaims = ngoClaims.filter(
    (c) => c.status === 'Pending Approval'
  );

  // NGO slices
  const activeClaims = ngoClaims.filter(
    (c) => c.status !== 'Distributed' && c.status !== 'Declined'
  );
  const distributionHistory = ngoClaims.filter(
    (c) => c.status === 'Distributed'
  );

  // Volunteer slices
  const assignedPickups = volunteerTasks.filter(
    (t) => t.status === 'Assigned' || t.status === 'In Transit'
  );
  const availableTasks = volunteerTasks.filter((t) => t.status === 'Available');
  const deliveredTasks = volunteerTasks.filter((t) => t.status === 'Delivered');

  return (
    <div className="dashboard-page">
      <section className="dash-header">
        <div className="container dash-header__inner">
          <div>
            <span className="kicker">
              <span className="kicker__dot" />
              Role Workspace Preview · Sample Data
            </span>
            <h1 className="dash-header__title">
              {user ? `${user.organisation}` : 'Dorayaki Operations'}
            </h1>
          </div>

          <div
            className="role-switcher"
            role="tablist"
            aria-label="Switch dashboard role"
          >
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
                  <Icon size={14} />
                  <span>{role.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="dash-body">
        <div className="container">
          {/* ==================== DONOR WORKFLOW ==================== */}
          {activeRole === 'donor' && (
            <div className="donor-layout">
              <div className="donor-summary-bar">
                <div className="donor-metrics">
                  <div className="donor-metric">
                    <span className="donor-metric__num">
                      {activeDonations.length}
                    </span>
                    <span className="donor-metric__lbl">Active donations</span>
                  </div>
                  <div className="donor-metric">
                    <span className="donor-metric__num">
                      {pendingClaims.length}
                    </span>
                    <span className="donor-metric__lbl">Pending claims</span>
                  </div>
                  <div className="donor-metric">
                    <span className="donor-metric__num">
                      {completedDonations.length}
                    </span>
                    <span className="donor-metric__lbl">Completed</span>
                  </div>
                </div>

                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() => setIsShareModalOpen(true)}
                >
                  <Plus size={15} />
                  Create new listing
                </button>
              </div>

              <div className="donor-columns">
                {/* Manage Active & Completed Listings */}
                <div className="dash-section">
                  <div className="dash-section__head">
                    <div className="dash-subtabs" role="tablist">
                      <button
                        type="button"
                        role="tab"
                        aria-selected={donorTab === 'active'}
                        className={`dash-subtab ${
                          donorTab === 'active' ? 'dash-subtab--active' : ''
                        }`}
                        onClick={() => setDonorTab('active')}
                      >
                        Active donations ({activeDonations.length})
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={donorTab === 'completed'}
                        className={`dash-subtab ${
                          donorTab === 'completed' ? 'dash-subtab--active' : ''
                        }`}
                        onClick={() => setDonorTab('completed')}
                      >
                        Completed donations ({completedDonations.length})
                      </button>
                    </div>
                  </div>

                  <div className="ledger-list">
                    {(donorTab === 'active'
                      ? activeDonations
                      : completedDonations
                    ).map((item) => (
                      <div key={item.id} className="ledger-row">
                        <div className="ledger-row__main">
                          <div className="ledger-row__eyebrow">
                            <span>{item.id}</span>
                            <span>·</span>
                            <span>{item.dietary}</span>
                            {item.urgent && (
                              <span className="text-urgent">· Urgent</span>
                            )}
                          </div>
                          <h3>{item.name}</h3>
                          <p className="ledger-row__sub">
                            {item.quantity} · Collect by {item.pickupDeadline}
                          </p>
                        </div>

                        <div className="ledger-row__actions">
                          {donorTab === 'active' ? (
                            <button
                              type="button"
                              className="btn btn--secondary btn--sm"
                              onClick={() =>
                                toggleDonationStatus(item.id, 'Completed')
                              }
                            >
                              <Check size={13} />
                              Mark completed
                            </button>
                          ) : (
                            <button
                              type="button"
                              className="btn btn--ghost btn--sm"
                              onClick={() =>
                                toggleDonationStatus(item.id, 'Available Now')
                              }
                            >
                              <RotateCcw size={13} />
                              Reopen
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pending Claims Queue */}
                <aside className="dash-section dash-section--tint">
                  <div className="dash-section__head">
                    <h2>Pending claims</h2>
                    <span className="kicker">NGO Requests</span>
                  </div>

                  {pendingClaims.length > 0 ? (
                    <div className="claims-stack">
                      {pendingClaims.map((claim) => (
                        <div key={claim.id} className="claim-ticket">
                          <span className="claim-ticket__id">{claim.id}</span>
                          <h3>{claim.foodName}</h3>
                          <p className="claim-ticket__org">
                            Requested by <strong>{claim.claimedBy}</strong>
                          </p>
                          <p className="claim-ticket__meta">
                            {claim.quantity} · Window: {claim.pickupWindow}
                          </p>
                          <div className="claim-ticket__actions">
                            <button
                              type="button"
                              className="btn btn--primary btn--sm"
                              onClick={() => resolveClaim(claim.id, 'approve')}
                            >
                              <Check size={13} />
                              Approve
                            </button>
                            <button
                              type="button"
                              className="btn btn--secondary btn--sm"
                              onClick={() => resolveClaim(claim.id, 'decline')}
                            >
                              <X size={13} />
                              Decline
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="empty-note">
                      No pending NGO requests at the moment.
                    </p>
                  )}
                </aside>
              </div>
            </div>
          )}

          {/* ==================== NGO WORKFLOW ==================== */}
          {activeRole === 'ngo' && (
            <div className="ngo-layout">
              {/* Collection Deadlines Strip */}
              <div className="deadline-strip">
                <div className="deadline-strip__label">
                  <Clock size={15} />
                  <span>Upcoming collection deadlines</span>
                </div>
                <div className="deadline-strip__items">
                  {activeClaims.slice(0, 3).map((c) => (
                    <div key={c.id} className="deadline-chip">
                      <strong>{c.pickupWindow}</strong>
                      <span>
                        {c.foodName} ({c.donorName})
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="ngo-columns">
                {/* Nearby Available Donations */}
                <div className="dash-section">
                  <div className="dash-section__head">
                    <div>
                      <h2>Nearby available donations</h2>
                      <p className="dash-section__sub">
                        Verified surplus batches ready for reservation.
                      </p>
                    </div>
                    <Link to="/explore" className="btn btn--secondary btn--sm">
                      Marketplace
                      <ArrowRight size={13} />
                    </Link>
                  </div>

                  {activeDonations.length > 0 ? (
                    <div className="ledger-list">
                      {activeDonations.map((item) => (
                        <div key={item.id} className="ledger-row">
                          <div className="ledger-row__main">
                            <div className="ledger-row__eyebrow">
                              <span>{item.distance}</span>
                              <span>·</span>
                              <span>{item.dietary}</span>
                              {item.urgent && (
                                <span className="text-urgent">
                                  · Urgent pickup
                                </span>
                              )}
                            </div>
                            <h3>{item.name}</h3>
                            <p className="ledger-row__sub">
                              {item.quantity} · {item.donorName} ({item.location}
                              )
                            </p>
                            <p
                              className={`ledger-row__deadline ${
                                item.urgent ? 'text-urgent' : ''
                              }`}
                            >
                              Collect by {item.pickupDeadline}
                            </p>
                          </div>

                          <div className="ledger-row__actions">
                            <button
                              type="button"
                              className="btn btn--primary btn--sm"
                              onClick={() => claimDonation(item.id)}
                            >
                              Claim batch
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="empty-note">
                      All nearby batches have been claimed.
                    </p>
                  )}
                </div>

                {/* Claimed Donations + Distribution History */}
                <aside className="ngo-side">
                  <div className="dash-section">
                    <div className="dash-section__head">
                      <h2>Claimed donations</h2>
                    </div>
                    <div className="ledger-list">
                      {activeClaims.map((claim) => (
                        <div key={claim.id} className="compact-claim">
                          <div className="compact-claim__top">
                            <span>{claim.donationId}</span>
                            <span className="compact-claim__status">
                              {claim.status}
                            </span>
                          </div>
                          <h3>{claim.foodName}</h3>
                          <p>
                            {claim.donorName} · {claim.quantity}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="dash-section dash-section--cream">
                    <div className="dash-section__head">
                      <h2>Distribution history</h2>
                    </div>
                    <div className="history-list">
                      {distributionHistory.map((item) => (
                        <div key={item.id} className="history-row">
                          <div>
                            <strong>{item.foodName}</strong>
                            <span>
                              {item.quantity} · {item.pickupWindow}
                            </span>
                          </div>
                          <span className="history-row__badge">Distributed</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </aside>
              </div>
            </div>
          )}

          {/* ==================== VOLUNTEER WORKFLOW ==================== */}
          {activeRole === 'volunteer' && (
            <div className="volunteer-layout">
              {/* Assigned Pickups */}
              <div className="dash-section">
                <div className="dash-section__head">
                  <div>
                    <h2>Assigned pickups</h2>
                    <p className="dash-section__sub">
                      Active routes currently assigned to you.
                    </p>
                  </div>
                </div>

                {assignedPickups.length > 0 ? (
                  <div className="assigned-grid">
                    {assignedPickups.map((task) => (
                      <div key={task.id} className="route-card">
                        <div className="route-card__top">
                          <span className="route-card__id">{task.id}</span>
                          <span className="route-card__status">
                            {task.status}
                          </span>
                        </div>

                        <h3>{task.foodName}</h3>
                        <p className="route-card__qty">{task.quantity}</p>

                        <div className="route-card__legs">
                          <div className="route-leg">
                            <span className="route-leg__dot" />
                            <div>
                              <span className="route-leg__lbl">PICKUP</span>
                              <span>{task.from}</span>
                            </div>
                          </div>
                          <div className="route-leg">
                            <span className="route-leg__dot route-leg__dot--end" />
                            <div>
                              <span className="route-leg__lbl">DROP-OFF</span>
                              <span>{task.to}</span>
                            </div>
                          </div>
                        </div>

                        <div className="route-card__footer">
                          <span className="route-card__meta">
                            <MapPin size={13} /> {task.distance} · {task.deadline}
                          </span>
                          <div className="route-card__btns">
                            {task.status === 'Assigned' && (
                              <button
                                type="button"
                                className="btn btn--primary btn--sm"
                                onClick={() =>
                                  updateTaskStatus(task.id, 'In Transit')
                                }
                              >
                                Confirm pickup
                              </button>
                            )}
                            <button
                              type="button"
                              className="btn btn--navy btn--sm"
                              onClick={() =>
                                updateTaskStatus(task.id, 'Delivered')
                              }
                            >
                              <Check size={13} />
                              Mark delivered
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="empty-note">
                    No active pickups assigned. Accept an open route below.
                  </p>
                )}
              </div>

              <div className="volunteer-bottom">
                {/* Available Pickup Tasks */}
                <div className="dash-section">
                  <div className="dash-section__head">
                    <h2>Available pickup tasks</h2>
                  </div>
                  {availableTasks.length > 0 ? (
                    <div className="ledger-list">
                      {availableTasks.map((task) => (
                        <div key={task.id} className="ledger-row">
                          <div className="ledger-row__main">
                            <div className="ledger-row__eyebrow">
                              <span>{task.id}</span>
                              <span>·</span>
                              <span>{task.distance}</span>
                              <span>·</span>
                              <span className="text-urgent">{task.deadline}</span>
                            </div>
                            <h3>{task.foodName}</h3>
                            <p className="ledger-row__sub">
                              {task.from} → {task.to}
                            </p>
                          </div>
                          <div className="ledger-row__actions">
                            <button
                              type="button"
                              className="btn btn--primary btn--sm"
                              onClick={() =>
                                updateTaskStatus(task.id, 'Assigned')
                              }
                            >
                              Accept pickup
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="empty-note">
                      All open neighbourhood routes are currently covered.
                    </p>
                  )}
                </div>

                {/* Delivery Status Log */}
                <div className="dash-section dash-section--cream">
                  <div className="dash-section__head">
                    <h2>Completed deliveries</h2>
                  </div>
                  <div className="history-list">
                    {deliveredTasks.map((task) => (
                      <div key={task.id} className="history-row">
                        <div>
                          <strong>{task.foodName}</strong>
                          <span>
                            {task.from} → {task.to}
                          </span>
                        </div>
                        <span className="history-row__badge">Delivered</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
