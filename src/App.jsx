import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CoreNexaLanding from './components/CoreNexaLanding';
import DemoModal from './components/DemoModal';
import AuthPage from './components/AuthPage';
import ProtectedRoute from './components/ProtectedRoute';
import HRDashboard from './components/HRDashboard';
import FinanceDashboard from './components/FinanceDashboard';
import CRMDashboard from './components/CRMDashboard';
import MarketingDashboard from './components/MarketingDashboard';
import OverviewDashboard from './components/OverviewDashboard';
import SettingsDashboard from './components/SettingsDashboard';
import SalesDashboard from './components/SalesDashboard';
import ProfilePage from './components/ProfilePage';
import UnauthorizedPage from './components/UnauthorizedPage';

import LevelOneInterviews from './components/LevelOneInterviews';
import AIInterviewsPortal from './components/AIInterviewsPortal';
import AIRecruitmentEngine from './components/AIRecruitmentEngine';
import HRFAQBot from './components/HRFAQBot';
import DocumentCollection from './components/DocumentCollection';
import OfferLetters from './components/OfferLetters';
import LeaveApprovals from './components/LeaveApprovals';
import PayrollProcessing from './components/PayrollProcessing';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import './App.css';

function LandingPage({ onOpenDemo }) {
  return <CoreNexaLanding />;
}

export default function App() {
  const [demoOpen, setDemoOpen] = useState(false);

  // Intersection Observer for fade-in animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    const observe = () => {
      document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el));
    };

    observe();
    // Re-observe on route changes
    const mutObserver = new MutationObserver(observe);
    mutObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutObserver.disconnect();
    };
  }, []);

  return (
    <Router>
      <ThemeProvider>
        <AuthProvider>
          <Routes>
            {/* ── Public routes ── */}
            <Route path="/" element={<LandingPage onOpenDemo={() => setDemoOpen(true)} />} />
            <Route path="/login" element={<AuthPage />} />
            <Route path="/unauthorized" element={<UnauthorizedPage />} />

            {/* ── Any authenticated user ── */}
            <Route path="/dashboard" element={<ProtectedRoute><OverviewDashboard /></ProtectedRoute>} />
            <Route path="/dashboard/settings" element={<ProtectedRoute><SettingsDashboard /></ProtectedRoute>} />
            <Route path="/dashboard/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />

            {/* ── Department-specific routes (Management OR matching department) ── */}
            <Route path="/dashboard/hr" element={
              <ProtectedRoute allowedRoles={['Management']} allowedDepartments={['HR']}>
                <HRDashboard />
              </ProtectedRoute>
            } />

            <Route path="/dashboard/hr/interviews" element={
              <ProtectedRoute allowedRoles={['Management']} allowedDepartments={['HR']}>
                <AIInterviewsPortal />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/hr/ai-recruitment" element={
              <ProtectedRoute allowedRoles={['Management']} allowedDepartments={['HR']}>
                <AIRecruitmentEngine />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/hr/faq" element={
              <ProtectedRoute allowedRoles={['Management']} allowedDepartments={['HR']}>
                <HRFAQBot />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/hr/docs" element={
              <ProtectedRoute allowedRoles={['Management']} allowedDepartments={['HR']}>
                <DocumentCollection />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/hr/offers" element={
              <ProtectedRoute allowedRoles={['Management']} allowedDepartments={['HR']}>
                <OfferLetters />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/hr/leaves" element={
              <ProtectedRoute allowedRoles={['Management']} allowedDepartments={['HR']}>
                <LeaveApprovals />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/hr/payroll" element={
              <ProtectedRoute allowedRoles={['Management']} allowedDepartments={['HR']}>
                <PayrollProcessing />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/finance" element={
              <ProtectedRoute allowedRoles={['Management']} allowedDepartments={['Finance']}>
                <FinanceDashboard />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/sales" element={
              <ProtectedRoute allowedRoles={['Management']} allowedDepartments={['Sales']}>
                <SalesDashboard />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/marketing" element={
              <ProtectedRoute allowedRoles={['Management']} allowedDepartments={['Marketing']}>
                <MarketingDashboard />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/crm" element={
              <ProtectedRoute allowedRoles={['Management']} allowedDepartments={['CRM', 'Sales']}>
                <CRMDashboard />
              </ProtectedRoute>
            } />
          </Routes>
          <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} />
        </AuthProvider>
      </ThemeProvider>
    </Router>
  );
}
