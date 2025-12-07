import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const AnimatedCounter: React.FC<{ value: number; suffix?: string }> = ({
  value,
  suffix = '',
}) => {
  const [count, setCount] = React.useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  React.useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const steps = 60;
      const increment = value / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return <span ref={ref}>{Math.floor(count)}{suffix}</span>;
};

const Stats: React.FC = () => {
  const stats = [
    {
      value: 98,
      suffix: '%',
      label: 'Taux de satisfaction',
      icon: '⭐',
      color: 'from-yellow-400 to-orange-500',
    },
    {
      value: 45,
      suffix: '%',
      label: 'Gain de temps',
      icon: '⏱️',
      color: 'from-blue-400 to-cyan-500',
    },
    {
      value: 1200,
      suffix: '+',
      label: 'Interventions traitées',
      icon: '📋',
      color: 'from-green-400 to-emerald-500',
    },
    {
      value: 24,
      suffix: '/7',
      label: 'Disponibilité',
      icon: '🔄',
      color: 'from-purple-400 to-pink-500',
    },
  ];

  return (
    <section className="py-20 sm:py-24 lg:py-32 bg-gradient-to-br from-[#002D62] via-[#003366] to-[#00AEEF] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1552664730-d307ca884978?w=1920&q=80')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Des résultats qui parlent
          </h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Découvrez l'impact de notre solution sur la gestion de vos
            interventions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 lg:p-8 border border-white/20 text-center"
            >
              <div className="text-4xl mb-4">{stat.icon}</div>
              <div className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-2">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-white/80 text-sm sm:text-base font-medium">
                {stat.label}
              </div>
              <div
                className={`mt-4 h-1 bg-gradient-to-r ${stat.color} rounded-full opacity-0 group-hover:opacity-100 transition-opacity`}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
