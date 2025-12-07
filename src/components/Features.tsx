import React from 'react';
import { motion } from 'framer-motion';

const Features: React.FC = () => {
  const features = [
    {
      title: 'Gestion des clients et sites',
      description:
        'Créez et gérez facilement vos fiches clients avec adresses, types de locaux, consignes et fréquences d\'intervention.',
      icon: '👥',
      color: 'from-[#002D62] to-[#00AEEF]',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
    },
    {
      title: 'Planning dynamique',
      description:
        'Organisez vos interventions journalières avec vérification des disponibilités et gestion des absences en temps réel.',
      icon: '📅',
      color: 'from-[#00AEEF] to-[#002D62]',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80',
    },
    {
      title: 'Interface mobile',
      description:
        'Accès complet aux tournées, enregistrement des interventions, signalement de problèmes et ajout de photos sur le terrain.',
      icon: '📱',
      color: 'from-[#333333] to-[#00AEEF]',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80',
    },
    {
      title: 'Suivi en temps réel',
      description:
        'Visualisez l\'état de toutes vos interventions, recevez des notifications instantanées et suivez l\'historique complet.',
      icon: '⚡',
      color: 'from-[#00AEEF] to-[#333333]',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    },
    {
      title: 'Rapports et statistiques',
      description:
        'Générez des rapports détaillés, analysez vos performances et optimisez votre organisation avec des tableaux de bord intuitifs.',
      icon: '📊',
      color: 'from-[#002D62] to-[#333333]',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    },
    {
      title: 'Communication simplifiée',
      description:
        'Communiquez efficacement entre responsables et agents, partagez des informations importantes et coordonnez vos équipes.',
      icon: '💬',
      color: 'from-[#333333] to-[#002D62]',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80',
    },
  ];

  return (
    <section
      id="fonctionnalites"
      className="py-20 sm:py-24 lg:py-32 bg-gradient-to-b from-white to-gray-50"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#002D62] mb-4">
            Fonctionnalités principales
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Une solution complète pour moderniser la gestion de vos interventions
            et améliorer l'efficacité de vos équipes.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />
              </div>
              <div className="p-6">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-[#002D62] mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
              <div className={`absolute top-4 right-4 w-12 h-12 bg-gradient-to-br ${feature.color} rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center`}>
                <span className="text-white text-xl">→</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
