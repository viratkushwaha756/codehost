import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header.jsx';
import Footer from './components/Footer/Footer.jsx';
import Home from './pages/Home/Home.jsx';
import Properties from './pages/Properties/Properties.jsx';
import PropertyDetail from './pages/PropertyDetail/PropertyDetail.jsx';
import Login from './pages/Auth/Login.jsx';
import Register from './pages/Auth/Register.jsx';
import PartnerLogin from './pages/Auth/PartnerLogin.jsx';
import PartnerRegister from './pages/Auth/PartnerRegister.jsx';
import ForgotPassword from './pages/ForgotPassword/ForgotPassword.jsx';
import ResetPassword from './pages/ResetPassword/ResetPassword.jsx';
import UserProfile from './pages/User/UserProfile.jsx';
import FavoriteProperties from './pages/User/FavoriteProperties.jsx';
import ContactRequests from './pages/User/ContactRequests.jsx';
import Bookings from './pages/User/Bookings.jsx';
import PartnerProfile from './pages/Partner/PartnerProfile.jsx';
import PartnerProperties from './pages/Partner/PartnerProperties.jsx';
import PostProperty from './pages/Partner/PostProperty.jsx';
import PostRequirement from './pages/PostRequirement/PostRequirement.jsx';
import AboutUs from './pages/AboutUs/AboutUs.jsx';
import ContactUs from './pages/ContactUs/ContactUs.jsx';
import OurServices from './pages/OurServices/OurServices.jsx';
import HowItWorks from './pages/HowItWorks/HowItWorks.jsx';
import MissionVision from './pages/MissionVision/MissionVision.jsx';
import Packages from './pages/Packages/Packages.jsx';
import FAQ from './pages/FAQ/FAQ.jsx';
import Terms from './pages/Terms/Terms.jsx';
import Privacy from './pages/Privacy/Privacy.jsx';
import Blog from './pages/Blog/Blog.jsx';
import NotFound from './pages/NotFound/NotFound.jsx';
import PackagePurchase from './pages/Payment/PackagePurchase.jsx';
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute.jsx';
import WhatsAppButton from './components/WhatsAppButton/WhatsAppButton.jsx';
import ScrollToTop from './components/ScrollToTop/ScrollToTop.jsx';
import './App.css';

function App() {
  useEffect(() => {
    // Register service worker
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/service-worker.js')
        .then((reg) => {
          console.log('Service Worker registered:', reg);
        })
        .catch((err) => {
          console.log('Service Worker registration failed:', err);
        });
    }
  }, []);

  return (
    <Router>
      <div className="App">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/properties" element={<Properties />} />
            <Route path="/property/:id" element={<PropertyDetail />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password/:token" element={<ResetPassword />} />
            <Route path="/partner/login" element={<PartnerLogin />} />
            <Route path="/partner/register" element={<PartnerRegister />} />
            <Route path="/user/profile" element={<ProtectedRoute><UserProfile /></ProtectedRoute>} />
            <Route path="/user/favorite-properties" element={<ProtectedRoute requiredUserType="user"><FavoriteProperties /></ProtectedRoute>} />
            <Route path="/user/contact-requests" element={<ProtectedRoute requiredUserType="user"><ContactRequests /></ProtectedRoute>} />
            <Route path="/user/bookings" element={<ProtectedRoute requiredUserType="user"><Bookings /></ProtectedRoute>} />
            <Route path="/partner/profile" element={<ProtectedRoute requiredUserType="partner"><PartnerProfile /></ProtectedRoute>} />
            <Route path="/partner/properties" element={<ProtectedRoute requiredUserType="partner"><PartnerProperties /></ProtectedRoute>} />
            <Route path="/partner/post-property" element={<ProtectedRoute requiredUserType="partner"><PostProperty /></ProtectedRoute>} />
            <Route path="/post-requirements" element={<PostRequirement />} />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/contact-us" element={<ContactUs />} />
            <Route path="/our-services" element={<OurServices />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/our-mission-vission" element={<MissionVision />} />
            <Route path="/packages" element={<Packages />} />
            <Route path="/payment/package/:packageId" element={<ProtectedRoute requiredUserType="user"><PackagePurchase /></ProtectedRoute>} />
            <Route path="/faqs/:type" element={<FAQ />} />
            <Route path="/terms-of-use" element={<Terms />} />
            <Route path="/privacy-policy" element={<Privacy />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
        <ScrollToTop />
      </div>
    </Router>
  );
}

export default App;

