import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '@pages/Home';
import DonorRegistration from '@pages/Donor Registration';
import FindDonors from '@pages/Find Donors';
import BloodRequests from '@pages/Blood Requests';
import BloodBanks from '@pages/Blood Banks';
import AboutUs from '@pages/About Us';
import ContactUs from '@pages/Contact Us';
import UserDashboard from '@pages/User Dashboard';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/register-donor" element={<DonorRegistration />} />
      <Route path="/find-donors" element={<FindDonors />} />
      <Route path="/blood-requests" element={<BloodRequests />} />
      <Route path="/blood-banks" element={<BloodBanks />} />
      <Route path="/about" element={<AboutUs />} />
      <Route path="/contact" element={<ContactUs />} />
      <Route path="/dashboard" element={<UserDashboard />} />
    </Routes>
  );
}