import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Pages - Auth
import SignIn from '@/pages/SignIn';
import RequestAccess from '@/pages/RequestAccess/RequestAccess';
import ForgetPassword from '@/pages/ForgetPassword';

/**
 * App Routes
 *
 * Defines active application routes for MSP-345 (Sign In), MSP-346 (Request Access),
 * and ForgetPassword. Protected portal routes will be wired in subsequent MSP tasks.
 */
export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Public Auth Routes */}
      <Route path="/signin" element={<SignIn />} />
      <Route path="/request-access" element={<RequestAccess />} />
      <Route path="/forget-password" element={<ForgetPassword />} />

      {/* Fallback Routes */}
      <Route path="/" element={<Navigate to="/signin" replace />} />
      <Route path="*" element={<Navigate to="/signin" replace />} />
    </Routes>
  );
};

export default AppRoutes;
