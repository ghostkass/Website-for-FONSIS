import React from 'react';
import { motion } from 'motion/react';
import { Calendar, User, Tag } from 'lucide-react';
import { Card, CardContent, CardHeader } from '../ui/card';
import { Badge } from '../ui/badge';

export function NewsPage() {
  const news = [
    {
      title: 'FONSIS lance un nouveau fonds dédié aux infrastructures vertes',
      excerpt: 'Le fonds souverain annonce la création d\'un véhicule d\'investissement spécialisé dans les infrastructures durables.',
      date: '15 Mars 2024',
      author: 'Équipe Communication',
      category: 'Investissement',
      image: 'https://images.unsplash.com/photo-1708268511967-4eb66de6cc70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZW5lZ2FsJTIwaW5mcmFzdHJ1Y3R1cmUlMjBkZXZlbG9wbWVudHxlbnwxfHx8fDE3NTk1OTg5Njh8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Partenariat stratégique avec la Banque Mondiale',
      excerpt: 'Signature d\'un accord de coopération pour le financement de projets de développement rural.',
      date: '10 Mars 2024',
      author: 'Direction Générale',
      category: 'Partenariat',
      image: 'https://images.unsplash.com/photo-1573164574511-73c773193279?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwYnVzaW5lc3MlMjB0ZWFtJTIwbWVldGluZ3xlbnwxfHx8fDE3NTk1OTg5NjV8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Lancement de l\'appel à projets pour l\'agrobusiness',
      excerpt: 'FONSIS ouvre une nouvelle session de candidatures pour les entrepreneurs du secteur agricole.',
      date: '5 Mars 2024',
      author: 'Équipe Investissement',
      category: 'Opportunité',
      image: 'https://images.unsplash.com/photo-1715092717322-99c369824121?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBmaW5hbmNpYWwlMjBidWlsZGluZyUyMHNlbmVnYWwlMjBhZnJpY2F8ZW58MXx8fHwxNzU5NTk4OTYzfDA&ixlib=rb-4.1.0&q=80&w=1080'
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
            <h1 className="text-4xl md:text-6xl mb-6 tracking-tight">Actualités</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Suivez les dernières nouvelles et développements de FONSIS
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {news.map((article, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                  <div className="aspect-video bg-slate-200 dark:bg-slate-700 rounded-t-lg overflow-hidden">
                    <img 
                      src={article.image} 
                      alt={article.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardHeader>
                    <Badge className="w-fit mb-3" variant="secondary">
                      {article.category}
                    </Badge>
                    <h3 className="text-lg text-slate-900 dark:text-white line-clamp-2">
                      {article.title}
                    </h3>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600 dark:text-slate-300 mb-4 line-clamp-3">
                      {article.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {article.date}
                      </div>
                      <div className="flex items-center">
                        <User className="w-4 h-4 mr-1" />
                        {article.author}
                      </div>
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