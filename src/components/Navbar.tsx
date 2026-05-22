import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, User, Calendar, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import logo from '../assets/logo.png';
import AppointmentModal from './AppointmentModal';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Accueil', path: '/' },
    { name: 'À Propos', path: '/a-propos' },
    { name: 'Services', path: '/services' },
    { name: 'Propriétés', path: '/proprietes' },
    { name: 'Actualités', path: '/actualites' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          {/* Logo Section */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center group" id="nav-logo">
              <img
                src={logo}
                alt="Caliel Logo"
                className="h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
          </div>

          {/* Large Screen Navigation Links */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                id={`nav-link-${link.name.toLowerCase()}`}
                className={`relative px-4 py-2 text-sm font-semibold tracking-wide transition-colors duration-200 outline-none ${isActive(link.path)
                  ? 'text-primary'
                  : 'text-gray-600 hover:text-primary-light'
                  }`}
              >
                <span>{link.name}</span>
                {isActive(link.path) && (
                  <motion.div
                    layoutId="navbar-active-underline"
                    className="absolute bottom-0 left-4 right-4 h-0.5 bg-accent"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Appointment Button */}
          <div className="hidden lg:flex items-center space-x-6">
            <button
              onClick={() => setIsAppointmentModalOpen(true)}
              className="flex items-center space-x-2 bg-primary hover:bg-primary-light text-white text-xs font-bold tracking-wider uppercase px-5 py-3 rounded-xl shadow-[0_10px_20px_-10px_rgba(0,59,109,0.5)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <Calendar className="h-4 w-4 text-accent" />
              <span>Prendre Rendez-vous</span>
            </button>

            {/* Social Icons Desktop */}
            <div className="flex items-center border-l border-gray-100 pl-6 space-x-4">
              <a href="#" className="text-gray-400 hover:text-accent transition-colors"><Facebook className="h-4.5 w-4.5" /></a>
              <a href="#" className="text-gray-400 hover:text-accent transition-colors"><Instagram className="h-4.5 w-4.5" /></a>
              <a href="#" className="text-gray-400 hover:text-accent transition-colors"><Linkedin className="h-4.5 w-4.5" /></a>
              <a href="#" className="text-gray-400 hover:text-accent transition-colors"><Twitter className="h-4.5 w-4.5" /></a>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              id="mobile-menu-toggle"
              className="p-2 rounded-lg text-gray-600 hover:text-primary hover:bg-gray-100 focus:outline-none transition-all"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden border-t border-gray-100 bg-white overflow-hidden shadow-inner"
          >
            <div className="px-3 py-4 space-y-1 sm:px-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 rounded-xl text-base font-medium transition-colors ${isActive(link.path)
                    ? 'bg-primary/5 text-primary border-l-4 border-accent'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-primary'
                    }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 pb-2 border-t border-gray-100 mt-4 space-y-4">
                <button
                  onClick={() => { setIsOpen(false); setIsAppointmentModalOpen(true); }}
                  className="flex items-center justify-center space-x-2 w-full bg-primary hover:bg-primary-light text-white text-sm font-bold tracking-wider uppercase py-4 rounded-xl shadow-md transition-shadow"
                >
                  <Calendar className="h-5 w-5 text-accent" />
                  <span>Prendre Rendez-vous</span>
                </button>

                {/* Social Icons Mobile */}
                <div className="flex justify-center items-center space-x-8 py-2">
                  <a href="#" className="text-gray-500 hover:text-accent transition-colors"><Facebook className="h-5 w-5" /></a>
                  <a href="#" className="text-gray-500 hover:text-accent transition-colors"><Instagram className="h-5 w-5" /></a>
                  <a href="#" className="text-gray-500 hover:text-accent transition-colors"><Linkedin className="h-5 w-5" /></a>
                  <a href="#" className="text-gray-500 hover:text-accent transition-colors"><Twitter className="h-5 w-5" /></a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Appointment Modal */}
      <AppointmentModal
        isOpen={isAppointmentModalOpen}
        onClose={() => setIsAppointmentModalOpen(false)}
      />
    </nav>
  );
}
