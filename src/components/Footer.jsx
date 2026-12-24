import { Link } from 'react-router-dom';
import BrandMark from './BrandMark';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand-col">
            <BrandMark showTagline />
            <p className="footer__summary">
              A community food redistribution platform connecting restaurants,
              campus canteens, and event kitchens with verified local NGOs and
              volunteer couriers.
            </p>
            <span className="demo-pill">Frontend Foundation · Demo Data</span>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Platform</h3>
            <ul className="footer__list">
              <li>
                <Link to="/explore">Explore donations</Link>
              </li>
              <li>
                <Link to="/dashboard">Role dashboards</Link>
              </li>
              <li>
                <Link to="/auth">Sign in / Register</Link>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Project</h3>
            <ul className="footer__list">
              <li>
                <Link to="/about">About Dorayaki</Link>
              </li>
              <li>
                <a href="/#how-it-works">How it works</a>
              </li>
              <li>
                <a href="/#partners">Partner with us</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} DORAYAKI. Good food finds a way.</span>
          <span className="footer__note">
            All listings and impact figures shown are demonstration data.
          </span>
        </div>
      </div>
    </footer>
  );
}
