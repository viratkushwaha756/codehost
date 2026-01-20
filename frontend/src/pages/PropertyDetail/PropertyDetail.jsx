import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../utils/api';
import './PropertyDetail.css';

const PropertyDetail = () => {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    fetchProperty();
    fetchReviews();
  }, [id]);

  const fetchProperty = async () => {
    try {
      const res = await api.get(`/api/properties/${id}`);
      setProperty(res.data.data);
    } catch (error) {
      console.error('Error fetching property:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchReviews = async () => {
    try {
      const res = await api.get(`/api/reviews/property/${id}`);
      setReviews(res.data.data);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    }
  };

  if (loading) {
    return <div className="text-center">Loading...</div>;
  }

  if (!property) {
    return <div className="text-center">Property not found</div>;
  }

  return (
    <div className="property-detail-page">
      <div className="page-title">
        <div className="container">
          <h1>{property.title}</h1>
        </div>
      </div>

      <div className="container mt-4">
        <div className="row">
          <div className="col-lg-8">
            <div className="property-images">
              {property.images && property.images.length > 0 ? (
                <img
                  src={property.images[0].url}
                  alt={property.title}
                  className="img-fluid"
                />
              ) : (
                <div className="no-image">No image available</div>
              )}
            </div>

            <div className="property-description mt-4">
              <h3>Description</h3>
              <p>{property.description}</p>
            </div>

            <div className="property-amenities mt-4">
              <h3>Amenities</h3>
              <ul className="amenities-list">
                {property.amenities?.map((amenity, index) => (
                  <li key={index}>
                    <i className="fa fa-check"></i> {amenity.name}
                  </li>
                ))}
              </ul>
            </div>

            <div className="property-reviews mt-4">
              <h3>Reviews</h3>
              {reviews.length > 0 ? (
                reviews.map((review) => (
                  <div key={review._id} className="review-item">
                    <h5>{review.user?.name}</h5>
                    <div className="rating">
                      {Array.from({ length: 5 }, (_, i) => (
                        <i
                          key={i}
                          className={`fa fa-star ${i < review.rating ? 'filled' : ''}`}
                        ></i>
                      ))}
                    </div>
                    <p>{review.comment}</p>
                  </div>
                ))
              ) : (
                <p>No reviews yet</p>
              )}
            </div>
          </div>

          <div className="col-lg-4">
            <div className="property-sidebar">
              <div className="property-info">
                <h4>Property Information</h4>
                <p><strong>Type:</strong> {property.propertyType}</p>
                <p><strong>Location:</strong> {property.location?.address}</p>
                <p><strong>City:</strong> {property.location?.city}</p>
                <p><strong>Price:</strong> ₹{property.priceRange?.min} - ₹{property.priceRange?.max}</p>
              </div>

              <div className="owner-info mt-4">
                <h4>Owner Information</h4>
                <p><strong>Name:</strong> {property.owner?.name}</p>
                <p><strong>Phone:</strong> {property.owner?.phone}</p>
                <button className="btn btn-primary btn-block">Contact Owner</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;

