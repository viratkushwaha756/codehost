import React from 'react';
import './OurServices.css';

const OurServices = () => {
  return (
    <div className="our-services-page">
      <div className="page-title">
        <div className="container">
          <h1>Our Services</h1>
        </div>
      </div>
      <div className="container mt-4">
        <div className="row">
          <div className="col-md-4 mb-4">
            <div className="service-box">
              <i className="fa fa-search fa-3x"></i>
              <h3>Property Search</h3>
              <p>Search through thousands of verified properties across multiple cities.</p>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="service-box">
              <i className="fa fa-heart fa-3x"></i>
              <h3>Favorite Properties</h3>
              <p>Save your favorite properties and access them anytime.</p>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="service-box">
              <i className="fa fa-phone fa-3x"></i>
              <h3>Direct Contact</h3>
              <p>Contact property owners directly without any middlemen.</p>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="service-box">
              <i className="fa fa-check-circle fa-3x"></i>
              <h3>Verified Properties</h3>
              <p>All properties are verified for authenticity and quality.</p>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="service-box">
              <i className="fa fa-money-bill fa-3x"></i>
              <h3>No Brokerage</h3>
              <p>Zero brokerage fees. Save money on every booking.</p>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="service-box">
              <i className="fa fa-star fa-3x"></i>
              <h3>Reviews &amp; Ratings</h3>
              <p>Read genuine reviews from previous tenants.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurServices;


