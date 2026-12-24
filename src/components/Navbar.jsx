import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Plus, LayoutDashboard, LogOut, User } from 'lucide-react';
import BrandMark from './BrandMark';
import { useApp } from '../context/AppContext';
import './Navbar.css';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, signOut, setIsShareModalOpen } = useApp();
  const location = useLocation();
  const navigate = useNavigate();

  const handleHowItWorks = (e) => {
    setMobileOpen(false);
    if (location.pathname === '/') {
      e.preventDefault();
      document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#how-it-works');
    }
  };

  const handleShareClick = () => {
    setMobileOpen(false);
    setIsShareModalOpen(true);
  };

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand" onClick={() => setMobileOpen(false)}>
          <BrandMark />
        </Link>

        <nav className="navbar__links" aria-label="Primary navigation">
          <a href="/#how-it-works" className="navbar__link" onClick={handleHowItWorks}>
            How it works
          </a>
          <NavLink
            to="/explore"
            className={({ isActive }) =>
              `navbar__link ${isActive ? 'navbar__link--active' : ''}`
            }
          >
            Explore donations
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `navbar__link ${isActive ? 'navbar__link--active' : ''}`
            }
          >
            About us
          </NavLink>
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `navbar__link ${isActive ? 'navbar__link--active' : ''}`
            }
          >
            Dashboards
          </NavLink>
        </nav>

        <div className="navbar__actions">
          {user ? (
            <div className="navbar__user-pill">
              <Link to="/dashboard" className="navbar__user-link">
                <User size={14} />
                <span>{user.name}</span>
                <span className="navbar__role-badge">{user.role}</span>
              </Link>
              <button
                type="button"
                className="navbar__signout-btn"
                onClick={signOut}
                title="Sign out"
                aria-label="Sign out"
              >
                <LogOut size={14} />
              </button>
            </div>
          ) : (
            <Link to="/auth" className="btn btn--ghost btn--sm">
              Sign in
            </Link>
          )}
          <button
            type="button"
            className="btn btn--primary btn--sm"
            onClick={handleShareClick}
          >
            <Plus size={15} strokeWidth={2.4} />
            Share food
          </button>
        </div>

        <button
          type="button"
          className="navbar__toggle"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="navbar__mobile-drawer">
          <div className="container navbar__mobile-inner">
            <a
              href="/#how-it-works"
              className="navbar__mobile-link"
              onClick={handleHowItWorks}
            >
              How it works
            </a>
            <NavLink
              to="/explore"
              className="navbar__mobile-link"
              onClick={() => setMobileOpen(false)}
            >
              Explore donations
            </NavLink>
            <NavLink
              to="/about"
              className="navbar__mobile-link"
              onClick={() => setMobileOpen(false)}
            >
              About us
            </NavLink>
            <NavLink
              to="/dashboard"
              className="navbar__mobile-link"
              onClick={() => setMobileOpen(false)}
            >
              <LayoutDashboard size={16} />
              Role Dashboards
            </NavLink>

            <div className="navbar__mobile-actions">
              {user ? (
                <button
                  type="button"
                  className="btn btn--secondary"
                  onClick={() => {
                    signOut();
                    setMobileOpen(false);
                  }}
                >
                  Sign out ({user.name})
                </button>
              ) : (
                <Link
                  to="/auth"
                  className="btn btn--secondary"
                  onClick={() => setMobileOpen(false)}
                >
                  Sign in
                </Link>
              )}
              <button
                type="button"
                className="btn btn--primary"
                onClick={handleShareClick}
              >
                <Plus size={16} />
                Share food
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
