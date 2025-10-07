import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, ArrowRight } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { PageType } from '../../App';

interface MediaPageProps {
  onNavigate: (page: PageType) => void;
}

export function MediaPage({ onNavigate }: MediaPageProps) {
  const mediaCategories = [
    {
      title: 'Actualités',
      description: 'Dernières nouvelles et communiqués de presse',
      page: 'news' as PageType,
      icon: '📰'
    },
    {
      title: 'La lettre de l\'investisseur',
      description: 'Notre publication périodique',
      page: 'newsletter' as PageType,
      icon: '📧'
    },
    {
      title: 'Documentations',
      description: 'Rapports, études et documents officiels',
      page: 'documentation' as PageType,
      icon: '📋'
    }
  ];

  return (
    <div className="min-h-screen pt-16">
      <section className="relative py-20 bg-gradient-to-br from-blue-900 via-slate-900 to-emerald-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl mb-6 tracking-tight">Médiathèque</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Accédez à toutes nos ressources documentaires et publications
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {mediaCategories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
                onClick={() => onNavigate(category.page)}
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 group-hover:-translate-y-2">
                  <CardContent className="p-8 text-center">
                    <div className="text-4xl mb-4">{category.icon}</div>
                    <h3 className="text-xl text-slate-900 dark:text-white mb-3">{category.title}</h3>
                    <p className="text-slate-600 dark:text-slate-300 mb-6">{category.description}</p>
                    <Button 
                      className="w-full bg-blue-900 hover:bg-blue-800 text-white group-hover:translate-x-1 transition-transform duration-200"
                    >
                      Accéder
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}