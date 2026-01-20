import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import api from '../../utils/api';
import './PropertyCard.css';

// Static images for Latest Properties
const staticImages = [
  '/images/a1.JPG',
  '/images/a2.JPG',
  '/images/a3.JPG',
  '/images/a4.JPG'
];

const PropertyCard = ({ property, onFavoriteToggle, index = 0 }) => {
  const { user, userType } = useContext(AuthContext);

  const handleFavorite = async (e) => {
    e.preventDefault();
    if (!user || userType !== 'user') {
      alert('Please login to add to favorites');
      return;
    }

    try {
      const isFavorite = user.favoriteProperties?.includes(property._id);

      if (isFavorite) {
        await api.delete(`/api/users/favorite/${property._id}`);
      } else {
        await api.post(`/api/users/favorite/${property._id}`);
      }

      if (onFavoriteToggle) {
        onFavoriteToggle();
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
    }
  };

  const isFavorite = user?.favoriteProperties?.includes(property._id);

  // IMAGE LOGIC (THIS IS THE ONLY ADDITION)
  const imageSrc =
    property.images?.[0]?.thumbnail ||
    property.images?.[0]?.url ||
    staticImages[index % staticImages.length];

  return (
    <div className="property-box">
      <div>
        <Link to={`/property/${property._id}`}>
          <div className="property-image position-relative">
            <img
              src={imageSrc}
              className="img-fluid"
              alt={property.title}
              title={property.title}
              onError={(e) => {
                e.target.src = '/images/a1.JPG';
                e.target.onerror = null;
              }}
            />

            <div className="accomodate-person">
              {property.propertyType?.toUpperCase() || 'PG'}
            </div>

            {property.featured && (
              <div className="property-ribbon property-ribbon-newarrival">
                <span>New Arrival</span>
              </div>
            )}
          </div>
        </Link>

        <div className="position-relative">
          <div style={{ position: 'absolute', zIndex: 999, bottom: '5px', right: '5px' }}>
            <div
              style={{
                border: '1px solid rgba(211, 211, 211, 0.194)',
                borderRadius: '50%',
                backgroundColor: '#fff'
              }}
            >
              <button
                className="btn add_property"
                onClick={handleFavorite}
                style={{ padding: '9px', height: '23px', width: '38px' }}
                title="Add to favorite"
              >
                <i
                  className={`fas fa-heart ${isFavorite ? 'text-danger' : 'text-warning'}`}
                  style={{ fontSize: '15px' }}
                ></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="property-content">
        <Link to={`/property/${property._id}`} itemProp="url">
          <h3 title={property.title} style={{ color: '#000' }}>
            {property.title}
          </h3>

          <h5 title={`#${property.propertyId}`} style={{ color: '#000' }}>
            #{property.propertyId}
          </h5>

          <h6 style={{ color: '#000' }}>
            {property.propertyType?.toUpperCase()} In {property.location?.city}
          </h6>

          <div className="location">
            <i className="fas fa-map-marker-alt"></i>
            {property.location?.address}
          </div>

          <div className="quantity">
            <ul>
              <li>
                <span>Accommodation For:</span>
                {property.accommodationFor === 'male'
                  ? 'Male'
                  : property.accommodationFor === 'female'
                    ? 'Female'
                    : 'Both'}
              </li>
              <li>
                <span>Price start from:</span>
                <i className="fas fa-rupee-sign"></i>
                {property.priceRange?.min || 'N/A'}
              </li>
            </ul>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default PropertyCard;
