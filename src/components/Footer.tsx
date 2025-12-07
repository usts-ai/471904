import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const footerLinks = {
    produit: [
      { label: 'Fonctionnalités', href: '#fonctionnalites' },
      { label: 'Tarifs', href: '#tarifs' },
      { label: 'Sécurité', href: '#securite' },
      { label: 'Mises à jour', href: '#updates' },
    ],
    entreprise: [
      { label: 'À propos', href: '#apropos' },
      { label: 'Blog', href: '#blog' },
      { label: 'Carrières', href: '#carrieres' },
      { label: 'Contact', href: '#contact' },
    ],
    ressources: [
      { label: 'Documentation', href: '#docs' },
      { label: 'Support', href: '#support' },
      { label: 'API', href: '#api' },
      { label: 'Statut', href: '#statut' },
    ],
    legal: [
      { label: 'Mentions légales', href: '#legal' },
      { label: 'Confidentialité', href: '#privacy' },
      { label: 'CGU', href: '#cgu' },
      { label: 'Cookies', href: '#cookies' },
    ],
  };

  const socialLinks = [
    { name: 'LinkedIn', icon: '💼', href: '#' },
    { name: 'Twitter', icon: '🐦', href: '#' },
    { name: 'Facebook', icon: '📘', href: '#' },
    { name: 'Instagram', icon: '📷', href: '#' },
  ];

  return (
    <footer id="contact" className="bg-gradient-to-br from-[#002D62] via-[#003366] to-[#002D62] text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 mb-12">
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-6"
            >
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-[#00AEEF] to-white rounded-lg flex items-center justify-center">
                  <span className="text-[#002D62] font-bold text-xl">N</span>
                </div>
                <span className="text-xl font-bold">NetPro</span>
              </div>
              <p className="text-white/80 text-sm leading-relaxed max-w-md">
                La solution moderne pour gérer vos interventions de nettoyage
                industriel. Simplifiez votre organisation et boostez votre
                productivité.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="flex space-x-4"
            >
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  whileHover={{ scale: 1.2, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
                  aria-label={social.name}
                >
                  <span className="text-xl">{social.icon}</span>
                </motion.a>
              ))}
            </motion.div>
          </div>

          {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIndex * 0.1, duration: 0.6 }}
            >
              <h3 className="font-semibold mb-4 text-lg capitalize">
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link, linkIndex) => (
                  <li key={link.label}>
                    <motion.a
                      href={link.href}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: categoryIndex * 0.1 + linkIndex * 0.05,
                      }}
                      whileHover={{ x: 5, color: '#00AEEF' }}
                      className="text-white/70 hover:text-white text-sm transition-colors block"
                    >
                      {link.label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="border-t border-white/20 pt-8 mt-8"
        >
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <p className="text-white/60 text-sm text-center sm:text-left">
              © {new Date().getFullYear()} NetPro. Tous droits réservés.
            </p>
            <div className="flex space-x-6 text-sm text-white/60">
              <a href="#legal" className="hover:text-white transition-colors">
                Mentions légales
              </a>
              <a href="#privacy" className="hover:text-white transition-colors">
                Confidentialité
              </a>
              <a href="#cgu" className="hover:text-white transition-colors">
                CGU
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
