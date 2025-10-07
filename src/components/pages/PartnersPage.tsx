import React from 'react';
import { motion } from 'motion/react';
import { Handshake, Globe, Building, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

export function PartnersPage() {
  const partnerCategories = [
    {
      title: 'Partenaires Institutionnels',
      icon: Building,
      partners: [
        'Banque Mondiale', 'Banque Africaine de Développement', 'Agence Française de Développement',
        'Banque Islamique de Développement', 'Union Européenne'
      ]
    },
    {
      title: 'Partenaires Financiers',
      icon: Globe,
      partners: [
        'BCEAO', 'BRVM', 'Ecobank', 'SGBS', 'CBAO Groupe Attijariwafa Bank'
      ]
    },
    {
      title: 'Partenaires Privés',
      icon: Handshake,
      partners: [
        'Société Générale Capital', 'CDC Group', 'Proparco', 'FMO', 'DEG'
      ]
    },
    {
      title: 'Partenaires Techniques',
      icon: Users,
      partners: [
        'ENDA', 'CNCAS', 'SEDIMA', 'FONGIP', 'ANPEJ'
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
            <h1 className="text-4xl md:text-6xl mb-6 tracking-tight">Nos Partenaires</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Un réseau de partenaires stratégiques pour maximiser notre impact
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {partnerCategories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-3">
                      <div className="bg-gradient-to-br from-blue-100 to-emerald-100 dark:from-blue-900/20 dark:to-emerald-900/20 p-3 rounded-xl">
                        <category.icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                      </div>
                      <span className="text-slate-900 dark:text-white">{category.title}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {category.partners.map((partner, partnerIndex) => (
                        <div
                          key={partnerIndex}
                          className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg text-slate-700 dark:text-slate-300"
                        >
                          {partner}
                        </div>
                      ))}
                    </div>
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