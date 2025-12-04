'use client'

import { motion } from 'framer-motion'
import { FaEnvelope, FaMapMarkerAlt, FaGithub, FaLinkedin, FaPhone } from 'react-icons/fa'
import { personalInfo } from '@/data/portfolioData'

export default function Contact() {
  // Create mailto link with pre-filled subject and body
  const createMailtoLink = (subject: string, body: string) => {
    const encodedSubject = encodeURIComponent(subject)
    const encodedBody = encodeURIComponent(body)
    return `mailto:${personalInfo.email}?subject=${encodedSubject}&body=${encodedBody}`
  }

  const contactMethods = [
    {
      title: 'Email Me',
      description: 'Send me an email directly',
      icon: FaEnvelope,
      href: createMailtoLink(
        'Hello from Portfolio',
        `Hi Sandali,\n\nI came across your portfolio and would like to connect.\n\nBest regards,`
      ),
      color: 'bg-primary-500',
      hoverColor: 'hover:bg-primary-600',
    },
    {
      title: 'LinkedIn',
      description: 'Connect on LinkedIn',
      icon: FaLinkedin,
      href: personalInfo.linkedin,
      color: 'bg-blue-600',
      hoverColor: 'hover:bg-blue-700',
      external: true,
    },
    {
      title: 'GitHub',
      description: 'Check out my code',
      icon: FaGithub,
      href: personalInfo.github,
      color: 'bg-gray-800 dark:bg-gray-700',
      hoverColor: 'hover:bg-gray-900 dark:hover:bg-gray-800',
      external: true,
    },
  ]

  // const quickActions = [
  //   {
  //     label: 'Job Opportunity',
  //     mailto: createMailtoLink(
  //       'Job Opportunity Inquiry',
  //       `Hi Sandali,\n\nI have a job opportunity that might interest you.\n\nBest regards,`
  //     ),
  //   },
  //   {
  //     label: 'Project Collaboration',
  //     mailto: createMailtoLink(
  //       'Project Collaboration Inquiry',
  //       `Hi Sandali,\n\nI'd like to discuss a potential project collaboration.\n\nBest regards,`
  //     ),
  //   },
  //   {
  //     label: 'General Inquiry',
  //     mailto: createMailtoLink(
  //       'General Inquiry',
  //       `Hi Sandali,\n\nI'd like to get in touch.\n\nBest regards,`
  //     ),
  //   },
  // ]

  return (
    <section id="contact" className="section-container bg-gray-50 dark:bg-gray-800/50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">
          Get In <span className="gradient-text">Touch</span>
        </h2>

        <div className="max-w-5xl mx-auto">
          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-12"
          >
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              I'm always open to discussing new opportunities, interesting projects, or just having a chat about technology. Feel free to reach out through any of the methods below!
            </p>
          </motion.div>

          {/* Contact Methods Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {contactMethods.map((method, index) => {
              const Icon = method.icon
              return (
                <motion.a
                  key={method.title}
                  href={method.href}
                  target={method.external ? '_blank' : '_self'}
                  rel={method.external ? 'noopener noreferrer' : undefined}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className={`${method.color} ${method.hoverColor} p-6 rounded-xl text-white shadow-lg hover:shadow-xl transition-all group`}
                >
                  <div className="flex flex-col items-center text-center space-y-4">
                    <div className="p-4 bg-white/20 rounded-full group-hover:bg-white/30 transition-colors">
                      <Icon size={32} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">{method.title}</h3>
                      <p className="text-white/90 text-sm">{method.description}</p>
                    </div>
                  </div>
                </motion.a>
              )
            })}
          </div>

          {/* Contact Information Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-primary-100 dark:bg-primary-900/30 rounded-lg">
                  <FaEnvelope className="text-primary-600 dark:text-primary-400" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Email</h3>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-primary-600 dark:text-primary-400 hover:underline"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-primary-100 dark:bg-primary-900/30 rounded-lg">
                  <FaMapMarkerAlt className="text-primary-600 dark:text-primary-400" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Location</h3>
                  <p className="text-gray-600 dark:text-gray-400">{personalInfo.location}</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-primary-100 dark:bg-primary-900/30 rounded-lg">
                  <FaMapMarkerAlt className="text-primary-600 dark:text-primary-400" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Contact No</h3>
                  <p className="text-gray-600 dark:text-gray-400">{personalInfo.contact_number}</p>
                </div>
              </div>
            </motion.div>
          
          </div>

          {/* Quick Action Buttons */}
          {/* <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md"
          > */}
            {/* <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 text-center">
              Quick Actions
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-center mb-6 text-sm">
              Click a button below to send a pre-filled email
            </p> */}
            {/* <div className="flex flex-wrap justify-center gap-4">
              {quickActions.map((action) => (
                <motion.a
                  key={action.label}
                  href={action.mailto}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-lg font-medium hover:bg-primary-200 dark:hover:bg-primary-900/50 transition-colors"
                >
                  {action.label}
                </motion.a>
              ))}
            </div> */}
          {/* </motion.div> */}
        </div>
      </motion.div>
    </section>
  )
}

