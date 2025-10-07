import React from 'react';
import { motion } from 'motion/react';
import { TrendingUp, Users, Building, Zap } from 'lucide-react';
import { Card, CardContent } from '../ui/card';

export function ImpactPage() {
  const impacts = [
    { icon: TrendingUp, value: '2.5B+', label: 'FCFA investis', description: 'Capital mobilisé depuis 2012' },
    { icon: Users, value: '5000+', label: 'Emplois créés', description: 'Directs et indirects' },
    { icon: Building, value: '50+', label: 'Projets financés', description: 'Dans tous les secteurs' },
    { icon: Zap, value: '15%', label: 'Croissance PIB', description: 'Contribution estimée' }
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
            <h1 className="text-4xl md:text-6xl mb-6 tracking-tight">Nos Impacts</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Mesurer notre contribution au développement économique et social du Sénégal
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {impacts.map((impact, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full text-center p-6">
                  <CardContent className="p-0">
                    <div className="bg-gradient-to-br from-blue-100 to-emerald-100 dark:from-blue-900/20 dark:to-emerald-900/20 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <impact.icon className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div className="text-3xl text-slate-900 dark:text-white mb-2">{impact.value}</div>
                    <div className="text-lg text-slate-700 dark:text-slate-300 mb-2">{impact.label}</div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">{impact.description}</div>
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