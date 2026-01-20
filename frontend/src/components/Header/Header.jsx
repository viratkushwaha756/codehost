import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import './Header.css';

const Header = () => {
  const { user, userType, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      {/* TOP BAR */}
      <div className="container-fluid topbar">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-5 col-md-5 col-sm-12 col-12">
              <ul className="contact-information">
                <li>
                  <a href="tel:9998882000">
                    <i className="fa fa-phone-alt"></i>
                    <span> 9998882000</span>
                  </a>
                </li>
                <li>
                  <a href="mailto:info@intellihost.in">
                    <i className="fa fa-envelope"></i>
                    <span> info@intellihost.in</span>
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-lg-7 col-md-7 col-sm-12 col-12 user-login-mobile-view mt-2 mt-md-0">
              <ul className="user-login d-flex align-items-center justify-content-md-end">
                {user ? (
                  <>
                    {userType === 'user' && (
                      <>
                        <li>
                          <Link to="/user/contact-requests" className="btn btn-warning">
                            <i className="fa fa-eye icon-light"></i> Contact Requests
                          </Link>
                        </li>
                        <li>
                          <Link to="/user/favorite-properties" className="btn btn-warning">
                            <i className="fa fa-heart icon-red"></i> Favorites
                          </Link>
                        </li>
                      </>
                    )}
                    <li>
                      <Link to={userType === 'user' ? '/user/profile' : '/partner/profile'}>
                        <i className="fa fa-user"></i> Profile
                      </Link>
                    </li>
                    <li>
                      <button onClick={handleLogout}>
                        <i className="fa fa-sign-out-alt"></i> Logout
                      </button>
                    </li>
                  </>
                ) : (
                  <>
                    <li>
                      <Link to="/login">
                        <i className="fa fa-sign-in-alt"></i> Login
                      </Link>
                    </li>
                    <li>
                      <Link to="/register">
                        <i className="fa fa-user-plus"></i> Register
                      </Link>
                    </li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN HEADER */}
      <header className="header">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-3 col-md-3 col-sm-4 col-6">
              <Link to="/">
                <img
                  src="/images/logo1.png"
                  className="logo"
                  alt="Intellihost"
                  title="Intellihost"
                />
              </Link>
            </div>

            <div className="col-lg-9 col-md-9 col-sm-8 col-6">
              <nav className="navbar navbar-expand-lg navbar-light float-right">
                <button
                  className="navbar-toggler"
                  type="button"
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                  <span className="navbar-toggler-icon"></span>
                </button>

                <div className={`collapse navbar-collapse ${isMenuOpen ? 'show' : ''}`}>
                  <ul className="navbar-nav">
                    <li className="nav-item">
                      <Link className="nav-link" to="/">Home</Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/about-us">About Us</Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/our-services">Our Services</Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/partner/post-property">Post Property</Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/post-requirements">Post Requirement</Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/contact-us">Contact</Link>
                    </li>
                  </ul>
                </div>
              </nav>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
