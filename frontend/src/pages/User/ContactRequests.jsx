import React, { useState, useEffect } from 'react';
import api from '../../utils/api';
import './User.css';

const ContactRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const res = await api.get('/api/users/contact-requests');
      setRequests(res.data.data);
    } catch (error) {
      console.error('Error fetching contact requests:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center">Loading...</div>;
  }

  return (
    <div className="contact-requests-page">
      <div className="page-title">
        <div className="container">
          <h1>Contact Requests</h1>
        </div>
      </div>
      <div className="container mt-4">
        {requests.length === 0 ? (
          <div className="text-center">
            <p>No contact requests yet.</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th>Property</th>
                  <th>Owner</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((request) => (
                  <tr key={request._id}>
                    <td>{request.property?.title}</td>
                    <td>{request.owner?.name}</td>
                    <td>
                      <span className={`badge badge-${request.status === 'viewed' ? 'success' : 'warning'}`}>
                        {request.status}
                      </span>
                    </td>
                    <td>{new Date(request.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ContactRequests;

