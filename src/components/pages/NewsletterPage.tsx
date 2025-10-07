import React from 'react';
import { motion } from 'motion/react';
import { Mail, Download, Calendar } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

export function NewsletterPage() {
  const newsletters = [
    {
      title: 'La lettre de l\'investisseur - Édition Q1 2024',
      date: 'Mars 2024',
      description: 'Bilan du premier trimestre et perspectives d\'investissement',
      downloadUrl: '#'
    },
    {
      title: 'La lettre de l\'investisseur - Édition Q4 2023',
      date: 'Décembre 2023',
      description: 'Rétrospective annuelle et stratégie 2024',
      downloadUrl: '#'
    },
    {
      title: 'La lettre de l\'investisseur - Édition Q3 2023',
      date: 'Septembre 2023',
      description: 'Focus sur les investissements en infrastructures',
      downloadUrl: '#'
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
            <h1 className="text-4xl md:text-6xl mb-6 tracking-tight">La lettre de l'investisseur</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Notre publication trimestrielle dédiée aux investisseurs et partenaires
            </p>
          </motion.div>
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="py-16 bg-emerald-50 dark:bg-emerald-900/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Mail className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
            <h2 className="text-3xl text-slate-900 dark:text-white mb-4">
              Abonnez-vous à notre newsletter
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 mb-8">
              Recevez en avant-première nos analyses et insights sur les investissements au Sénégal
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <Input
                placeholder="Votre adresse email"
                className="flex-1"
              />
              <Button className="bg-emerald-600 hover:bg-emerald-700 text-white whitespace-nowrap">
                S'abonner
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Newsletter Archive */}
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
              Archives des éditions
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300">
              Consultez nos précédentes éditions et téléchargez-les gratuitement
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {newsletters.map((newsletter, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle className="text-lg text-slate-900 dark:text-white">
                      {newsletter.title}
                    </CardTitle>
                    <div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                      <Calendar className="w-4 h-4 mr-1" />
                      {newsletter.date}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600 dark:text-slate-300 mb-6">
                      {newsletter.description}
                    </p>
                    <Button 
                      className="w-full bg-blue-900 hover:bg-blue-800 text-white"
                      asChild
                    >
                      <a href={newsletter.downloadUrl} download>
                        <Download className="w-4 h-4 mr-2" />
                        Télécharger (PDF)
                      </a>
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