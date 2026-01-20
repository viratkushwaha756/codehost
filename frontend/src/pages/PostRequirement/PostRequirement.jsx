import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../utils/api';
import './PostRequirement.css';

const PostRequirement = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    propertyType: 'all',
    location: {
      city: '',
      area: '',
      state: ''
    },
    budget: {
      min: '',
      max: ''
    },
    accommodationFor: '',
    requirements: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData({
        ...formData,
        [parent]: {
          ...formData[parent],
          [child]: value
        }
      });
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/api/requirements', formData);
      alert('Requirement posted successfully!');
      navigate('/');
    } catch (error) {
      alert('Error posting requirement: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="post-requirement-page">
      <div className="page-title">
        <div className="container">
          <h1>Post Requirement</h1>
        </div>
      </div>
      <div className="container mt-4">
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="requirement-form">
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Name</label>
                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    className="form-control"
                    value={formData.phone}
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
                    <option value="all">All</option>
                    <option value="pg">PG</option>
                    <option value="hostel">Hostel</option>
                    <option value="corporate_pg">Corporate PG</option>
                    <option value="studio">Studio</option>
                  </select>
                </div>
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
                <div className="form-group">
                  <label>Area</label>
                  <input
                    type="text"
                    name="location.area"
                    className="form-control"
                    value={formData.location.area}
                    onChange={handleChange}
                  />
                </div>
                <div className="row">
                  <div className="col-md-6">
                    <div className="form-group">
                      <label>Min Budget (₹)</label>
                      <input
                        type="number"
                        name="budget.min"
                        className="form-control"
                        value={formData.budget.min}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-group">
                      <label>Max Budget (₹)</label>
                      <input
                        type="number"
                        name="budget.max"
                        className="form-control"
                        value={formData.budget.max}
                        onChange={handleChange}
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
                  >
                    <option value="">Select</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="both">Both</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Requirements</label>
                  <textarea
                    name="requirements"
                    className="form-control"
                    rows="5"
                    value={formData.requirements}
                    onChange={handleChange}
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
                  {loading ? 'Posting...' : 'Post Requirement'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostRequirement;


