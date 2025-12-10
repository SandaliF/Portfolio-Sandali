'use client'

import { motion } from 'framer-motion'
import { personalInfo } from '@/data/portfolioData'

export default function About() {
  return (
    <section id="about" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">
          About <span className="gradient-text">Me</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image Container */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-full aspect-square max-w-md mx-auto">
              {/* Placeholder for profile image */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-400 to-primary-600 rounded-2xl shadow-2xl transform rotate-3"></div>
              <div className="absolute inset-0 bg-gray-200 dark:bg-gray-700 rounded-2xl shadow-xl flex items-center justify-center">
                <div className="text-center p-8">
                  {/* <div className="w-32 h-32 mx-auto mb-4 bg-primary-500 rounded-full flex items-center justify-center text-white text-4xl font-bold">
                    {personalInfo.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">
                    Add your profile image here
                  </p>
                  <p className="text-gray-400 dark:text-gray-500 text-xs mt-2">
                    Recommended: 400x400px or larger
                  </p> */}
                  <img
                    src="/images/profile.jpg"
                    alt={personalInfo.name}
                    className="w-80 h-100 mx-auto mb-4 rounded-full object-cover"
                  />

                </div>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">
                {personalInfo.about}
              </p>
            </div>

            {/* Key Highlights */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="p-4 bg-primary-50 dark:bg-gray-800 rounded-lg">
                <div className="text-2xl font-bold gradient-text">Final Year</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Undergraduate</div>
              </div>
              <div className="p-4 bg-primary-50 dark:bg-gray-800 rounded-lg">
                <div className="text-2xl font-bold gradient-text">CSE</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">University of Moratuwa</div>
              </div>
            </div>

            <motion.a
              href="/CV/Sandali Fernando.pdf"
              download
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block mt-6 px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors"
            >
              Download CV
            </motion.a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}

