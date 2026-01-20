import React from 'react';
import './AboutUs.css';

const AboutUs = () => {
  return (
    <div className="about-us-page">
      <div className="page-title">
        <div className="container">
          <h1>About Us</h1>
        </div>
      </div>
      <div className="container mt-4">
        <div className="row">
          <div className="col-md-12">
            <div className="about-content">
              <h2>Welcome to Intellihost</h2>
              <p>
                Intellihost is a leading platform for finding the best Paying Guest accommodations, 
                Hostels, Corporate PG, and Studio Rooms. We make it easy for you to find your perfect 
                accommodation without any brokerage fees.
              </p>
              <h3>Our Mission</h3>
              <p>
                Our mission is to provide a hassle-free experience for both property seekers and 
                property owners. We aim to connect people with their ideal accommodation while 
                saving time, money, and effort.
              </p>
              <h3>Why Choose Us?</h3>
              <ul>
                <li>Hassle-free room search</li>
                <li>Save time and effort</li>
                <li>Verified properties</li>
                <li>No brokerage fees</li>
                <li>Wide range of options</li>
                <li>Easy booking process</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;


