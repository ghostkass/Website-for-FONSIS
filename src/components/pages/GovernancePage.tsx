import React from 'react';
import { motion } from 'motion/react';
import { Users, Shield, Award, Target } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

export function GovernancePage() {
  const governance = [
    {
      title: 'Conseil d\'Administration',
      members: [
        { name: 'M. Mamadou MOUSTAPHA BA', role: 'Président', organization: 'Ministre des Finances' },
        { name: 'Mme Aïssatou SOW', role: 'Vice-Présidente', organization: 'Expert Indépendant' },
        { name: 'M. Ousmane DIAGNE', role: 'Membre', organization: 'Représentant État' }
      ]
    },
    {
      title: 'Direction Générale',
      members: [
        { name: 'M. Amadou BA', role: 'Directeur Général', organization: 'FONSIS' },
        { name: 'Mme Fatou DIOP', role: 'Directrice Investissements', organization: 'FONSIS' },
        { name: 'M. Ibrahima FALL', role: 'Directeur Financier', organization: 'FONSIS' }
      ]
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
            <h1 className="text-4xl md:text-6xl mb-6 tracking-tight">Gouvernance</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Structure organisationnelle et instances dirigeantes de FONSIS
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {governance.map((body, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <h2 className="text-3xl text-slate-900 dark:text-white mb-8">{body.title}</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {body.members.map((member, memberIndex) => (
                  <Card key={memberIndex}>
                    <CardContent className="p-6 text-center">
                      <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-emerald-100 dark:from-blue-900/20 dark:to-emerald-900/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                        <Users className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                      </div>
                      <h3 className="text-lg text-slate-900 dark:text-white mb-2">{member.name}</h3>
                      <p className="text-emerald-600 dark:text-emerald-400 mb-2">{member.role}</p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">{member.organization}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}