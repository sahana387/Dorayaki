import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Plus, LogOut, ArrowUpRight } from 'lucide-react';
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

        <nav className="navbar__nav" aria-label="Primary navigation">
          <NavLink
            to="/explore"
            className={({ isActive }) =>
              `navbar__link ${isActive ? 'navbar__link--active' : ''}`
            }
          >
            Explore food
          </NavLink>
          <a href="/#how-it-works" className="navbar__link" onClick={handleHowItWorks}>
            How it works
          </a>

          <span className="navbar__divider" aria-hidden="true" />

          {user ? (
            <div className="navbar__user">
              <Link to="/dashboard" className="navbar__link navbar__link--active">
                {user.name} · {user.role}
              </Link>
              <button
                type="button"
                className="navbar__signout"
                onClick={signOut}
                title="Sign out"
                aria-label="Sign out"
              >
                <LogOut size={14} />
              </button>
            </div>
          ) : (
            <Link to="/auth" className="navbar__link">
              Sign in
            </Link>
          )}

          <button
            type="button"
            className="btn btn--primary btn--sm"
            onClick={handleShareClick}
          >
            <Plus size={14} strokeWidth={2.2} />
            Share food
          </button>
        </nav>

        <button
          type="button"
          className="navbar__toggle"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="navbar__mobile-sheet">
          <div className="container navbar__mobile-inner">
            <NavLink
              to="/explore"
              className="navbar__mobile-link"
              onClick={() => setMobileOpen(false)}
            >
              <span>Explore food</span>
              <ArrowUpRight size={16} />
            </NavLink>
            <a
              href="/#how-it-works"
              className="navbar__mobile-link"
              onClick={handleHowItWorks}
            >
              <span>How it works</span>
              <ArrowUpRight size={16} />
            </a>
            <NavLink
              to="/dashboard"
              className="navbar__mobile-link"
              onClick={() => setMobileOpen(false)}
            >
              <span>Role dashboards</span>
              <ArrowUpRight size={16} />
            </NavLink>

            <div className="navbar__mobile-footer">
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
                <Plus size={15} />
                Share food
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
