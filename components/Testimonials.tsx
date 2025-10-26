'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';

const Testimonials = () => {
  const { t } = useLanguage();
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      text: t('testimonials.quotes.0.text'),
      author: t('testimonials.quotes.0.author'),
      position: t('testimonials.quotes.0.position')
    },
    {
      text: t('testimonials.quotes.1.text'),
      author: t('testimonials.quotes.1.author'),
      position: t('testimonials.quotes.1.position')
    },
    {
      text: t('testimonials.quotes.2.text'),
      author: t('testimonials.quotes.2.author'),
      position: t('testimonials.quotes.2.position')
    }
  ];

  const stats = [
    {
      value: t('testimonials.stats.satisfaction'),
      label: t('testimonials.stats.satisfactionLabel'),
      icon: '⭐'
    },
    {
      value: t('testimonials.stats.graduates'),
      label: t('testimonials.stats.graduatesLabel'),
      icon: '🎓'
    },
    {
      value: t('testimonials.stats.instructors'),
      label: t('testimonials.stats.instructorsLabel'),
      icon: '👨‍🏫'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [testimonials.length]);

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
    <section id="testimonials" className="py-20 bg-gradient-to-br from-deep-navy to-slate-blue">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
            {t('testimonials.title')}
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            {t('testimonials.subtitle')}
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              className="text-center bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20"
            >
              <div className="text-4xl mb-4">{stat.icon}</div>
              <div className="text-4xl md:text-5xl font-bold text-aqua-accent mb-2">
                {stat.value}
              </div>
              <div className="text-gray-300 text-lg font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Testimonials Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-white/20 min-h-[300px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="text-center max-w-4xl mx-auto"
              >
                <div className="text-6xl text-aqua-accent mb-6">&ldquo;</div>
                <blockquote className="text-xl md:text-2xl text-white leading-relaxed mb-8 font-medium">
                  {testimonials[currentTestimonial]?.text}
                </blockquote>
                <div className="flex items-center justify-center space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-aqua-accent to-cyan-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-xl">
                      {testimonials[currentTestimonial]?.author?.charAt(0)}
                    </span>
                  </div>
                  <div className="text-left">
                    <div className="text-white font-semibold text-lg">
                      {testimonials[currentTestimonial]?.author}
                    </div>
                    <div className="text-gray-300">
                      {testimonials[currentTestimonial]?.position}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center space-x-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentTestimonial
                    ? 'bg-aqua-accent scale-125'
                    : 'bg-white/30 hover:bg-white/50'
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* Additional Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16"
        >
          {[
            {
              quote: "The best language institute in Casablanca. Professional, effective, and results-driven.",
              author: "Fatima Alami",
              position: "Marketing Director"
            },
            {
              quote: "LinguaNova transformed our team's communication skills. Highly recommended for corporate training.",
              author: "Omar Benali",
              position: "CEO, TechStart"
            },
            {
              quote: "Outstanding instructors and innovative teaching methods. I achieved fluency in just 6 months.",
              author: "Aicha Mansouri",
              position: "Project Manager"
            }
          ].map((testimonial, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
            >
              <div className="text-aqua-accent text-2xl mb-4">&ldquo;</div>
              <p className="text-gray-300 mb-4 leading-relaxed">
                {testimonial.quote}
              </p>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-aqua-accent rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">
                    {testimonial.author.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="text-white font-semibold">{testimonial.author}</div>
                  <div className="text-gray-400 text-sm">{testimonial.position}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;