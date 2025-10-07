import React from 'react';
import { motion } from 'motion/react';
import { Users, Mail } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';

export function TeamPage() {
  const team = [
    { name: 'M. Amadou BA', role: 'Directeur Général', department: 'Direction Générale' },
    { name: 'Mme Fatou DIOP', role: 'Directrice Investissements', department: 'Investissements' },
    { name: 'M. Ibrahima FALL', role: 'Directeur Financier', department: 'Finance' },
    { name: 'Mme Aïcha NDIAYE', role: 'Directrice Juridique', department: 'Juridique' },
    { name: 'M. Moussa SECK', role: 'Directeur Opérations', department: 'Opérations' },
    { name: 'Mme Bineta SARR', role: 'Directrice RH', department: 'Ressources Humaines' }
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
            <h1 className="text-4xl md:text-6xl mb-6 tracking-tight">Notre Équipe</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Une équipe d'experts dédiés au développement économique du Sénégal
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full text-center">
                  <CardContent className="p-6">
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-emerald-100 dark:from-blue-900/20 dark:to-emerald-900/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <Users className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                    </div>
                    <h3 className="text-lg text-slate-900 dark:text-white mb-2">{member.name}</h3>
                    <p className="text-emerald-600 dark:text-emerald-400 mb-2">{member.role}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">{member.department}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <h3 className="text-2xl text-slate-900 dark:text-white mb-6">
              Contactez notre équipe
            </h3>
            <Button className="bg-blue-900 hover:bg-blue-800 text-white">
              <Mail className="w-4 h-4 mr-2" />
              Nous contacter
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}