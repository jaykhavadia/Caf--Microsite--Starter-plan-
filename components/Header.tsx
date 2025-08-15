'use client'

import { useState } from 'react'
import { site } from '@/data/site'
import { createWhatsAppContactLink } from '@/lib/wa'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="container-max">
        <div className="flex items-center justify-between py-4">
          {/* Logo/Brand */}
          <div className="flex items-center">
            <h1 className="text-2xl font-serif font-bold text-primary-600">
              {site.name}
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a 
              href="#menu" 
              className="text-secondary-600 hover:text-primary-600 transition-colors font-medium"
            >
              Menu
            </a>
            <a 
              href="#gallery" 
              className="text-secondary-600 hover:text-primary-600 transition-colors font-medium"
            >
              Gallery
            </a>
            <a 
              href="#reviews" 
              className="text-secondary-600 hover:text-primary-600 transition-colors font-medium"
            >
              Reviews
            </a>
            <a 
              href="#location" 
              className="text-secondary-600 hover:text-primary-600 transition-colors font-medium"
            >
              Location
            </a>
            <a 
              href={createWhatsAppContactLink(site.phone)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Contact
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-md text-secondary-600 hover:text-primary-600 hover:bg-secondary-100 transition-colors"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-secondary-200">
            <div className="flex flex-col space-y-4">
              <a 
                href="#menu" 
                className="text-secondary-600 hover:text-primary-600 transition-colors font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Menu
              </a>
              <a 
                href="#gallery" 
                className="text-secondary-600 hover:text-primary-600 transition-colors font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Gallery
              </a>
              <a 
                href="#reviews" 
                className="text-secondary-600 hover:text-primary-600 transition-colors font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Reviews
              </a>
              <a 
                href="#location" 
                className="text-secondary-600 hover:text-primary-600 transition-colors font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Location
              </a>
              <a 
                href={createWhatsAppContactLink(site.phone)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-block text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
