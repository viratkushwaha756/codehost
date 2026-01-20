import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer py-0">
      <div className="container border-bottom border-secondary py-4">
        <div className="row">
          <div className="col-xl-3 col-md-6 col-sm-6 col-12">
            <img
              src="/storage/uploads/website_footer_logo.png"
              alt="Intellihost Logo"
              className="img-fluid mb-3"
            />
            <p style={{ color: '#ffffff', fontSize: '12px', fontWeight: 400, lineHeight: '20px' }}>
              Product By Kaizen Technology. Intellihost is an organization to act as a bridge between 
              Paying Guests, Hostels, Studio Apartment, Corporate PG owners and accommodation seekers 
              and therefore our focus is on becoming a One Stop Shop for All Accommodation Needs.
            </p>
          </div>
          <div className="col-xl-3 col-md-6 col-sm-6 col-12 mb-3">
            <strong className="m-title mt-4 mb-2">Address</strong>
            <p className="footer-text">
              <i className="fa fa-map-marker-alt"></i>
              B-21, Newyork Tower, Thaltej Cross Road, SG Highway, Ahmedabad
            </p>
            <strong className="m-title mt-4 mb-2">Contact Us</strong>
            <p className="mb-0">
              <a href="tel:9998882000" className="footer-text">
                <i className="fas fa-phone-alt"></i> 9998882000
              </a>
            </p>
            <p className="mb-0">
              <a href="mailto:info@intellihost.in" className="footer-text">
                <i className="fas fa-envelope"></i> info@intellihost.in
              </a>
            </p>
          </div>
          <div className="col-xl-3 col-md-6 col-sm-6 col-12 mb-3">
            <strong className="m-title mt-4 mb-2">Corporate</strong>
            <ul className="footermenu-listing footer-blocklisting">
              <li className="mb-0 w-100">
                <Link to="/" title="Home">Home</Link>
              </li>
              <li className="mb-0 w-100">
                <Link to="/about-us" title="About Us">About Us</Link>
              </li>
              <li className="mb-0 w-100">
                <Link to="/our-services" title="Our Services">Our Services</Link>
              </li>
              <li className="mb-0 w-100">
                <Link to="/our-mission-vission" title="Our Mission & Vision">Our Mission & Vision</Link>
              </li>
              <li className="mb-0 w-100">
                <Link to="/blog" title="Blogs">Blogs</Link>
              </li>
              <li className="mb-0 w-100">
                <Link to="/terms-of-use" title="Terms of Use">Terms of Use</Link>
              </li>
              <li className="mb-0 w-100">
                <Link to="/privacy-policy" title="Privacy Policy">Privacy Policy</Link>
              </li>
            </ul>
          </div>
          <div className="col-xl-3 col-md-6 col-sm-6 col-12 mb-3">
            <strong className="m-title mt-4 mb-2">Helpful Links</strong>
            <ul className="footermenu-listing footer-blocklisting">
              <li className="mb-0 w-100">
                <Link to="/faqs/user" title="FAQ's PG Seeker">FAQ's PG Seeker</Link>
              </li>
              <li className="mb-0 w-100">
                <Link to="/faqs/partner" title="FAQ's PG Owner">FAQ's PG Owner</Link>
              </li>
              <li className="mb-0 w-100">
                <Link to="/how-it-works" title="How It Works?">How It Works?</Link>
              </li>
              <li className="mb-0 w-100">
                <Link to="/contact-us" title="Contact Us">Contact Us</Link>
              </li>
            </ul>
            <ul className="footermenu-listing footer-blocklisting mt-3">
              <li className="mb-0">
                <Link to="/login" title="Login">Login</Link>
              </li>
              <li className="mb-0">
                <Link to="/register" title="Sign Up">Sign Up</Link>
              </li>
              <li className="mb-0">
                <Link to="/partner/login" title="Partner Login" className="footer-button">Partner Login</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="ftr">
        <div className="container">
          <div className="row">
            <div className="col-lg-9 col-md-9 col-sm-9 col-12">
              <p>Copyright &copy; {new Date().getFullYear()} Intellihost</p>
            </div>
            <div className="col-lg-3 col-md-3 col-sm-3 col-12">
              <ul className="socialIcons">
                <li>
                  <a href="https://www.facebook.com/profile.php?id=61570889038298" target="_blank" rel="noopener noreferrer">
                    <i className="fab fa-facebook-square"></i>
                  </a>
                </li>
                <li>
                  <a href="https://twitter.com/Greenrooms15" target="_blank" rel="noopener noreferrer">
                    <i className="fab fa-twitter-square"></i>
                  </a>
                </li>
                <li>
                  <a href="https://www.youtube.com/channel/UCBIszjY9PlMl7_TogSeDGyw" target="_blank" rel="noopener noreferrer">
                    <i className="fab fa-youtube"></i>
                  </a>
                </li>
                <li>
                  <a href="https://www.instagram.com/greenrooms.in/" target="_blank" rel="noopener noreferrer">
                    <i className="fab fa-instagram"></i>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

