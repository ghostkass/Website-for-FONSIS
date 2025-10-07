import React from 'react';
import { motion } from 'motion/react';
import { Facebook, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { Button } from './ui/button';
import logo from '../img/logo.png';
import { PageType } from '../App';

interface FooterProps {
  onNavigate: (page: PageType) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'À propos',
      links: [
        { label: 'Présentation', page: 'presentation' as PageType },
        { label: 'Gouvernance', page: 'governance' as PageType },
        { label: 'Équipe', page: 'team' as PageType },
        { label: 'Partenaires', page: 'partners' as PageType }
      ]
    },
    {
      title: 'Investissements',
      links: [
        { label: 'Notre Portefeuille', page: 'portfolio' as PageType },
        { label: 'Agrobusiness', page: 'agrobusiness' as PageType },
        { label: 'Santé & Pharma', page: 'health' as PageType },
        { label: 'Infrastructures', page: 'infrastructure' as PageType }
      ]
    },
    {
      title: 'Ressources',
      links: [
        { label: 'Actualités', page: 'news' as PageType },
        { label: 'Documentation', page: 'documentation' as PageType },
        { label: 'FAQ', page: 'faq' as PageType },
        { label: 'Opportunités', page: 'opportunities' as PageType }
      ]
    }
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' }
  ];

  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center mb-6 gap-4">
                  <div className="bg-gradient-to-br from-blue-600 via-blue-500 to-emerald-500 p-1.5 rounded-2xl shadow-lg">
                    <div className="rounded-xl px-4 py-3 flex items-center justify-center">
                      <img
                        src={logo}
                        alt="FONSIS"
                        className="h-10 w-auto object-contain"
                      />
                    </div>
                  </div>
                </div>
                
                <p className="text-slate-300 leading-relaxed mb-6 max-w-md">
                  Le Fonds Souverain d'Investissements Stratégiques du Sénégal accompagne 
                  le développement économique du pays à travers des investissements stratégiques 
                  et durables.
                </p>

                {/* Contact Info */}
                <div className="space-y-3">
                  <div className="flex items-center text-slate-300">
                    <MapPin className="w-5 h-5 mr-3 text-emerald-400" />
                    <span className="text-sm">Dakar, Sénégal</span>
                  </div>
                  <div className="flex items-center text-slate-300">
                    <Phone className="w-5 h-5 mr-3 text-emerald-400" />
                    <span className="text-sm">+221 XX XXX XX XX</span>
                  </div>
                  <div className="flex items-center text-slate-300">
                    <Mail className="w-5 h-5 mr-3 text-emerald-400" />
                    <span className="text-sm">contact@fonsis.sn</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Navigation Sections */}
            {footerSections.map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <h4 className="text-white mb-6 tracking-wide">{section.title}</h4>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.page}>
                      <button
                        onClick={() => onNavigate(link.page)}
                        className="text-slate-300 hover:text-emerald-400 transition-colors duration-200 text-sm"
                      >
                        {link.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-slate-800 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-slate-400 text-sm">
              © {currentYear} FONSIS. Tous droits réservés.
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4">
              <span className="text-slate-400 text-sm mr-2">Suivez-nous:</span>
              {socialLinks.map((social) => (
                <Button
                  key={social.label}
                  variant="ghost"
                  size="sm"
                  className="text-slate-400 hover:text-emerald-400 hover:bg-slate-800 p-2"
                  asChild
                >
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                </Button>
              ))}
            </div>

            {/* Legal Links */}
            <div className="flex items-center space-x-6 text-slate-400 text-sm">
              <button 
                onClick={() => onNavigate('contact')}
                className="hover:text-emerald-400 transition-colors duration-200"
              >
                Mentions légales
              </button>
              <button 
                onClick={() => onNavigate('contact')}
                className="hover:text-emerald-400 transition-colors duration-200"
              >
                Confidentialité
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
