import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Moon, Sun, Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import logo from '../img/logo.png';
import { PageType } from '../App';

interface NavigationProps {
  currentPage: PageType;
  onNavigate: (page: PageType) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

interface MenuSection {
  title: string;
  items: Array<{
    label: string;
    page: PageType;
    description?: string;
  }>;
}

export function Navigation({ currentPage, onNavigate, isDarkMode, onToggleDarkMode }: NavigationProps) {
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout>();

  const handleMouseEnter = (menu: string) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setHoveredMenu(menu);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setHoveredMenu(null);
    }, 150);
  };

  const menuSections: Record<string, MenuSection> = {
    'qui-sommes-nous': {
      title: 'Qui sommes-nous',
      items: [
        { label: 'À propos de nous', page: 'about', description: 'Notre vision et mission' },
        { label: 'Présentation', page: 'presentation', description: 'Découvrez FONSIS' },
        { label: 'Mot du DG', page: 'director-message', description: 'Message du Directeur Général' },
        { label: 'Gouvernance', page: 'governance', description: 'Structure organisationnelle' },
        { label: 'Impacts', page: 'impact', description: 'Nos réalisations' },
        { label: 'Équipe', page: 'team', description: 'Notre équipe dirigeante' },
        { label: 'Partenaires', page: 'partners', description: 'Nos partenaires stratégiques' }
      ]
    },
    'portefeuille': {
      title: 'Portefeuille',
      items: [
        { label: 'Notre Portefeuille', page: 'portfolio', description: 'Vue d\'ensemble de nos investissements' },
        { label: 'Activités', page: 'activities', description: 'Nos domaines d\'intervention' },
        { label: 'Fonds & véhicules', page: 'funds', description: 'Instruments de financement' },
        { label: 'Agrobusiness', page: 'agrobusiness', description: 'Secteur agricole et alimentaire' },
        { label: 'Santé & Pharma', page: 'health', description: 'Secteur de la santé' },
        { label: 'Eau & Énergie', page: 'energy', description: 'Infrastructures énergétiques' },
        { label: 'Infrastructures & Transports', page: 'infrastructure', description: 'Développement des infrastructures' }
      ]
    },
    'mediateque': {
      title: 'Médiathèque',
      items: [
        { label: 'Actualités', page: 'news', description: 'Dernières nouvelles' },
        { label: 'La lettre de l\'investisseur', page: 'newsletter', description: 'Notre publication périodique' },
        { label: 'Documentations', page: 'documentation', description: 'Rapports et études' }
      ]
    }
  };

  const simpleNavItems = [
    { label: 'Collaboration', page: 'faq' as PageType },
    { label: 'Offres & Opportunités', page: 'opportunities' as PageType },
    { label: 'Contact', page: 'contact' as PageType }
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/50 dark:bg-slate-900/95 dark:border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div 
              className="flex items-center cursor-pointer group"
              onClick={() => onNavigate('home')}
            >
              <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-emerald-600 p-2 rounded-lg mr-3 group-hover:scale-105 transition-transform duration-200 shadow-sm">
                <img
                  src={logo}
                  alt="FONSIS"
                  className="h-8 w-auto object-contain"
                />
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {/* Mega Menu Items */}
              {Object.entries(menuSections).map(([key, section]) => (
                <div
                  key={key}
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(key)}
                  onMouseLeave={handleMouseLeave}
                >
                  <button className="flex items-center px-4 py-2 text-slate-700 dark:text-slate-300 hover:text-blue-900 dark:hover:text-blue-400 transition-colors duration-200 group">
                    {section.title}
                    <ChevronDown className="ml-1 w-4 h-4 transition-transform duration-200 group-hover:rotate-180" />
                  </button>
                  
                  <AnimatePresence>
                    {hoveredMenu === key && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="absolute top-full left-0 mt-1 w-96 bg-white dark:bg-slate-800 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden"
                      >
                        <div className="p-6">
                          <h3 className="text-blue-900 dark:text-blue-400 text-sm uppercase tracking-wider mb-4">
                            {section.title}
                          </h3>
                          <div className="grid gap-2">
                            {section.items.map((item) => (
                              <button
                                key={item.page}
                                onClick={() => {
                                  onNavigate(item.page);
                                  setHoveredMenu(null);
                                }}
                                className="text-left p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors duration-200 group"
                              >
                                <div className="text-slate-900 dark:text-white group-hover:text-blue-900 dark:group-hover:text-blue-400 transition-colors duration-200">
                                  {item.label}
                                </div>
                                {item.description && (
                                  <div className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                                    {item.description}
                                  </div>
                                )}
                              </button>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}

              {/* Simple Nav Items */}
              {simpleNavItems.map((item) => (
                <button
                  key={item.page}
                  onClick={() => onNavigate(item.page)}
                  className={`px-4 py-2 transition-colors duration-200 ${
                    currentPage === item.page
                      ? 'text-blue-900 dark:text-blue-400'
                      : 'text-slate-700 dark:text-slate-300 hover:text-blue-900 dark:hover:text-blue-400'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Dark Mode Toggle & Mobile Menu */}
            <div className="flex items-center space-x-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={onToggleDarkMode}
                className="text-slate-700 dark:text-slate-300 hover:text-blue-900 dark:hover:text-blue-400"
              >
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                className="lg:hidden text-slate-700 dark:text-slate-300"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-16 left-0 right-0 z-40 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 lg:hidden"
          >
            <div className="max-w-7xl mx-auto px-4 py-6">
              {Object.entries(menuSections).map(([key, section]) => (
                <div key={key} className="mb-6">
                  <h3 className="text-blue-900 dark:text-blue-400 text-sm uppercase tracking-wider mb-3">
                    {section.title}
                  </h3>
                  <div className="grid gap-2 ml-4">
                    {section.items.map((item) => (
                      <button
                        key={item.page}
                        onClick={() => {
                          onNavigate(item.page);
                          setIsMobileMenuOpen(false);
                        }}
                        className="text-left text-slate-700 dark:text-slate-300 hover:text-blue-900 dark:hover:text-blue-400 transition-colors duration-200"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              
              <div className="border-t border-slate-200 dark:border-slate-700 pt-4">
                {simpleNavItems.map((item) => (
                  <button
                    key={item.page}
                    onClick={() => {
                      onNavigate(item.page);
                      setIsMobileMenuOpen(false);
                    }}
                    className="block w-full text-left py-2 text-slate-700 dark:text-slate-300 hover:text-blue-900 dark:hover:text-blue-400 transition-colors duration-200"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
