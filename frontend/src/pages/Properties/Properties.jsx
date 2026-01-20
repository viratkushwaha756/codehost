import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../../utils/api';
import PropertyCard from '../../components/PropertyCard/PropertyCard.jsx';
import './Properties.css';

const Properties = () => {
  const [searchParams] = useSearchParams();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    property_type: searchParams.get('property_type') || 'all',
    location: searchParams.get('location') || '',
    city: searchParams.get('city') || '',
    accommodation_for: searchParams.get('accommodation_for') || '',
    min_price: searchParams.get('min_price') || '',
    max_price: searchParams.get('max_price') || ''
  });
  const [pagination, setPagination] = useState({
    page: 1,
    total: 0,
    pages: 0
  });

  useEffect(() => {
    fetchProperties();
  }, [filters, pagination.page]);

  const fetchProperties = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: pagination.page,
        limit: 12,
        ...filters
      });
      
      const res = await api.get(`/api/properties?${params.toString()}`);
      setProperties(res.data.data);
      setPagination({
        page: res.data.page,
        total: res.data.total,
        pages: res.data.pages
      });
    } catch (error) {
      console.error('Error fetching properties:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
    setPagination({ ...pagination, page: 1 });
  };

  const handlePageChange = (page) => {
    setPagination({ ...pagination, page });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="properties-page">
      <div className="page-title">
        <div className="container">
          <h1>Properties</h1>
        </div>
      </div>

      <div className="container mt-4">
        <div className="row">
          <div className="col-lg-3">
            <div className="filter-sidebar">
              <h3>Filters</h3>
              <div className="filter-group">
                <label>Property Type</label>
                <select
                  name="property_type"
                  value={filters.property_type}
                  onChange={handleFilterChange}
                  className="form-control"
                >
                  <option value="all">All Properties</option>
                  <option value="pg">PG</option>
                  <option value="hostel">Hostel</option>
                  <option value="corporate_pg">Corporate PG</option>
                </select>
              </div>
              <div className="filter-group">
                <label>Accommodation For</label>
                <select
                  name="accommodation_for"
                  value={filters.accommodation_for}
                  onChange={handleFilterChange}
                  className="form-control"
                >
                  <option value="">All</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="both">Both</option>
                </select>
              </div>
              <div className="filter-group">
                <label>Min Price</label>
                <input
                  type="number"
                  name="min_price"
                  value={filters.min_price}
                  onChange={handleFilterChange}
                  className="form-control"
                  placeholder="Min Price"
                />
              </div>
              <div className="filter-group">
                <label>Max Price</label>
                <input
                  type="number"
                  name="max_price"
                  value={filters.max_price}
                  onChange={handleFilterChange}
                  className="form-control"
                  placeholder="Max Price"
                />
              </div>
            </div>
          </div>
          <div className="col-lg-9">
            {loading ? (
              <div className="text-center">Loading...</div>
            ) : (
              <>
                <div className="property-listing">
                  <div className="row">
                    {properties.map((property) => (
                      <div key={property._id} className="col-md-6 col-lg-4 mb-4">
                        <PropertyCard property={property} />
                      </div>
                    ))}
                  </div>
                </div>
                {pagination.pages > 1 && (
                  <div className="pagination-listing">
                    <ul>
                      {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((page) => (
                        <li key={page} className={page === pagination.page ? 'active' : ''}>
                          <button
                            type="button"
                            onClick={() => handlePageChange(page)}
                            className="page-link"
                          >
                            {page}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Properties;

