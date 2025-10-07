import React from 'react';
import { motion } from 'motion/react';
import { TrendingUp, PieChart, BarChart3, Filter } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';

export function PortfolioPage() {
  const portfolioStats = [
    { value: '2.5B', label: 'FCFA sous gestion', icon: TrendingUp },
    { value: '50+', label: 'Projets actifs', icon: PieChart },
    { value: '4', label: 'Secteurs clés', icon: BarChart3 },
    { value: '15%', label: 'Rendement moyen', icon: Filter }
  ];

  const investments = [
    {
      name: 'Ferme Agro-Moderne du Sine',
      sector: 'Agrobusiness',
      amount: '500M FCFA',
      status: 'Actif',
      year: '2023',
      description: 'Développement d\'une ferme moderne de 1000 hectares'
    },
    {
      name: 'Clinique Spécialisée Dakar',
      sector: 'Santé',
      amount: '300M FCFA',
      status: 'Actif',
      year: '2023',
      description: 'Centre médical spécialisé en cardiologie'
    },
    {
      name: 'Parc Solaire de Thiès',
      sector: 'Énergie',
      amount: '800M FCFA',
      status: 'En cours',
      year: '2024',
      description: 'Installation solaire de 50 MW'
    },
    {
      name: 'Autoroute Mbour-Fatick',
      sector: 'Infrastructure',
      amount: '1.2B FCFA',
      status: 'En cours',
      year: '2024',
      description: 'Construction de 60 km d\'autoroute'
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
            <h1 className="text-4xl md:text-6xl mb-6 tracking-tight">Notre Portefeuille</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Vue d'ensemble de nos investissements stratégiques et leur impact
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {portfolioStats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="text-center p-6">
                  <CardContent className="p-0">
                    <stat.icon className="w-8 h-8 text-emerald-600 mx-auto mb-4" />
                    <div className="text-3xl text-slate-900 dark:text-white mb-2">{stat.value}</div>
                    <div className="text-slate-600 dark:text-slate-300">{stat.label}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <h2 className="text-3xl text-slate-900 dark:text-white mb-8">Investissements Clés</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {investments.map((investment, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-slate-900 dark:text-white">{investment.name}</CardTitle>
                      <Badge className={investment.status === 'Actif' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>
                        {investment.status}
                      </Badge>
                    </div>
                    <div className="flex space-x-4 text-sm text-slate-600 dark:text-slate-400">
                      <span>{investment.sector}</span>
                      <span>•</span>
                      <span>{investment.year}</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600 dark:text-slate-300 mb-4">{investment.description}</p>
                    <div className="text-xl text-emerald-600 dark:text-emerald-400">{investment.amount}</div>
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