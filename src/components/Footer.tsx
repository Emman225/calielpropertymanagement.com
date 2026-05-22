import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Send, MessageCircle, Linkedin, Instagram, Facebook, ArrowUp } from 'lucide-react';
import logo from '../assets/logo.png';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail('');
      }, 4000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-dark text-gray-300 relative">
      {/* Accent Orange Top Border Strip */}
      <div className="h-1.5 bg-accent w-full" />

      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center w-fit bg-white/5 p-3 rounded-2xl border border-white/10">
              <img
                src={logo}
                alt="Caliel Logo"
                className="h-14 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Avec nous, vos projets prennent vie. Caliel Property Management vous offre des solutions immobilières premium : gestion locative, promotion immobilière, constructions et intermédiation à Abidjan, Yopougon et partout en Côte d'Ivoire.
            </p>
            {/* Social Icons */}
            <div className="flex space-x-4 pt-2">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="bg-primary/20 hover:bg-primary-light/50 p-2.5 rounded-lg text-accent hover:text-white transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="bg-primary/20 hover:bg-primary-light/50 p-2.5 rounded-lg text-accent hover:text-white transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="bg-primary/20 hover:bg-primary-light/50 p-2.5 rounded-lg text-accent hover:text-white transition-colors duration-200"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://wa.me/2250708727211"
                target="_blank"
                rel="noreferrer"
                className="bg-green-600/20 hover:bg-green-600/40 p-2.5 rounded-lg text-green-400 hover:text-green-300 transition-colors duration-200"
                aria-label="WhatsApp Hotline"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-white text-base font-bold uppercase tracking-wider mb-6 pb-2 border-b border-gray-800/60">
              Liens Rapides
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li>
                <Link to="/" className="hover:text-accent transition-colors duration-150">
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-accent transition-colors duration-150">
                  Services Premium
                </Link>
              </li>
              <li>
                <Link to="/proprietes" className="hover:text-accent transition-colors duration-150">
                  Propriétés
                </Link>
              </li>
              <li>
                <Link to="/a-propos" className="hover:text-accent transition-colors duration-150">
                  À Propos
                </Link>
              </li>
              <li>
                <Link to="/actualites" className="hover:text-accent transition-colors duration-150">
                  Actualités
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-accent transition-colors duration-150">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="text-white text-base font-bold uppercase tracking-wider mb-6 pb-2 border-b border-gray-800/60">
              Nos Services
            </h3>
            <ul className="space-y-3.5 text-sm text-gray-400">
              <li>Gestion Locative Intégrale</li>
              <li>Gestion de Copropriété (Syndic)</li>
              <li>Évaluation Foncière Rigoureuse</li>
              <li>Vente & Achat de Prestige</li>
              <li>Conseil en Investissement</li>
              <li>Location Commerciale & Bureaux</li>
            </ul>
          </div>

          {/* Contact details + Newsletter */}
          <div>
            <h3 className="text-white text-base font-bold uppercase tracking-wider mb-6 pb-2 border-b border-gray-800/60">
              Contact & Siège
            </h3>
            <ul className="space-y-4 text-sm mb-6">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">Siège social :</strong>
                  <br />
                  Yopougon, Abidjan, Côte d'Ivoire
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-accent shrink-0" />
                <span>+225 07 08 72 72 11</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-accent shrink-0" />
                <span>+225 01 02 02 12 33</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-accent shrink-0" />
                <span>+225 05 06 39 55 83</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-accent shrink-0" />
                <span>info@calielpropertymanagement.com</span>
              </li>
            </ul>

            {/* Newsletter Sign up */}
            <div className="pt-4 border-t border-gray-800/70">
              <span className="text-xs font-semibold text-white uppercase tracking-wider block mb-3">
                Abonnez-vous à notre Newsletter
              </span>
              <form onSubmit={handleSubscribe} className="flex max-w-md">
                <div className="relative flex-grow">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Votre adresse email"
                    required
                    className="w-full bg-primary/10 border border-gray-700 focus:border-accent text-white rounded-l-lg px-4 py-2.5 text-xs focus:outline-none transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-accent hover:bg-accent-dark text-white font-bold text-xs px-4 py-2.5 rounded-r-lg flex items-center shrink-0 transition-colors"
                >
                  <Send className="h-3 w-3 mr-1" />
                  <span>S'abonner</span>
                </button>
              </form>
              {subscribed && (
                <p className="text-green-400 text-xs mt-2 animate-pulse">
                  ✓ Merci! Vous êtes inscrit avec succès.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500">
          <p>© {new Date().getFullYear()} CALIEL PROPERTY MANAGEMENT. Tous droits réservés.</p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <Link to="/mentions-legales" className="hover:text-accent transition-colors">
              Mentions Légales
            </Link>
            <Link to="/politique-confidentialite" className="hover:text-accent transition-colors">
              Politique de Confidentialité
            </Link>
            <Link to="/conditions-generales" className="hover:text-accent transition-colors">
              Conditions Générales
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll to Top floating Button */}
      <button
        onClick={scrollToTop}
        className="absolute bottom-6 right-6 bg-accent/90 hover:bg-accent text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 outline-none focus:outline-none"
        aria-label="Scroll to top"
      >
        <ArrowUp className="h-4 w-4" />
      </button>

      {/* Floating WhatsApp Quick link button as seen on screenshot */}
      <a
        href="https://wa.me/2250708727211"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 left-6 z-40 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center group"
        aria-label="Direct WhatsApp Contact"
      >
        <MessageCircle className="h-6 w-6 text-white stroke-[2.5]" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 text-xs font-bold uppercase tracking-wider transition-all duration-300 ease-in-out whitespace-nowrap">
          WhatsApp Assistance
        </span>
      </a>
    </footer>
  );
}
