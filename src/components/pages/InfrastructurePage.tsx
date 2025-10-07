import React from 'react';
import { motion } from 'motion/react';
import { Truck } from 'lucide-react';

export function InfrastructurePage() {
  return (
    <div className="min-h-screen pt-16">
      <section className="relative py-20 bg-gradient-to-br from-orange-600 via-amber-700 to-yellow-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl mb-6 tracking-tight">Infrastructures & Transports</h1>
            <p className="text-xl md:text-2xl text-orange-100 max-w-3xl mx-auto leading-relaxed">
              Construire l'avenir du Sénégal par les infrastructures
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Truck className="w-16 h-16 text-orange-500 mx-auto mb-4" />
            <h3 className="text-xl text-slate-600 dark:text-slate-300 mb-2">
              Secteur Infrastructures & Transports
            </h3>
            <p className="text-slate-500 dark:text-slate-400">
              Nos investissements dans les infrastructures de transport et de développement.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}