import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Target, Users, Globe } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function PresentationPage() {
  const timeline = [
    { year: '2012', event: 'Création de FONSIS', description: 'Établissement du fonds souverain' },
    { year: '2015', event: 'Premiers investissements', description: 'Lancement des premières opérations' },
    { year: '2018', event: 'Expansion régionale', description: 'Extension des activités en Afrique de l\'Ouest' },
    { year: '2021', event: 'Diversification', description: 'Élargissement du portefeuille sectoriel' },
    { year: '2024', event: 'Vision 2030', description: 'Nouvelle stratégie de développement' }
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-blue-900 via-slate-900 to-emerald-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl mb-6 tracking-tight">Présentation</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Découvrez l'histoire, la mission et les objectifs du Fonds Souverain d'Investissements Stratégiques du Sénégal.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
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
                FONSIS a été créé pour catalyser le développement économique du Sénégal en mobilisant 
                des ressources financières stratégiques et en accompagnant les secteurs porteurs de croissance.
              </p>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: Target, title: 'Stratégie', desc: 'Investissements ciblés' },
                  { icon: Users, title: 'Impact', desc: 'Création d\'emplois' },
                  { icon: Globe, title: 'Rayonnement', desc: 'Expansion régionale' },
                  { icon: Calendar, title: 'Durabilité', desc: 'Vision long terme' }
                ].map((item, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <item.icon className="w-8 h-8 text-emerald-600" />
                    <div>
                      <h4 className="text-slate-900 dark:text-white">{item.title}</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1715092717322-99c369824121?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBmaW5hbmNpYWwlMjBidWlsZGluZyUyMHNlbmVnYWwlMjBhZnJpY2F8ZW58MXx8fHwxNzU5NTk4OTYzfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="FONSIS Mission"
                className="w-full h-96 object-cover rounded-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-slate-50 dark:bg-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl text-slate-900 dark:text-white mb-6">
              Notre parcours
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300">
              Une décennie d'engagement au service du développement économique du Sénégal
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-emerald-200 dark:bg-emerald-700"></div>
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`relative flex items-center mb-12 ${
                  index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                }`}
              >
                <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8'}`}>
                  <Card className="p-6">
                    <CardContent className="p-0">
                      <div className="text-2xl text-emerald-600 dark:text-emerald-400 mb-2">
                        {item.year}
                      </div>
                      <h3 className="text-lg text-slate-900 dark:text-white mb-2">
                        {item.event}
                      </h3>
                      <p className="text-slate-600 dark:text-slate-300">
                        {item.description}
                      </p>
                    </CardContent>
                  </Card>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-emerald-500 rounded-full border-4 border-white dark:border-slate-900"></div>
                <div className="w-5/12"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}