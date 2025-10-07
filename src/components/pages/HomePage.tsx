import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, TrendingUp, Users, Globe, Lightbulb, ChevronRight, Building, Leaf, Heart, Zap, Truck } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { PageType } from '../../App';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface HomePageProps {
  onNavigate: (page: PageType) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const heroStats = [
    { value: '2.5B+', label: 'FCFA investis', icon: TrendingUp },
    { value: '50+', label: 'Projets financés', icon: Building },
    { value: '15+', label: 'Partenaires', icon: Users },
    { value: '5', label: 'Secteurs clés', icon: Globe }
  ];

  const sectors = [
    {
      title: 'Agrobusiness',
      description: 'Développement de la chaîne de valeur agricole',
      icon: Leaf,
      color: 'from-green-500 to-emerald-600',
      page: 'agrobusiness' as PageType
    },
    {
      title: 'Santé & Pharma',
      description: 'Innovation en santé et industrie pharmaceutique',
      icon: Heart,
      color: 'from-red-500 to-pink-600',
      page: 'health' as PageType
    },
    {
      title: 'Eau & Énergie',
      description: 'Solutions énergétiques durables',
      icon: Zap,
      color: 'from-blue-500 to-cyan-600',
      page: 'energy' as PageType
    },
    {
      title: 'Infrastructures',
      description: 'Développement des infrastructures nationales',
      icon: Truck,
      color: 'from-orange-500 to-amber-600',
      page: 'infrastructure' as PageType
    }
  ];

  const activities = [
    {
      title: 'Projets Fonds de Fonds',
      description: 'Investissement dans des fonds d\'investissement spécialisés'
    },
    {
      title: 'Financement de projet',
      description: 'Financement direct de projets stratégiques'
    },
    {
      title: 'Structuration de développement',
      description: 'Accompagnement dans la structuration d\'investissements'
    },
    {
      title: 'Politique d\'investissement',
      description: 'Définition des orientations stratégiques'
    }
  ];

  const newsItems = [
    {
      title: 'FONSIS lance un nouveau fonds dédié aux infrastructures vertes',
      date: '15 Mars 2024',
      category: 'Investissement'
    },
    {
      title: 'Partenariat stratégique avec la Banque Mondiale',
      date: '10 Mars 2024',
      category: 'Partenariat'
    },
    {
      title: 'Lancement de l\'appel à projets pour l\'agrobusiness',
      date: '5 Mars 2024',
      category: 'Opportunité'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1715092717322-99c369824121?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBmaW5hbmNpYWwlMjBidWlsZGluZyUyMHNlbmVnYWwlMjBhZnJpY2F8ZW58MXx8fHwxNzU5NTk4OTYzfDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="FONSIS Building"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 via-slate-900/60 to-emerald-900/80"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <Badge className="mb-6 bg-emerald-500/20 text-emerald-300 border-emerald-500/30">
              Fonds Souverain du Sénégal
            </Badge>
            <h1 className="text-4xl md:text-6xl lg:text-7xl text-white mb-6 tracking-tight">
              Investir pour
              <span className="block bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
                l'avenir du Sénégal
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-200 max-w-3xl mx-auto leading-relaxed mb-8">
              FONSIS accompagne le développement économique du Sénégal à travers des investissements 
              stratégiques et durables dans les secteurs clés de l'économie nationale.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          >
            <Button 
              size="lg"
              onClick={() => onNavigate('portfolio')}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 text-lg"
            >
              Découvrir notre portefeuille
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button 
              variant="outline"
              size="lg"
              onClick={() => onNavigate('opportunities')}
              className="border-white text-white hover:bg-white hover:text-slate-900 px-8 py-4 text-lg"
            >
              Opportunités d'investissement
            </Button>
          </motion.div>

          {/* Hero Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {heroStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex items-center justify-center mb-3">
                  <stat.icon className="w-8 h-8 text-emerald-400" />
                </div>
                <div className="text-3xl md:text-4xl text-white mb-2">{stat.value}</div>
                <div className="text-slate-300 text-sm md:text-base">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Nos Atouts Section */}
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
              Nos atouts pour transformer l'économie sénégalaise
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              FONSIS se positionne comme un acteur clé du développement économique, 
              alliant expertise financière et vision stratégique pour maximiser l'impact de nos investissements.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Lightbulb,
                title: 'Innovation',
                description: 'Soutien aux entreprises innovantes et aux technologies émergentes'
              },
              {
                icon: Users,
                title: 'Partenariats',
                description: 'Collaboration avec des partenaires nationaux et internationaux'
              },
              {
                icon: TrendingUp,
                title: 'Performance',
                description: 'Recherche constante de rentabilité et d\'impact social'
              },
              {
                icon: Globe,
                title: 'Vision globale',
                description: 'Approche holistique du développement économique'
              }
            ].map((atout, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6"
              >
                <div className="bg-gradient-to-br from-blue-100 to-emerald-100 dark:from-blue-900/20 dark:to-emerald-900/20 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <atout.icon className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl text-slate-900 dark:text-white mb-3">{atout.title}</h3>
                <p className="text-slate-600 dark:text-slate-300">{atout.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Secteurs Section */}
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
              Nos secteurs d'intervention
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              FONSIS concentre ses investissements sur quatre secteurs stratégiques 
              pour accélérer la transformation structurelle de l'économie sénégalaise.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {sectors.map((sector, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
                onClick={() => onNavigate(sector.page)}
              >
                <Card className="h-full overflow-hidden hover:shadow-xl transition-all duration-300 group-hover:-translate-y-2">
                  <CardContent className="p-0">
                    <div className={`bg-gradient-to-br ${sector.color} p-8 text-white`}>
                      <sector.icon className="w-12 h-12 mb-4" />
                      <h3 className="text-xl mb-2">{sector.title}</h3>
                    </div>
                    <div className="p-6">
                      <p className="text-slate-600 dark:text-slate-300 mb-4">{sector.description}</p>
                      <div className="flex items-center text-blue-600 dark:text-blue-400 group-hover:translate-x-2 transition-transform duration-200">
                        <span className="text-sm">En savoir plus</span>
                        <ChevronRight className="w-4 h-4 ml-1" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Activités Section */}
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
                Nos activités d'investissement
              </h2>
              <p className="text-xl text-slate-600 dark:text-slate-300 mb-8">
                FONSIS déploie une stratégie d'investissement diversifiée pour maximiser 
                l'impact économique et social de ses interventions.
              </p>
              
              <div className="space-y-6">
                {activities.map((activity, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start space-x-4"
                  >
                    <div className="bg-emerald-100 dark:bg-emerald-900/20 p-2 rounded-lg mt-1">
                      <ArrowRight className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <div>
                      <h3 className="text-lg text-slate-900 dark:text-white mb-2">{activity.title}</h3>
                      <p className="text-slate-600 dark:text-slate-300">{activity.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <Button 
                onClick={() => onNavigate('activities')}
                className="mt-8 bg-blue-900 hover:bg-blue-800 text-white"
              >
                Découvrir nos activités
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1573164574511-73c773193279?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwYnVzaW5lc3MlMjB0ZWFtJTIwbWVldGluZ3xlbnwxfHx8fDE3NTk1OTg5NjV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Équipe FONSIS"
                className="w-full h-96 object-cover rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/20 to-transparent rounded-2xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Offres & Opportunités Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-emerald-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl mb-6">
              Opportunités d'investissement et de collaboration
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
              Rejoignez FONSIS dans sa mission de transformation économique. 
              Découvrez nos offres d'emploi, appels à candidatures et opportunités de partenariat.
            </p>
            <Button 
              size="lg"
              onClick={() => onNavigate('opportunities')}
              className="bg-white text-blue-900 hover:bg-slate-100"
            >
              Voir toutes les opportunités
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Actualités Section */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12"
          >
            <div>
              <h2 className="text-3xl md:text-4xl text-slate-900 dark:text-white mb-4">
                Dernières actualités
              </h2>
              <p className="text-xl text-slate-600 dark:text-slate-300">
                Suivez l'évolution de nos investissements et partenariats
              </p>
            </div>
            <Button 
              variant="outline"
              onClick={() => onNavigate('news')}
              className="mt-4 md:mt-0"
            >
              Voir toutes les actualités
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {newsItems.map((news, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <Badge className="mb-4" variant="secondary">
                      {news.category}
                    </Badge>
                    <h3 className="text-lg text-slate-900 dark:text-white mb-3 line-clamp-2">
                      {news.title}
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mb-4">
                      {news.date}
                    </p>
                    <div className="flex items-center text-blue-600 dark:text-blue-400">
                      <span className="text-sm">Lire la suite</span>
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
      <section className="py-20 bg-slate-50 dark:bg-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl text-slate-900 dark:text-white mb-6">
              Investissons ensemble dans l'avenir du Sénégal
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 mb-8">
              Contactez FONSIS pour discuter de vos projets d'investissement 
              et découvrir comment nous pouvons collaborer.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                onClick={() => onNavigate('contact')}
                className="bg-blue-900 hover:bg-blue-800 text-white"
              >
                Nous contacter
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                variant="outline"
                size="lg"
                onClick={() => onNavigate('newsletter')}
              >
                S'abonner à la newsletter
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}