import React, { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { HomePage } from './components/pages/HomePage';
import { AboutPage } from './components/pages/AboutPage';
import { PresentationPage } from './components/pages/PresentationPage';
import { DirectorMessagePage } from './components/pages/DirectorMessagePage';
import { GovernancePage } from './components/pages/GovernancePage';
import { ImpactPage } from './components/pages/ImpactPage';
import { TeamPage } from './components/pages/TeamPage';
import { PartnersPage } from './components/pages/PartnersPage';
import { PortfolioPage } from './components/pages/PortfolioPage';
import { ActivitiesPage } from './components/pages/ActivitiesPage';
import { FundsPage } from './components/pages/FundsPage';
import { AgrobusinessPage } from './components/pages/AgrobusinessPage';
import { HealthPage } from './components/pages/HealthPage';
import { EnergyPage } from './components/pages/EnergyPage';
import { InfrastructurePage } from './components/pages/InfrastructurePage';
import { FAQPage } from './components/pages/FAQPage';
import { MediaPage } from './components/pages/MediaPage';
import { NewsPage } from './components/pages/NewsPage';
import { NewsletterPage } from './components/pages/NewsletterPage';
import { OpportunitiesPage } from './components/pages/OpportunitiesPage';
import { ContactPage } from './components/pages/ContactPage';
import { motion, AnimatePresence } from 'motion/react';

export type PageType = 
  | 'home' 
  | 'about' 
  | 'presentation'
  | 'director-message'
  | 'governance'
  | 'impact'
  | 'team'
  | 'partners'
  | 'portfolio'
  | 'activities'
  | 'funds'
  | 'agrobusiness'
  | 'health'
  | 'energy'
  | 'infrastructure'
  | 'faq'
  | 'media'
  | 'news'
  | 'newsletter'
  | 'documentation'
  | 'opportunities'
  | 'contact';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={setCurrentPage} />;
      case 'about':
        return <AboutPage onNavigate={setCurrentPage} />;
      case 'presentation':
        return <PresentationPage />;
      case 'director-message':
        return <DirectorMessagePage />;
      case 'governance':
        return <GovernancePage />;
      case 'impact':
        return <ImpactPage />;
      case 'team':
        return <TeamPage />;
      case 'partners':
        return <PartnersPage />;
      case 'portfolio':
        return <PortfolioPage />;
      case 'activities':
        return <ActivitiesPage />;
      case 'funds':
        return <FundsPage />;
      case 'agrobusiness':
        return <AgrobusinessPage />;
      case 'health':
        return <HealthPage />;
      case 'energy':
        return <EnergyPage />;
      case 'infrastructure':
        return <InfrastructurePage />;
      case 'faq':
        return <FAQPage />;
      case 'media':
        return <MediaPage onNavigate={setCurrentPage} />;
      case 'news':
        return <NewsPage />;
      case 'newsletter':
        return <NewsletterPage />;
      case 'opportunities':
        return <OpportunitiesPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-slate-50 to-slate-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <Navigation 
        currentPage={currentPage} 
        onNavigate={setCurrentPage}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
      />
      
      <main className="min-h-screen">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
      
      <Footer onNavigate={setCurrentPage} />
    </div>
  );
}