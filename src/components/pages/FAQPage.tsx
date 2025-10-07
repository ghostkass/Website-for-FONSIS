import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, ChevronDown, HelpCircle, ArrowRight } from 'lucide-react';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';

export function FAQPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const faqCategories = [
    {
      category: 'Général',
      questions: [
        {
          question: 'Qu\'est-ce que FONSIS ?',
          answer: 'FONSIS (Fonds Souverain d\'Investissements Stratégiques du Sénégal) est un fonds souverain créé pour accompagner le développement économique du Sénégal à travers des investissements stratégiques dans les secteurs clés de l\'économie nationale.'
        },
        {
          question: 'Quelle est la mission de FONSIS ?',
          answer: 'Notre mission est de mobiliser les ressources financières nécessaires pour soutenir des projets stratégiques et structurants, créer de la valeur économique et sociale durable, et préserver les intérêts des générations futures.'
        },
        {
          question: 'Comment FONSIS est-il gouverné ?',
          answer: 'FONSIS est dirigé par un Conseil d\'Administration présidé par le Ministre des Finances et composé de représentants de l\'État, d\'experts indépendants et de personnalités qualifiées. La gestion opérationnelle est assurée par une Direction Générale.'
        }
      ]
    },
    {
      category: 'Investissements',
      questions: [
        {
          question: 'Dans quels secteurs FONSIS investit-il ?',
          answer: 'FONSIS concentre ses investissements sur quatre secteurs stratégiques : l\'Agrobusiness, la Santé & Pharma, l\'Eau & Énergie, et les Infrastructures & Transports. Ces secteurs sont identifiés comme prioritaires pour le développement économique du Sénégal.'
        },
        {
          question: 'Comment soumettre un projet à FONSIS ?',
          answer: 'Les entrepreneurs et entreprises peuvent soumettre leurs projets via notre formulaire en ligne ou en contactant directement nos équipes. Chaque projet est évalué selon nos critères d\'investissement incluant la viabilité économique, l\'impact social et la conformité à notre stratégie sectorielle.'
        },
        {
          question: 'Quels sont les critères d\'éligibilité pour un financement ?',
          answer: 'Les projets doivent présenter un potentiel de rentabilité, avoir un impact positif sur l\'économie sénégalaise, être alignés avec nos secteurs prioritaires, et disposer d\'une équipe de management compétente. Le montant minimum d\'investissement varie selon le secteur.'
        },
        {
          question: 'Quel est le processus d\'évaluation des projets ?',
          answer: 'Le processus comprend une évaluation préliminaire, une due diligence approfondie, une présentation au comité d\'investissement, et une validation finale. Le délai moyen est de 3 à 6 mois selon la complexité du projet.'
        }
      ]
    },
    {
      category: 'Partenariats',
      questions: [
        {
          question: 'Comment devenir partenaire de FONSIS ?',
          answer: 'FONSIS recherche des partenaires stratégiques (fonds d\'investissement, institutions financières, organisations internationales) partageant notre vision. Contactez-nous pour discuter des opportunités de collaboration.'
        },
        {
          question: 'Quels types de partenariats FONSIS propose-t-il ?',
          answer: 'Nous proposons des co-investissements, des partenariats technologiques, des accords de gestion déléguée, et des collaborations dans le cadre de fonds sectoriels spécialisés.'
        },
        {
          question: 'FONSIS investit-il en dehors du Sénégal ?',
          answer: 'FONSIS se concentre principalement sur le marché sénégalais, mais peut considérer des investissements régionaux si ils bénéficient directement à l\'économie sénégalaise ou offrent des synergies stratégiques.'
        }
      ]
    },
    {
      category: 'Carrières',
      questions: [
        {
          question: 'Comment postuler chez FONSIS ?',
          answer: 'Consultez régulièrement notre page "Offres & Opportunités" où nous publions nos offres d\'emploi. Vous pouvez également nous envoyer une candidature spontanée accompagnée de votre CV et lettre de motivation.'
        },
        {
          question: 'Quels profils FONSIS recherche-t-il ?',
          answer: 'Nous recherchons des professionnels expérimentés en finance, investissement, analyse économique, gestion de projets, et développement sectoriel. Une connaissance du marché africain est un plus.'
        },
        {
          question: 'FONSIS propose-t-il des stages ?',
          answer: 'Oui, nous accueillons régulièrement des stagiaires dans le cadre de nos programmes de formation. Les opportunités sont publiées sur notre site et dans les universités partenaires.'
        }
      ]
    }
  ];

  const filteredFAQs = faqCategories.map(category => ({
    ...category,
    questions: category.questions.filter(q =>
      q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.answer.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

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
              Questions fréquentes
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed mb-8">
              Trouvez rapidement les réponses à vos questions sur FONSIS, 
              nos investissements et nos opportunités de collaboration.
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                <Input
                  placeholder="Rechercher dans la FAQ..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 pr-4 py-3 text-lg bg-white/10 border-white/20 text-white placeholder:text-white/70 backdrop-blur-sm"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredFAQs.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <HelpCircle className="w-16 h-16 text-slate-400 mx-auto mb-4" />
              <h3 className="text-xl text-slate-600 dark:text-slate-300 mb-2">
                Aucune question trouvée
              </h3>
              <p className="text-slate-500 dark:text-slate-400 mb-6">
                Essayez avec d'autres mots-clés ou parcourez toutes nos questions.
              </p>
              <Button 
                onClick={() => setSearchTerm('')}
                variant="outline"
              >
                Voir toutes les questions
              </Button>
            </motion.div>
          ) : (
            <div className="space-y-12">
              {filteredFAQs.map((category, categoryIndex) => (
                <motion.div
                  key={category.category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                  viewport={{ once: true }}
                >
                  <h2 className="text-2xl md:text-3xl text-slate-900 dark:text-white mb-8 border-b border-slate-200 dark:border-slate-700 pb-4">
                    {category.category}
                  </h2>
                  
                  <Accordion type="single" collapsible className="space-y-4">
                    {category.questions.map((faq, questionIndex) => (
                      <AccordionItem
                        key={questionIndex}
                        value={`${categoryIndex}-${questionIndex}`}
                        className="border border-slate-200 dark:border-slate-700 rounded-lg px-6"
                      >
                        <AccordionTrigger className="text-left hover:no-underline">
                          <span className="text-lg text-slate-900 dark:text-white">
                            {faq.question}
                          </span>
                        </AccordionTrigger>
                        <AccordionContent className="pt-4 pb-6">
                          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                            {faq.answer}
                          </p>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-16 bg-slate-50 dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                number: '50+', 
                label: 'Questions répondues', 
                desc: 'Les réponses les plus fréquentes' 
              },
              { 
                number: '24h', 
                label: 'Délai de réponse', 
                desc: 'Pour les nouvelles questions' 
              },
              { 
                number: '95%', 
                label: 'Satisfaction', 
                desc: 'Taux de résolution des demandes' 
              }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6"
              >
                <div className="text-3xl md:text-4xl text-emerald-600 dark:text-emerald-400 mb-2">
                  {stat.number}
                </div>
                <div className="text-lg text-slate-900 dark:text-white mb-1">
                  {stat.label}
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  {stat.desc}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-emerald-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl mb-6">
              Vous n'avez pas trouvé votre réponse ?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Notre équipe est à votre disposition pour répondre à toutes vos questions 
              et vous accompagner dans vos démarches.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-white text-blue-900 hover:bg-slate-100"
              >
                Nous contacter
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-blue-900"
              >
                Proposer un projet
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}