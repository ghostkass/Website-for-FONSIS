import React from 'react';
import { motion } from 'motion/react';
import { Activity } from 'lucide-react';

export function ActivitiesPage() {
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
            <h1 className="text-4xl md:text-6xl mb-6 tracking-tight">Nos Activités</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Découvrez nos différentes modalités d'investissement et d'accompagnement
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Activity className="w-16 h-16 text-slate-400 mx-auto mb-4" />
            <h3 className="text-xl text-slate-600 dark:text-slate-300 mb-2">
              Page en développement
            </h3>
            <p className="text-slate-500 dark:text-slate-400">
              Contenu détaillé des activités disponible prochainement.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}