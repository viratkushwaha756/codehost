import React, { createContext, useState, useEffect } from 'react';
import api from '../utils/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userType, setUserType] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      fetchUser();
    } else {
      setLoading(false);
    }
  }, []);

  const fetchUser = async () => {
    try {
      const res = await api.get('/api/auth/me');
      setUser(res.data.user);
      setUserType(res.data.userType);
    } catch (error) {
      localStorage.removeItem('token');
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password, isPartner = false) => {
    try {
      const endpoint = isPartner ? '/api/auth/partner/login' : '/api/auth/login';
      const res = await api.post(endpoint, { email, password });
      
      localStorage.setItem('token', res.data.token);
      
      if (isPartner) {
        setUser(res.data.partner);
        setUserType('partner');
      } else {
        setUser(res.data.user);
        setUserType('user');
      }
      
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Login failed'
      };
    }
  };

  const register = async (userData, isPartner = false) => {
    try {
      const endpoint = isPartner ? '/api/auth/partner/register' : '/api/auth/register';
      const res = await api.post(endpoint, userData);
      
      localStorage.setItem('token', res.data.token);
      
      if (isPartner) {
        setUser(res.data.partner);
        setUserType('partner');
      } else {
        setUser(res.data.user);
        setUserType('user');
      }
      
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Registration failed'
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setUserType(null);
  };

  return (
    <AuthContext.Provider value={{
      user,
      userType,
      loading,
      login,
      register,
      logout,
      fetchUser
    }}>
      {children}
    </AuthContext.Provider>
  );
};

