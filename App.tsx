import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import News from './pages/News';
import ArticleDetail from './pages/ArticleDetail';
import Careers from './pages/Careers';
import Contact from './pages/Contact';
import Estimator from './pages/Estimator';
import ArchitecturalPlanner from './pages/ArchitecturalPlanner';
import Payment from './pages/Payment';
import PaymentStatus from './pages/PaymentStatus';
import TermsConditions from './pages/TermsConditions';
import RefundPolicy from './pages/RefundPolicy';
import PrivacyPolicy from './pages/PrivacyPolicy';
import NotFound from './pages/NotFound';
import ScrollToTop from './components/ScrollToTop';

const App: React.FC = () => {
  return (
    <HashRouter>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:id" element={<ServiceDetail />} />
          <Route path="/careers" element={<Careers />} />
          {/* <Route path="/contact" element={<Contact />} /> */}
          <Route path="/estimator" element={<Estimator />} />
          <Route path="/architectural-planner" element={<ArchitecturalPlanner />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/payment-status" element={<PaymentStatus />} />
          <Route path="/terms" element={<TermsConditions />} />
          <Route path="/refund-policy" element={<RefundPolicy />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;