import React from 'react';
import { motion } from 'motion/react';
import { Quote } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function DirectorMessagePage() {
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
            <h1 className="text-4xl md:text-6xl mb-6 tracking-tight">Mot du Directeur Général</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Vision stratégique et engagement pour l'avenir économique du Sénégal
            </p>
          </motion.div>
        </div>
      </section>

      {/* Director Message */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            {/* Director Photo */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="lg:col-span-1"
            >
              <Card className="overflow-hidden">
                <CardContent className="p-0">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1573164574511-73c773193279?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwYnVzaW5lc3MlMjB0ZWFtJTIwbWVldGluZ3xlbnwxfHx8fDE3NTk1OTg5NjV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Directeur Général FONSIS"
                    className="w-full h-96 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-xl text-slate-900 dark:text-white mb-2">
                      M. Amadou BA
                    </h3>
                    <p className="text-slate-600 dark:text-slate-300">
                      Directeur Général de FONSIS
                    </p>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                      En fonction depuis 2020
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Message Content */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <div className="relative">
                <Quote className="absolute -top-4 -left-4 w-12 h-12 text-emerald-200 dark:text-emerald-700" />
                <div className="relative z-10 space-y-6">
                  <div className="bg-emerald-50 dark:bg-emerald-900/20 p-8 rounded-2xl border-l-4 border-emerald-500">
                    <p className="text-lg text-slate-700 dark:text-slate-300 italic leading-relaxed mb-4">
                      "FONSIS incarne la vision d'un Sénégal prospère et autonome, capable de mobiliser 
                      ses propres ressources pour financer son développement. Nous sommes les gardiens 
                      d'un patrimoine commun que nous faisons fructifier au bénéfice des générations 
                      présentes et futures."
                    </p>
                    <p className="text-slate-600 dark:text-slate-400">
                      — Amadou BA, Directeur Général
                    </p>
                  </div>

                  <div className="prose prose-lg dark:prose-invert max-w-none">
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      Depuis ma prise de fonction à la tête de FONSIS, j'ai eu l'honneur de diriger 
                      une équipe exceptionnelle dans sa mission de transformation économique du Sénégal. 
                      Notre approche se fonde sur trois piliers fondamentaux : l'excellence dans la 
                      sélection des investissements, la création de valeur durable et l'impact social positif.
                    </p>

                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      Le contexte économique mondial nous offre aujourd'hui des opportunités uniques. 
                      L'Afrique est en marche, et le Sénégal doit saisir sa chance de devenir un hub 
                      économique régional. FONSIS joue un rôle catalyseur en identifiant et en soutenant 
                      les secteurs porteurs de notre économie : l'agrobusiness, la santé, les infrastructures 
                      et l'énergie.
                    </p>

                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      Notre stratégie 2024-2030 s'articule autour de l'innovation, de la digitalisation 
                      et du développement durable. Nous ne nous contentons pas d'investir ; nous accompagnons, 
                      nous formons, nous créons les conditions d'un écosystème entrepreneurial dynamique 
                      et résilient.
                    </p>

                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      Je lance un appel à tous les entrepreneurs, aux investisseurs et aux partenaires 
                      qui partagent notre vision : ensemble, construisons le Sénégal de demain. 
                      FONSIS est votre partenaire de confiance pour transformer les ambitions en réalités 
                      économiques concrètes.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Key Figures */}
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
              Bilan de mandat
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300">
              Les réalisations de FONSIS sous la direction actuelle
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { value: '2.5B', label: 'FCFA investis', sublabel: 'depuis 2020' },
              { value: '30+', label: 'Nouveaux projets', sublabel: 'financés' },
              { value: '15', label: 'Partenariats', sublabel: 'stratégiques' },
              { value: '5000+', label: 'Emplois', sublabel: 'créés/préservés' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6 bg-white dark:bg-slate-900 rounded-2xl shadow-lg"
              >
                <div className="text-3xl md:text-4xl text-emerald-600 dark:text-emerald-400 mb-2">
                  {stat.value}
                </div>
                <div className="text-slate-900 dark:text-white mb-1">{stat.label}</div>
                <div className="text-sm text-slate-500 dark:text-slate-400">{stat.sublabel}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision 2030 */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-emerald-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl mb-6">
              Vision 2030 : Un Sénégal émergent
            </h2>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              "Notre ambition est de faire de FONSIS le fonds souverain de référence en Afrique de l'Ouest, 
              reconnu pour l'excellence de ses investissements et son impact transformateur sur l'économie sénégalaise. 
              D'ici 2030, nous visons à gérer un portefeuille de 5 milliards de FCFA et à avoir contribué 
              à la création de plus de 50 000 emplois directs et indirects."
            </p>
            <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm">
              <p className="text-lg italic">
                "L'avenir du Sénégal se construit aujourd'hui, et FONSIS en est l'un des architectes privilégiés."
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}