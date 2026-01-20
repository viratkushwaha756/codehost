import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../utils/api';
import PropertyCard from '../../components/PropertyCard/PropertyCard.jsx';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  const [properties, setProperties] = useState([]);
  const [searchForm, setSearchForm] = useState({
    property_type: 'all',
    location: '',
    city: ''
  });
  const [locations, setLocations] = useState([]);

  useEffect(() => {
    fetchLatestProperties();
    fetchLocations();
  }, []);

  const fetchLatestProperties = async () => {
    try {
      const res = await api.get('/api/properties?limit=6&sort=createdAt&order=desc');
      // For now, use mock data to match the image
      setProperties([
        {
          _id: '1',
          title: 'Bhadra PC',
          propertyId: '7891695',
          propertyType: 'pc',
          location: {
            city: 'Ahmedabad',
            address: 'Near IIM Bridge, RJ College, Vastrapur, Ahmedabad, Gujarat'
          },
          accommodationFor: 'male',
          priceRange: { min: '7000.00' },
          featured: true,
          images: [{ url: '/images/p1.jpg' }]
        },
        {
          _id: '2',
          title: 'Maruti Girls PC',
          propertyId: '2278639',
          propertyType: 'pc',
          location: {
            city: 'Gandhinagar',
            address: 'Behind D-Mart, Sector-26, Gandhinagar, Gujarat'
          },
          accommodationFor: 'female',
          priceRange: { min: '6000.00' },
          featured: true,
          images: [{ url: '/images/p2.jpg' }]
        },
        {
          _id: '3',
          title: 'Yadunandan Boys PC',
          propertyId: '2815307',
          propertyType: 'pc',
          location: {
            city: 'Ahmedabad',
            address: 'Opposite Anand Party Plot, Opposite Kalupur Bank, Bopal, Ahmedabad, Gujarat'
          },
          accommodationFor: 'male',
          priceRange: { min: '5000.00' },
          featured: true,
          images: [{ url: '/images/p3.jpg' }]
        }
      ]);
    } catch (error) {
      console.error('Error fetching properties:', error);
      // Fallback to mock data
      setProperties([
        {
          _id: '1',
          title: 'Bhadra PC',
          propertyId: '7891695',
          propertyType: 'pc',
          location: {
            city: 'Ahmedabad',
            address: 'Near IIM Bridge, RJ College, Vastrapur, Ahmedabad, Gujarat'
          },
          accommodationFor: 'male',
          priceRange: { min: '7000.00' },
          featured: true,
          images: [{ url: '/images/p1.jpg' }]
        },
        {
          _id: '2',
          title: 'Maruti Girls PC',
          propertyId: '2278639',
          propertyType: 'pc',
          location: {
            city: 'Gandhinagar',
            address: 'Behind D-Mart, Sector-26, Gandhinagar, Gujarat'
          },
          accommodationFor: 'female',
          priceRange: { min: '6000.00' },
          featured: true,
          images: [{ url: '/images/p2.jpg' }]
        },
        {
          _id: '3',
          title: 'Yadunandan Boys PC',
          propertyId: '2815307',
          propertyType: 'pc',
          location: {
            city: 'Ahmedabad',
            address: 'Opposite Anand Party Plot, Opposite Kalupur Bank, Bopal, Ahmedabad, Gujarat'
          },
          accommodationFor: 'male',
          priceRange: { min: '5000.00' },
          featured: true,
          images: [{ url: '/images/p3.jpg' }]
        }
      ]);
    }
  };

  const fetchLocations = async () => {
    try {
      setLocations([
        { value: 'ahmedabad', label: 'Ahmedabad' },
        { value: 'gandhinagar', label: 'Gandhinagar' },
        { value: 'surat', label: 'Surat' }
      ]);
    } catch (error) {
      console.error('Error fetching locations:', error);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchForm.property_type !== 'all') {
      params.append('property_type', searchForm.property_type);
    }
    if (searchForm.location) {
      params.append('location', searchForm.location);
    }
    if (searchForm.city) {
      params.append('city', searchForm.city);
    }
    navigate(`/properties?${params.toString()}`);
  };

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: true
  };

  const propertySliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };

  const handleImageError = (e) => {
    console.log('Image error:', e.target.src);
    const fallbackImages = [
      '/images/p1.jpg',
      '/images/p2.jpg',
      '/images/p3.jpg',
      '/images/p4.jpg',
      '/images/p5.jpg',
      '/images/p6.jpg',
      '/images/p7.jpg',
      '/images/p8.jpg',
      '/images/p9.jpg',
      '/images/p10.jpg'
    ];

    const currentSrc = e.target.src;
    const filename = currentSrc.split('/').pop();
    let currentIndex = fallbackImages.findIndex(img => img.includes(filename));
    if (currentIndex === -1) currentIndex = 0;

    const nextIndex = (currentIndex + 1) % fallbackImages.length;
    e.target.src = fallbackImages[nextIndex];
    e.target.onerror = null;
  };

  return (
    <div className="home-page">
      {/* Hero Slider */}
      <div className="slider">
        <Slider {...sliderSettings}>
          <div>
            <img
              src="/images/p3.jpg"
              alt="Save your time, money & efforts"
              className="d-block w-100 slider-image"
              onError={handleImageError}
              loading="lazy"
            />
          </div>
          <div>
            <img
              src="/images/p5.jpg"
              alt="Find a PG, Corporate PG, Hostel or Studio Apartment"
              className="d-block w-100 slider-image"
              onError={handleImageError}
              loading="lazy"
            />
          </div>
          <div>
            <img
              src="/images/p8.jpg"
              alt="Verified properties for safe stay"
              className="d-block w-100 slider-image"
              onError={handleImageError}
              loading="lazy"
            />
          </div>
          <div>
            <img
              src="/images/pg2.jpeg"
              alt="No brokerage, direct owner contact"
              className="d-block w-100 slider-image"
              onError={handleImageError}
              loading="lazy"
            />
          </div>
        </Slider>

        <div className="search-accomodation">
          <div className="searchbox-inner">
            <h3>Search For Accommodation</h3>
            <h1>
              Easiest way to find a PG, corporate PG, hostel & studio room for long term stay
            </h1>
            <form name="frmSearch" className="frmSearch" id="frmSearch" onSubmit={handleSearch}>
              <div className="input-group">
                <select
                  className="form-control"
                  name="property_type"
                  value={searchForm.property_type}
                  onChange={(e) => setSearchForm({ ...searchForm, property_type: e.target.value })}
                >
                  <option value="all">All Properties</option>
                  <option value="pg">PG</option>
                  <option value="hostel">Hostel</option>
                  <option value="corporate_pg">Corporate PG</option>
                  <option value="studio">Studio Apartment</option>
                </select>
                <input
                  type="text"
                  className="form-control"
                  name="location"
                  placeholder="Enter location"
                  value={searchForm.location}
                  onChange={(e) => setSearchForm({ ...searchForm, location: e.target.value })}
                />
                <div className="input-group-append">
                  <button type="submit" className="search-btn">
                    Search
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Latest Properties Section - Exactly like image */}
      <div className="container-fluid recent-property py-5" style={{ background: '#f9f9f9' }}>
        <div className="container">
          <div className="row mb-4">
            <div className="col-12">
              <h2 className="section-title" style={{
                fontSize: '28px',
                fontWeight: '700',
                color: '#333',
                textAlign: 'center',
                marginBottom: '30px',
                position: 'relative'
              }}>
                Latest Properties
                <div style={{
                  width: '60px',
                  height: '3px',
                  background: '#029036',
                  margin: '10px auto 0',
                  borderRadius: '2px'
                }}></div>
              </h2>
            </div>
          </div>

          <div className="row">
            {properties.map((property, index) => (
              <div className="col-lg-4 col-md-6 mb-4" key={property._id}>
                <div className="latest-property-card" style={{
                  background: '#fff',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  boxShadow: '0 2px 15px rgba(0,0,0,0.08)',
                  transition: 'all 0.3s ease',
                  height: '100%'
                }}>
                  {/* Property Image Section */}
                  <div style={{ position: 'relative' }}>
                    <img
                      src={property.images?.[0]?.url || `/images/p${(index % 3) + 1}.jpg`}
                      alt={property.title}
                      style={{
                        width: '100%',
                        height: '220px',
                        objectFit: 'cover'
                      }}
                      onError={handleImageError}
                    />

                    {/* PC Badge */}
                    <div style={{
                      position: 'absolute',
                      top: '15px',
                      left: '15px',
                      background: 'rgba(0,0,0,0.7)',
                      color: '#fff',
                      padding: '3px 12px',
                      fontSize: '12px',
                      fontWeight: '600',
                      borderRadius: '3px',
                      textTransform: 'uppercase'
                    }}>
                      PC
                    </div>

                    {/* New Arrival Badge */}
                    {property.featured && (
                      <div style={{
                        position: 'absolute',
                        top: '15px',
                        right: '0',
                        background: '#ff8400',
                        color: '#fff',
                        padding: '3px 15px 3px 10px',
                        fontSize: '12px',
                        fontWeight: '600',
                        borderRadius: '3px 0 0 3px',
                        textTransform: 'uppercase'
                      }}>
                        New Arrival
                      </div>
                    )}
                  </div>

                  {/* Property Details */}
                  <div style={{ padding: '20px' }}>
                    {/* Property Title */}
                    <h3 style={{
                      fontSize: '20px',
                      fontWeight: '700',
                      color: '#333',
                      marginBottom: '8px',
                      lineHeight: '1.3'
                    }}>
                      {property.title}
                    </h3>

                    {/* Property ID */}
                    <div style={{
                      fontSize: '14px',
                      color: '#666',
                      marginBottom: '12px',
                      fontWeight: '500'
                    }}>
                      #{property.propertyId}
                    </div>

                    {/* Property Type and Location */}
                    <div style={{
                      fontSize: '16px',
                      fontWeight: '600',
                      color: '#333',
                      marginBottom: '15px',
                      textTransform: 'uppercase'
                    }}>
                      PC In {property.location?.city}
                    </div>

                    {/* Address with icon */}
                    <div style={{
                      fontSize: '14px',
                      color: '#666',
                      marginBottom: '20px',
                      lineHeight: '1.5',
                      minHeight: '42px',
                      display: 'flex',
                      alignItems: 'flex-start'
                    }}>
                      <span style={{ color: '#029036', marginRight: '8px', fontSize: '16px' }}>🔍</span>
                      {property.location?.address}
                    </div>

                    {/* Accommodation and Price Section */}
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      borderTop: '1px solid #eee',
                      paddingTop: '15px',
                      marginTop: 'auto'
                    }}>
                      <div style={{ flex: 1 }}>
                        <div style={{
                          fontSize: '12px',
                          color: '#666',
                          marginBottom: '5px',
                          fontWeight: '500'
                        }}>
                          Accommodation For:
                        </div>
                        <div style={{
                          fontSize: '14px',
                          fontWeight: '600',
                          color: property.accommodationFor === 'male' ? '#007bff' :
                            property.accommodationFor === 'female' ? '#e83e8c' : '#333'
                        }}>
                          {property.accommodationFor === 'male' ? 'Male' :
                            property.accommodationFor === 'female' ? 'Female' : 'Both'}
                        </div>
                      </div>

                      <div style={{ flex: 1, textAlign: 'right' }}>
                        <div style={{
                          fontSize: '12px',
                          color: '#666',
                          marginBottom: '5px',
                          fontWeight: '500'
                        }}>
                          Price start from:
                        </div>
                        <div style={{
                          fontSize: '18px',
                          fontWeight: '700',
                          color: '#029036'
                        }}>
                          ₹ {property.priceRange?.min || 'N/A'}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* View All Button */}
          <div className="row mt-4">
            <div className="col-12 text-center">
              <Link
                to="/properties"
                style={{
                  display: 'inline-block',
                  background: '#029036',
                  color: '#fff',
                  padding: '12px 30px',
                  borderRadius: '5px',
                  fontWeight: '600',
                  textDecoration: 'none',
                  fontSize: '16px',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = '#027a2f';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = '#029036';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                View all →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Post Property / Requirement */}
      <div className="container pt-5">
        <div className="row">
          <div className="col-lg-6 col-md-6 col-sm-12 col-12 mb-3">
            <Link to="/partner/post-property">
              <div className="home-post_property">
                <h4>Are you PG, Corporate PG, Hostel & Studio Room Owner?</h4>
                <h2>POST YOUR PROPERTY</h2>
                <p className="btn-post-property">Click Here</p>
              </div>
            </Link>
          </div>
          <div className="col-lg-6 col-md-6 col-sm-12 col-12 mb-3">
            <Link to="/post-requirements">
              <div className="home-post_property">
                <h4>Are you PG, Corporate PG, Hostel & Studio Room Seeker?</h4>
                <h2>POST YOUR REQUIREMENT</h2>
                <p className="btn-post-property">Click Here</p>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Why Choose Intellihost */}
      <div className="container-fluid why-choose pt-10 pb-10">
        <div className="container">
          <h2 style={{ fontSize: '25px', fontWeight: 600, textAlign: 'center', marginBottom: '47px', textTransform: 'capitalize' }}>
            Why Choose Intellihost?
          </h2>
          <div className="row">
            <div className="col-lg-3 col-md-3 col-sm-6">
              <div className="roomboxes">
                <img
                  src="/images/p1.jpg"
                  alt="Hassel Free Room Search"
                  className="img-fluid"
                  onError={(e) => {
                    e.target.src = '/images/p2.jpg';
                    e.target.onerror = null;
                  }}
                />
                <h5>Hassel Free Room Search</h5>
              </div>
            </div>
            <div className="col-lg-3 col-md-3 col-sm-6">
              <div className="roomboxes">
                <img
                  src="/images/p4.jpg"
                  alt="Save Time and Effort"
                  className="img-fluid"
                  onError={(e) => {
                    e.target.src = '/images/p6.jpg';
                    e.target.onerror = null;
                  }}
                />
                <h5>Save Time and Effort</h5>
              </div>
            </div>
            <div className="col-lg-3 col-md-3 col-sm-6">
              <div className="roomboxes">
                <img
                  src="/images/p7.jpg"
                  alt="Verified Property"
                  className="img-fluid"
                  onError={(e) => {
                    e.target.src = '/images/p9.jpg';
                    e.target.onerror = null;
                  }}
                />
                <h5>Verified Property</h5>
              </div>
            </div>
            <div className="col-lg-3 col-md-3 col-sm-6">
              <div className="roomboxes">
                <img
                  src="/images/p10.jpg"
                  alt="No Brokerage"
                  className="img-fluid"
                  onError={(e) => {
                    e.target.src = '/images/pg.jpg';
                    e.target.onerror = null;
                  }}
                />
                <h5>No Brokerage</h5>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;