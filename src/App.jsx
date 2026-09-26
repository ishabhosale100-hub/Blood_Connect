import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { ToastContainer } from './components/common/Toast';

// Pages
import { HomePage } from './pages/HomePage';
import { FindBloodPage } from './pages/FindBloodPage';
import { SearchResultsPage } from './pages/SearchResultsPage';
import { BloodBankDetailsPage } from './pages/BloodBankDetailsPage';
import { BloodRequestPage } from './pages/BloodRequestPage';
import { DonorRegistrationPage } from './pages/DonorRegistrationPage';
import { BankInventoryPage } from './pages/BankInventoryPage';
import { AdminPortalPage } from './pages/AdminPortalPage';

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* 1. Home / Landing Page */}
          <Route path="/" element={<HomePage />} />

          {/* 2. Find Blood */}
          <Route path="/find-blood" element={<FindBloodPage />} />

          {/* 3. Search Results */}
          <Route path="/search-results" element={<SearchResultsPage />} />

          {/* 4. Blood Bank Details */}
          <Route path="/blood-bank-details/:id" element={<BloodBankDetailsPage />} />
          <Route path="/blood-bank-details" element={<BloodBankDetailsPage />} />

          {/* 5. Blood Request */}
          <Route path="/blood-request" element={<BloodRequestPage />} />

          {/* 6. Donor Registration */}
          <Route path="/donor-registration" element={<DonorRegistrationPage />} />

          {/* 7. Blood Bank Dashboard */}
          <Route path="/bank-inventory" element={<BankInventoryPage />} />

          {/* 8. Admin Dashboard */}
          <Route path="/admin-portal" element={<AdminPortalPage />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ToastContainer />
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
