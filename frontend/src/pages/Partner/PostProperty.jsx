import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../utils/api';
import './Partner.css';

const PostProperty = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    propertyType: 'pg',
    description: '',
    location: {
      address: '',
      city: '',
      state: '',
      pincode: ''
    },
    accommodationFor: 'male',
    priceRange: {
      min: '',
      max: ''
    },
    breakfast: {
      included: false,
      price: ''
    }
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData({
        ...formData,
        [parent]: {
          ...formData[parent],
          [child]: type === 'checkbox' ? checked : value
        }
      });
    } else {
      setFormData({
        ...formData,
        [name]: type === 'checkbox' ? checked : value
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/api/properties', formData);
      alert('Property posted successfully!');
      navigate('/partner/properties');
    } catch (error) {
      alert('Error posting property: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="post-property-page">
      <div className="page-title">
        <div className="container">
          <h1>Post Property</h1>
        </div>
      </div>
      <div className="container mt-4">
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="property-form">
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Property Title</label>
                  <input
                    type="text"
                    name="title"
                    className="form-control"
                    value={formData.title}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Property Type</label>
                  <select
                    name="propertyType"
                    className="form-control"
                    value={formData.propertyType}
                    onChange={handleChange}
                    required
                  >
                    <option value="pg">PG</option>
                    <option value="hostel">Hostel</option>
                    <option value="corporate_pg">Corporate PG</option>
                    <option value="studio">Studio</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    name="description"
                    className="form-control"
                    rows="5"
                    value={formData.description}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>
                <div className="form-group">
                  <label>Address</label>
                  <input
                    type="text"
                    name="location.address"
                    className="form-control"
                    value={formData.location.address}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="row">
                  <div className="col-md-6">
                    <div className="form-group">
                      <label>City</label>
                      <input
                        type="text"
                        name="location.city"
                        className="form-control"
                        value={formData.location.city}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-group">
                      <label>State</label>
                      <input
                        type="text"
                        name="location.state"
                        className="form-control"
                        value={formData.location.state}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group">
                  <label>Accommodation For</label>
                  <select
                    name="accommodationFor"
                    className="form-control"
                    value={formData.accommodationFor}
                    onChange={handleChange}
                    required
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="both">Both</option>
                  </select>
                </div>
                <div className="row">
                  <div className="col-md-6">
                    <div className="form-group">
                      <label>Min Price (₹)</label>
                      <input
                        type="number"
                        name="priceRange.min"
                        className="form-control"
                        value={formData.priceRange.min}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-group">
                      <label>Max Price (₹)</label>
                      <input
                        type="number"
                        name="priceRange.max"
                        className="form-control"
                        value={formData.priceRange.max}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                </div>
                <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
                  {loading ? 'Posting...' : 'Post Property'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostProperty;


