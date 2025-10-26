'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <footer className="bg-gradient-to-br from-deep-navy to-slate-blue text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {/* Brand Section */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-aqua-accent to-cyan-500 rounded-2xl flex items-center justify-center">
                <span className="text-white font-bold text-2xl">L</span>
              </div>
              <div>
                <h3 className="text-xl font-heading font-bold">LinguaNova</h3>
                <p className="text-sm text-gray-300">Institute</p>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed mb-6">
              Empowering professionals and organizations through world-class language education. 
              Speak the future with LinguaNova Institute.
            </p>
            <div className="flex space-x-4">
              {[
                { name: 'LinkedIn', icon: '💼', href: '#' },
                { name: 'Facebook', icon: '📘', href: '#' },
                { name: 'Instagram', icon: '📷', href: '#' },
                { name: 'Twitter', icon: '🐦', href: '#' }
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-aqua-accent transition-all duration-300"
                  aria-label={social.name}
                >
                  <span className="text-lg">{social.icon}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* About Section */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-heading font-bold mb-6">{t('footer.about')}</h4>
            <ul className="space-y-3">
              {[
                { label: t('footer.links.aboutUs'), href: '#about' },
                { label: t('footer.links.courses'), href: '#courses' },
                { label: t('footer.links.testimonials'), href: '#testimonials' }
              ].map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-aqua-accent transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Courses Section */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-heading font-bold mb-6">{t('footer.courses')}</h4>
            <ul className="space-y-3">
              {[
                'Business English',
                'French for Professionals',
                'Spanish Business Communication',
                'Arabic for Business',
                'Cross-Cultural Communication'
              ].map((course, index) => (
                <li key={index}>
                  <span className="text-gray-300 hover:text-aqua-accent transition-colors duration-200 cursor-pointer">
                    {course}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Support Section */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-heading font-bold mb-6">{t('footer.support')}</h4>
            <ul className="space-y-3">
              {[
                { label: t('footer.links.privacy'), href: '#' },
                { label: t('footer.links.terms'), href: '#' },
                { label: 'Help Center', href: '#' },
                { label: 'Contact Support', href: '#contact' }
              ].map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-aqua-accent transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        {/* Bottom Section */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="border-t border-white/20 mt-12 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-300 text-center md:text-left">
              {t('footer.copyright')}
            </p>
            <div className="flex items-center space-x-6 text-sm text-gray-300">
              <span>Made with ❤️ in Casablanca</span>
              <span>•</span>
              <span>Morocco</span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;