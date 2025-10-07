import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Briefcase, Users, Handshake, Calendar, MapPin, ArrowRight, Filter, Search } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

export function OpportunitiesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  const opportunities = [
    {
      id: 1,
      title: 'Chargé d\'Investissement Senior',
      type: 'job',
      category: 'Emploi',
      description: 'Nous recherchons un chargé d\'investissement expérimenté pour rejoindre notre équipe.',
      location: 'Dakar, Sénégal',
      deadline: '30 Janvier 2024',
      status: 'open',
      requirements: ['Master en Finance/Économie', '5+ années d\'expérience', 'Anglais/Français courant'],
      icon: Briefcase,
      color: 'bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400'
    },
    {
      id: 2,
      title: 'Appel à Manifestation d\'Intérêt - Agrobusiness',
      type: 'call',
      category: 'Manifestation d\'intérêt',
      description: 'Recherche de partenaires pour des projets innovants dans le secteur agricole.',
      location: 'National',
      deadline: '15 Février 2024',
      status: 'open',
      requirements: ['Expérience secteur agricole', 'Capital minimum 500M FCFA', 'Entreprise certifiée'],
      icon: Users,
      color: 'bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400'
    },
    {
      id: 3,
      title: 'Partenariat Fonds d\'Infrastructure',
      type: 'partnership',
      category: 'Partenariat',
      description: 'Opportunité de co-investissement dans le développement d\'infrastructures.',
      location: 'Régional',
      deadline: '28 Février 2024',
      status: 'open',
      requirements: ['Fonds institutionnel', 'Track record infrastructure', 'Minimum 1B FCFA'],
      icon: Handshake,
      color: 'bg-purple-100 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400'
    },
    {
      id: 4,
      title: 'Analyste Financier Junior',
      type: 'job',
      category: 'Emploi',
      description: 'Poste d\'analyste financier pour accompagner nos équipes d\'investissement.',
      location: 'Dakar, Sénégal',
      deadline: '20 Janvier 2024',
      status: 'closing',
      requirements: ['Master en Finance', '2+ années d\'expérience', 'Maîtrise Excel/Power BI'],
      icon: Briefcase,
      color: 'bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400'
    },
    {
      id: 5,
      title: 'Consultant en Évaluation de Projets',
      type: 'call',
      category: 'Consultation',
      description: 'Mission de conseil pour l\'évaluation de projets d\'investissement.',
      location: 'Télétravail possible',
      deadline: '10 Mars 2024',
      status: 'open',
      requirements: ['PhD ou MBA', '10+ années expérience', 'Expertise évaluation projets'],
      icon: Users,
      color: 'bg-orange-100 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400'
    }
  ];

  const filterOptions = [
    { value: 'all', label: 'Toutes les offres' },
    { value: 'job', label: 'Offres d\'emploi' },
    { value: 'call', label: 'Appels à candidatures' },
    { value: 'partnership', label: 'Partenariats' }
  ];

  const filteredOpportunities = opportunities.filter(opp => {
    const matchesSearch = opp.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         opp.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || opp.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'open':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">Ouvert</Badge>;
      case 'closing':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400">Bientôt fermé</Badge>;
      case 'closed':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400">Fermé</Badge>;
      default:
        return null;
    }
  };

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
            <h1 className="text-4xl md:text-6xl mb-6 tracking-tight">
              Offres & Opportunités
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Rejoignez FONSIS ou collaborez avec nous pour transformer l'économie sénégalaise. 
              Découvrez nos offres d'emploi, appels à candidatures et opportunités de partenariat.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex items-center space-x-4 w-full md:w-auto">
              <div className="relative flex-1 md:w-80">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                <Input
                  placeholder="Rechercher une opportunité..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="w-48">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {filterOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="text-sm text-slate-600 dark:text-slate-400">
              {filteredOpportunities.length} opportunité(s) trouvée(s)
            </div>
          </div>
        </div>
      </section>

      {/* Opportunities Grid */}
      <section className="py-20 bg-slate-50 dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredOpportunities.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <div className="text-slate-400 mb-4">
                <Search className="w-16 h-16 mx-auto" />
              </div>
              <h3 className="text-xl text-slate-600 dark:text-slate-300 mb-2">
                Aucune opportunité trouvée
              </h3>
              <p className="text-slate-500 dark:text-slate-400">
                Essayez de modifier vos critères de recherche ou filtres.
              </p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {filteredOpportunities.map((opportunity, index) => (
                <motion.div
                  key={opportunity.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                    <CardHeader>
                      <div className="flex items-start justify-between mb-4">
                        <div className={`${opportunity.color} p-3 rounded-xl`}>
                          <opportunity.icon className="w-6 h-6" />
                        </div>
                        {getStatusBadge(opportunity.status)}
                      </div>
                      <CardTitle className="text-xl text-slate-900 dark:text-white mb-2">
                        {opportunity.title}
                      </CardTitle>
                      <Badge variant="secondary" className="w-fit">
                        {opportunity.category}
                      </Badge>
                    </CardHeader>
                    <CardContent>
                      <p className="text-slate-600 dark:text-slate-300 mb-6">
                        {opportunity.description}
                      </p>
                      
                      <div className="space-y-3 mb-6">
                        <div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                          <MapPin className="w-4 h-4 mr-2" />
                          {opportunity.location}
                        </div>
                        <div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                          <Calendar className="w-4 h-4 mr-2" />
                          Date limite: {opportunity.deadline}
                        </div>
                      </div>

                      <div className="mb-6">
                        <h4 className="text-sm text-slate-700 dark:text-slate-300 mb-3">
                          Critères principaux:
                        </h4>
                        <ul className="space-y-1">
                          {opportunity.requirements.slice(0, 3).map((req, reqIndex) => (
                            <li key={reqIndex} className="text-sm text-slate-600 dark:text-slate-400 flex items-center">
                              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-2 flex-shrink-0"></span>
                              {req}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex gap-3">
                        <Button className="flex-1 bg-blue-900 hover:bg-blue-800 text-white">
                          Postuler
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                        <Button variant="outline" className="px-4">
                          Détails
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl text-slate-900 dark:text-white mb-6">
              Pourquoi rejoindre FONSIS ?
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              FONSIS offre un environnement de travail stimulant et des opportunités 
              uniques de contribuer au développement économique du Sénégal.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { value: '50+', label: 'Collaborateurs', icon: Users },
              { value: '15+', label: 'Partenaires', icon: Handshake },
              { value: '2.5B+', label: 'FCFA gérés', icon: Briefcase },
              { value: '5', label: 'Secteurs d\'activité', icon: Calendar }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="bg-gradient-to-br from-blue-100 to-emerald-100 dark:from-blue-900/20 dark:to-emerald-900/20 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="text-3xl text-slate-900 dark:text-white mb-2">{stat.value}</div>
                <div className="text-slate-600 dark:text-slate-300">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-emerald-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl mb-6">
              Restez informé(e) de nos opportunités
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Abonnez-vous à notre newsletter pour recevoir en priorité 
              nos nouvelles offres d'emploi et opportunités de collaboration.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <Input
                placeholder="Votre adresse email"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/70"
              />
              <Button 
                className="bg-white text-blue-900 hover:bg-slate-100 whitespace-nowrap"
              >
                S'abonner
              </Button>
            </div>
            <p className="text-sm text-blue-200 mt-4">
              Nous respectons votre vie privée. Désinscription possible à tout moment.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}