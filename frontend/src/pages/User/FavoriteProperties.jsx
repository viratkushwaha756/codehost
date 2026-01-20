import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import api from '../../utils/api';
import PropertyCard from '../../components/PropertyCard/PropertyCard.jsx';
import './User.css';

const FavoriteProperties = () => {
  const { user, fetchUser } = useContext(AuthContext);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFavorites();
  }, []);

  const fetchFavorites = async () => {
    try {
      const res = await api.get('/api/users/favorites');
      setProperties(res.data.data);
    } catch (error) {
      console.error('Error fetching favorites:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFavoriteToggle = () => {
    fetchFavorites();
    fetchUser();
  };

  if (loading) {
    return <div className="text-center">Loading...</div>;
  }

  return (
    <div className="favorite-properties-page">
      <div className="page-title">
        <div className="container">
          <h1>Favorite Properties</h1>
        </div>
      </div>
      <div className="container mt-4">
        {properties.length === 0 ? (
          <div className="text-center">
            <p>No favorite properties yet.</p>
          </div>
        ) : (
          <div className="row">
            {properties.map((property) => (
              <div key={property._id} className="col-md-6 col-lg-4 mb-4">
                <PropertyCard property={property} onFavoriteToggle={handleFavoriteToggle} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FavoriteProperties;

