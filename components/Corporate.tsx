'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';

const Corporate = () => {
  const { t } = useLanguage();

  const features = [
    {
      icon: '🎯',
      title: t('corporate.features.customized'),
      description: t('corporate.features.customizedText'),
      gradient: 'from-aqua-accent to-cyan-500'
    },
    {
      icon: '👥',
      title: t('corporate.features.teamWorkshops'),
      description: t('corporate.features.teamWorkshopsText'),
      gradient: 'from-slate-blue to-gray-700'
    },
    {
      icon: '🌍',
      title: t('corporate.features.culturalTraining'),
      description: t('corporate.features.culturalTrainingText'),
      gradient: 'from-purple-500 to-purple-600'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section id="corporate" className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-deep-navy mb-4">
            {t('corporate.title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto mb-8">
            {t('corporate.subtitle')}
          </p>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            {t('corporate.description')}
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group"
            >
              <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 h-full">
                <div className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <span className="text-2xl">{feature.icon}</span>
                </div>
                <h3 className="text-xl font-heading font-bold text-deep-navy mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Main Content Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
        >
          {/* Content */}
          <motion.div variants={itemVariants} className="space-y-8">
            <div>
              <h3 className="text-3xl font-heading font-bold text-deep-navy mb-6">
                Transform Your Organization&apos;s Communication
              </h3>
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                Our corporate training programs are designed to meet the specific needs of your organization. 
                We work closely with your team to create customized language learning experiences that drive 
                real business results and enhance cross-cultural collaboration.
              </p>
            </div>

            {/* Benefits List */}
            <div className="space-y-4">
              {[
                "Customized curriculum for your industry",
                "Flexible scheduling for busy professionals",
                "Progress tracking and reporting",
                "Cultural sensitivity training",
                "Team building through language learning",
                "ROI measurement and analytics"
              ].map((benefit, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="flex items-center space-x-3"
                >
                  <div className="w-6 h-6 bg-aqua-accent rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-700 font-medium">{benefit}</span>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <motion.div
              variants={itemVariants}
              className="pt-4"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary text-lg px-8 py-4"
              >
                {t('corporate.requestProposal')}
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Image/Visual */}
          <motion.div variants={itemVariants} className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <div className="aspect-[4/3] bg-gradient-to-br from-aqua-accent to-cyan-500 flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                  </div>
                  <h3 className="text-2xl font-heading font-bold">Corporate Excellence</h3>
                  <p className="text-lg opacity-90">Professional Language Training</p>
                </div>
              </div>
            </div>

            {/* Floating Stats */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-6 -right-6 bg-white rounded-2xl p-4 shadow-xl"
            >
              <div className="text-2xl font-bold text-aqua-accent">500+</div>
              <div className="text-sm text-gray-600">Companies Served</div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-xl"
            >
              <div className="text-2xl font-bold text-slate-blue">95%</div>
              <div className="text-sm text-gray-600">Satisfaction Rate</div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Corporate;
