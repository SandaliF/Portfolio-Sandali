'use client'

import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'
import { personalInfo } from '@/data/portfolioData'

const socialLinks = [
  {
    name: 'GitHub',
    icon: FaGithub,
    url: personalInfo.github,
    color: 'hover:text-gray-900 dark:hover:text-white',
  },
  {
    name: 'LinkedIn',
    icon: FaLinkedin,
    url: personalInfo.linkedin,
    color: 'hover:text-blue-600',
  },
  {
    name: 'Email',
    icon: FaEnvelope,
    url: `mailto:${personalInfo.email}`,
    color: 'hover:text-primary-600',
  },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-100 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          {/* Copyright */}
          <div className="text-gray-600 dark:text-gray-400 text-sm">
            © {currentYear} {personalInfo.name}. All rights reserved.
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-6">
            {socialLinks.map((social) => {
              const Icon = social.icon
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-gray-600 dark:text-gray-400 transition-colors ${social.color}`}
                  aria-label={social.name}
                >
                  <Icon size={24} />
                </a>
              )
            })}
          </div>
        </div>

        {/* Additional Info */}
        {/* <div className="mt-6 text-center text-sm text-gray-500 dark:text-gray-500">
          <p>{personalInfo.university}</p>
          <p className="mt-1">{personalInfo.department}</p>
        </div> */}
      </div>
    </footer>
  )
}

