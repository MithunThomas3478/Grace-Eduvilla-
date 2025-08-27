import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Layouts
import GuestLayout from '../layouts/GuestLayout';

// Guest Pages
import HomePage from '../pages/guest/HomePage';
import AboutPage from '../pages/guest/AboutPage';
import ContactPage from '../pages/guest/ContactPage';
import FeaturesPage from '../pages/guest/FeaturesPage';
import BoardsPage from '../pages/guest/BoardsPage';

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<GuestLayout />}>
          <Route path="/" element={<HomePage />} />
          
          {/* ഈ റൂട്ടുകളിലെ കമന്റുകൾ നീക്കം ചെയ്യുക */}
          <Route path="/about" element={<AboutPage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/boards" element={<BoardsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;