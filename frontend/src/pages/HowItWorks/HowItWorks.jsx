import React from 'react';
import './HowItWorks.css';

const HowItWorks = () => {
  const steps = [
    {
      number: 1,
      title: 'Search By Location',
      description: 'Search for properties in your preferred location using our easy search tool.',
      image: '/storage/uploads/thumb/500_500_img0304202013431585921401.png'
    },
    {
      number: 2,
      title: 'Mark your favorite',
      description: 'Save properties you like to your favorites list for easy access later.',
      image: '/storage/uploads/thumb/500_500_favorite-property (3)1.png'
    },
    {
      number: 3,
      title: 'Call To Owner',
      description: 'Contact property owners directly through our platform without any middlemen.',
      image: '/storage/uploads/thumb/500_500_Call-to-owner (2).png'
    },
    {
      number: 4,
      title: 'Visit Selected Properties',
      description: 'Schedule visits to the properties that match your requirements.',
      image: '/storage/uploads/thumb/500_500_Visit-selected-properties.png'
    },
    {
      number: 5,
      title: 'Complete your booking',
      description: 'Finalize your booking and move into your new accommodation hassle-free.',
      image: '/storage/uploads/thumb/500_500_img2602202013431582724623.png'
    }
  ];

  return (
    <div className="how-it-works-page">
      <div className="page-title">
        <div className="container">
          <h1>How It Works</h1>
        </div>
      </div>
      <div className="container mt-4">
        <div className="row">
          {steps.map((step) => (
            <div key={step.number} className="col-lg-4 col-md-6 mb-4">
              <div className="step-box">
                <div className="step-numeric-box">{step.number}</div>
                <div className="step-image">
                  <img src={step.image} alt={step.title} className="img-fluid" />
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;


