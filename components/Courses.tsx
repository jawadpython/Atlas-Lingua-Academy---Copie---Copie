'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';

const Courses = () => {
  const { t } = useLanguage();

  const courses = [
    {
      id: 'english',
      title: t('courses.english.title'),
      description: t('courses.english.description'),
      duration: t('courses.english.duration'),
      level: t('courses.english.level'),
      icon: '🇺🇸',
      gradient: 'from-blue-500 to-blue-600'
    },
    {
      id: 'french',
      title: t('courses.french.title'),
      description: t('courses.french.description'),
      duration: t('courses.french.duration'),
      level: t('courses.french.level'),
      icon: '🇫🇷',
      gradient: 'from-red-500 to-red-600'
    },
    {
      id: 'spanish',
      title: t('courses.spanish.title'),
      description: t('courses.spanish.description'),
      duration: t('courses.spanish.duration'),
      level: t('courses.spanish.level'),
      icon: '🇪🇸',
      gradient: 'from-yellow-500 to-orange-500'
    },
    {
      id: 'arabic',
      title: t('courses.arabic.title'),
      description: t('courses.arabic.description'),
      duration: t('courses.arabic.duration'),
      level: t('courses.arabic.level'),
      icon: '🇲🇦',
      gradient: 'from-green-500 to-green-600'
    },
    {
      id: 'communication',
      title: t('courses.communication.title'),
      description: t('courses.communication.description'),
      duration: t('courses.communication.duration'),
      level: t('courses.communication.level'),
      icon: '🌍',
      gradient: 'from-purple-500 to-purple-600'
    }
  ];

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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section id="courses" className="py-20 bg-white">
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
            {t('courses.title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('courses.subtitle')}
          </p>
        </motion.div>

        {/* Courses Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group"
            >
              <div className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden h-full">
                {/* Course Header */}
                <div className={`h-32 bg-gradient-to-br ${course.gradient} relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/10"></div>
                  <div className="relative p-6 flex items-center justify-between">
                    <div className="text-4xl">{course.icon}</div>
                    <div className="text-right text-white">
                      <div className="text-sm opacity-90">{course.duration}</div>
                      <div className="text-xs opacity-75">{course.level}</div>
                    </div>
                  </div>
                  {/* Decorative Elements */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute -top-4 -right-4 w-16 h-16 border-2 border-white/20 rounded-full"
                  />
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="absolute -bottom-2 -left-2 w-8 h-8 bg-white/20 rounded-full"
                  />
                </div>

                {/* Course Content */}
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-heading font-bold text-deep-navy group-hover:text-aqua-accent transition-colors duration-300">
                    {course.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {course.description}
                  </p>
                  
                  {/* Course Details */}
                  <div className="flex items-center justify-between pt-4">
                    <div className="flex space-x-4 text-sm text-gray-500">
                      <span className="flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {course.duration}
                      </span>
                      <span className="flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {course.level}
                      </span>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full mt-6 py-3 px-6 bg-gradient-to-r from-aqua-accent to-cyan-500 text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300 group-hover:from-cyan-500 group-hover:to-aqua-accent"
                  >
                    {t('courses.learnMore')}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-deep-navy to-slate-blue rounded-3xl p-8 md:p-12 text-white">
            <h3 className="text-2xl md:text-3xl font-heading font-bold mb-4">
              Ready to Start Your Language Journey?
            </h3>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
              Join thousands of professionals who have transformed their careers with LinguaNova Institute.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary text-lg px-8 py-4"
            >
              {t('hero.joinNow')}
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Courses;