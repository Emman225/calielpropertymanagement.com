import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import PremiumLoader from './components/PremiumLoader';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import Properties from './pages/Properties';
import About from './pages/About';
import News from './pages/News';
import FAQ from './pages/FAQ';
import Contact from './pages/Contact';
import LegalNotice from './pages/LegalNotice';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';

// Page wrapper for animations
function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

// Helper component to scroll to top of viewport on route changed and sync titles
function PageSync() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Scroll to top
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }

    // Dynamic French Titles
    const titleMap: Record<string, string> = {
      '/': 'Accueil',
      '/services': 'Nos Services',
      '/proprietes': 'Propriétés de Prestige',
      '/a-propos': 'À Propos',
      '/actualites': 'Actualités & Tendances',
      '/faq': 'Foire Aux Questions',
      '/contact': 'Contactez-nous',
      '/mentions-legales': 'Mentions Légales',
      '/politique-confidentialite': 'Politique de Confidentialité',
      '/conditions-generales': 'Conditions Générales'
    };

    const pageTitle = titleMap[pathname] || 'Caliel Property Management';
    document.title = `${pageTitle} | Caliel - Avec nous, vos projets prennent vie`;
  }, [pathname]);

  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
        <Route path="/services" element={<PageWrapper><Services /></PageWrapper>} />
        <Route path="/proprietes" element={<PageWrapper><Properties /></PageWrapper>} />
        <Route path="/a-propos" element={<PageWrapper><About /></PageWrapper>} />
        <Route path="/actualites" element={<PageWrapper><News /></PageWrapper>} />
        <Route path="/faq" element={<PageWrapper><FAQ /></PageWrapper>} />
        <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
        <Route path="/mentions-legales" element={<PageWrapper><LegalNotice /></PageWrapper>} />
        <Route path="/politique-confidentialite" element={<PageWrapper><PrivacyPolicy /></PageWrapper>} />
        <Route path="/conditions-generales" element={<PageWrapper><TermsOfService /></PageWrapper>} />
        <Route path="*" element={<PageWrapper><Home /></PageWrapper>} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      {/* Premium Initial Global Loader */}
      <PremiumLoader />

      <PageSync />

      {/* Prime Background wrapper */}
      <div className="min-h-screen bg-[#FDFDFD] text-gray-800 flex flex-col justify-between font-sans selection:bg-accent/30 selection:text-primary">

        {/* Shared high-fidelity Header */}
        <Navbar />

        {/* Core dynamic route boundaries */}
        <main className="flex-grow">
          <AnimatedRoutes />
        </main>

        {/* Shared brand Footer and WhatsApp shortcuts */}
        <Footer />
      </div>
    </BrowserRouter>
  );
}
