import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { MessageSquare } from 'lucide-react';
import Topbar from './components/layout/Topbar';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import StickyLeadBar from './components/ui/StickyLeadBar';
import ExitIntentPopup from './components/ui/ExitIntentPopup';
import Chatbot from './components/ui/Chatbot';

// Lazy load pages
const Home = lazy(() => import('./pages/Home'));
const Solutions = lazy(() => import('./pages/Solutions'));
const Specialties = lazy(() => import('./pages/Specialties'));
const WhyCureBridge = lazy(() => import('./pages/WhyCureBridge'));
const AboutUs = lazy(() => import('./pages/AboutUs'));
const Features = lazy(() => import('./pages/Features'));
const Blog = lazy(() => import('./pages/Blog'));
const FAQ = lazy(() => import('./pages/FAQ'));
const Pricing = lazy(() => import('./pages/Pricing'));
const Support = lazy(() => import('./pages/Support'));
const Contact = lazy(() => import('./pages/Contact'));
const Careers = lazy(() => import('./pages/Careers'));
const Credentialing = lazy(() => import('./pages/Credentialing'));
const SpecialtyDetail = lazy(() => import('./pages/SpecialtyDetail'));
const LocationDetail = lazy(() => import('./pages/LocationDetail'));
const RegionalHub = lazy(() => import('./pages/RegionalHub'));
const FloridaHub = lazy(() => import('./pages/FloridaHub'));
const CaliforniaHub = lazy(() => import('./pages/CaliforniaHub'));
const RevenueRecoveryCampaign = lazy(() => import('./pages/RevenueRecoveryCampaign'));
const TexasVsFlorida = lazy(() => import('./pages/TexasVsFlorida'));
const GamificationHub = lazy(() => import('./pages/GamificationHub'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const Terms = lazy(() => import('./pages/Terms'));

const Loading = () => (
  <div className="min-h-screen flex items-center justify-center bg-soft-ice">
    <div className="w-12 h-12 border-4 border-teal-accent border-t-transparent rounded-full animate-spin"></div>
  </div>
);

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <StickyLeadBar />
        <ExitIntentPopup />
        <Chatbot />
        
        <Topbar />
        <Navbar />
        <main className="flex-grow">
          <Suspense fallback={<Loading />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/solutions" element={<Solutions />} />
              <Route path="/specialties" element={<Specialties />} />
              <Route path="/specialties/:id" element={<SpecialtyDetail />} />
              <Route path="/locations/:city" element={<LocationDetail />} />
              <Route path="/regions/:region" element={<RegionalHub />} />
              <Route path="/regions/florida" element={<FloridaHub />} />
              <Route path="/regions/california" element={<CaliforniaHub />} />
              <Route path="/campaigns/revenue-recovery-2024" element={<RevenueRecoveryCampaign />} />
              <Route path="/campaigns/texas-vs-florida" element={<TexasVsFlorida />} />
              <Route path="/tools/gamification-hub" element={<GamificationHub />} />
              <Route path="/why-cure-bridge" element={<WhyCureBridge />} />
              <Route path="/about" element={<AboutUs />} />
              <Route path="/features" element={<Features />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/support" element={<Support />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/credentialing" element={<Credentialing />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<Terms />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
