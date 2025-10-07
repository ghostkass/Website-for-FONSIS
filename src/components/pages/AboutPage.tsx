import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Target, Eye, Award, ChevronRight } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { PageType } from '../../App';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface AboutPageProps {
  onNavigate: (page: PageType) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const sections = [
    {
      title: 'Présentation',
      description: 'Notre histoire et notre mission',
      page: 'presentation' as PageType,
      icon: '📋'
    },
    {
      title: 'Mot du Directeur Général',
      description: 'Vision et stratégie de la direction',
      page: 'director-message' as PageType,
      icon: '💼'
    },
    {
      title: 'Gouvernance',
      description: 'Structure organisationnelle et instances',
      page: 'governance' as PageType,
      icon: '🏛️'
    },
    {
      title: 'Impacts',
      description: 'Nos réalisations et résultats',
      page: 'impact' as PageType,
      icon: '📊'
    },
    {
      title: 'Équipe',
      description: 'Notre équipe dirigeante',
      page: 'team' as PageType,
      icon: '👥'
    },
    {
      title: 'Partenaires',
      description: 'Nos partenaires stratégiques',
      page: 'partners' as PageType,
      icon: '🤝'
    }
  ];

  const values = [
    {
      icon: Target,
      title: 'Excellence',
      description: 'Nous visons l\'excellence dans tous nos investissements et partenariats.'
    },
    {
      icon: Eye,
      title: 'Transparence',
      description: 'Nous agissons avec transparence et responsabilité envers nos parties prenantes.'
    },
    {
      icon: Award,
      title: 'Impact',
      description: 'Nous mesurons notre succès par l\'impact positif sur l\'économie sénégalaise.'
    }
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-blue-900 via-slate-900 to-emerald-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1573164574511-73c773193279?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwYnVzaW5lc3MlMjB0ZWFtJTIwbWVldGluZ3xlbnwxfHx8fDE3NTk1OTg5NjV8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="FONSIS Team"
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl mb-6 tracking-tight">
              Qui sommes-nous
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Le Fonds Souverain d'Investissements Stratégiques du Sénégal, 
              acteur majeur du développement économique national.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl text-slate-900 dark:text-white mb-6">
                Notre mission
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                FONSIS a pour mission d'accompagner le développement économique du Sénégal 
                en mobilisant les ressources financières nécessaires pour soutenir des projets 
                stratégiques et structurants.
              </p>
              <p className="text-lg text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
                Nous nous engageons à créer de la valeur économique et sociale durable 
                tout en préservant les intérêts des générations futures.
              </p>
              
              <div className="bg-gradient-to-r from-blue-50 to-emerald-50 dark:from-blue-900/20 dark:to-emerald-900/20 p-6 rounded-xl">
                <h3 className="text-xl text-slate-900 dark:text-white mb-3">Vision 2030</h3>
                <p className="text-slate-700 dark:text-slate-300">
                  Être le fonds souverain de référence en Afrique de l'Ouest, 
                  reconnu pour l'excellence de ses investissements et son impact 
                  transformateur sur l'économie sénégalaise.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1708268511967-4eb66de6cc70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZW5lZ2FsJTIwaW5mcmFzdHJ1Y3R1cmUlMjBkZXZlbG9wbWVudHxlbnwxfHx8fDE3NTk1OTg5Njh8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Infrastructure development"
                className="w-full h-96 object-cover rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/20 to-transparent rounded-2xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Valeurs */}
      <section className="py-20 bg-slate-50 dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl text-slate-900 dark:text-white mb-6">
              Nos valeurs fondamentales
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Ces valeurs guident nos décisions et orientent notre action quotidienne 
              pour servir l'intérêt général du Sénégal.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full text-center p-8 hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-0">
                    <div className="bg-gradient-to-br from-blue-100 to-emerald-100 dark:from-blue-900/20 dark:to-emerald-900/20 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <value.icon className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                    </div>
                    <h3 className="text-xl text-slate-900 dark:text-white mb-4">{value.title}</h3>
                    <p className="text-slate-600 dark:text-slate-300">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Navigation Sections */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl text-slate-900 dark:text-white mb-6">
              Explorez FONSIS en détail
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Découvrez tous les aspects de notre organisation, de notre gouvernance 
              à nos réalisations, en passant par notre équipe et nos partenaires.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sections.map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
                onClick={() => onNavigate(section.page)}
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 group-hover:-translate-y-2">
                  <CardContent className="p-6">
                    <div className="text-4xl mb-4">{section.icon}</div>
                    <h3 className="text-xl text-slate-900 dark:text-white mb-3">{section.title}</h3>
                    <p className="text-slate-600 dark:text-slate-300 mb-4">{section.description}</p>
                    <div className="flex items-center text-blue-600 dark:text-blue-400 group-hover:translate-x-2 transition-transform duration-200">
                      <span className="text-sm">En savoir plus</span>
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-emerald-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl mb-6">
              Rejoignez notre mission
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Découvrez comment FONSIS peut accompagner vos projets d'investissement 
              et contribuer ensemble au développement du Sénégal.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                onClick={() => onNavigate('contact')}
                className="bg-white text-blue-900 hover:bg-slate-100"
              >
                Nous contacter
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                variant="outline"
                size="lg"
                onClick={() => onNavigate('opportunities')}
                className="border-white text-white hover:bg-white hover:text-blue-900"
              >
                Voir les opportunités
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}