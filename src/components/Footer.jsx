import { Link } from 'react-router-dom';
import BrandMark from './BrandMark';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <BrandMark showTagline />
            <p className="footer__summary">
              Connecting restaurants, campus canteens, and event kitchens with
              verified local NGOs and volunteer couriers.
            </p>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Platform</h3>
            <ul className="footer__list">
              <li>
                <Link to="/explore">Explore food</Link>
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
          <span>DORAYAKI · Good food finds a way.</span>
          <span className="footer__note">
            Demonstration dataset · Frontend foundation
          </span>
        </div>
      </div>
    </footer>
  );
}
