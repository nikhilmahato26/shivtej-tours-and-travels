import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MotionConfig } from 'framer-motion';
import { HomePage } from '@/pages/HomePage';

export const App: React.FC = () => {
  return (
    <HelmetProvider>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<HomePage />} />
            <Route path="/services" element={<HomePage />} />
            <Route path="/fleet" element={<HomePage />} />
            <Route path="/destinations" element={<HomePage />} />
            <Route path="/routes" element={<HomePage />} />
            <Route path="/book" element={<HomePage />} />
            <Route path="/contact" element={<HomePage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </MotionConfig>
    </HelmetProvider>
  );
};

export default App;
