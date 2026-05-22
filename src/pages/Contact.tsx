import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);

  // Read query parameters
  const defaultInterest = searchParams.get('interest') || '';

  // State managers
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interest: defaultInterest || 'Gestion Locative - Property Management',
    message: '',
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Update interest if route parameters change
  useEffect(() => {
    if (defaultInterest) {
      setFormData((prev) => ({ ...prev, interest: defaultInterest }));
    }
  }, [defaultInterest]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.phone) {
      setFormSubmitted(true);
      setTimeout(() => {
        setFormSubmitted(false);
        setFormData({
          name: '',
          email: '',
          phone: '',
          interest: 'Gestion Locative - Property Management',
          message: '',
        });
      }, 4000);
    }
  };

  return (
    <div className="pb-16 space-y-12">
      {/* Page cover */}
      <section className="relative py-24 px-4 overflow-hidden text-center">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&w=1600&q=80"
            alt="Contact Caliel"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/80 backdrop-blur-[2px]" />
        </div>

        <div className="max-w-4xl mx-auto space-y-3 relative z-10">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent block">
            Coordonnées & Bureau d'Affaires
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-sans">
            Contacter nos Experts
          </h1>
          <p className="max-w-xl mx-auto text-xs sm:text-sm text-gray-200 font-sans leading-relaxed">
            Contactez-nous pour toute demande de renseignement ou consultation immobilière exclusive.
          </p>
        </div>
      </section>

      {/* Main interactive segment area */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Side: Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-gray-150/70 p-6 sm:p-8 shadow-xs space-y-6">
            <div className="space-y-1.5">
              <h3 className="text-lg font-bold text-primary font-sans">Soumettre une Demande Confidentielle</h3>
              <p className="text-xs text-gray-450">Racontez-nous votre projet immobilier et recevez un audit d'expert.</p>
            </div>

            {formSubmitted ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-emerald-50 rounded-2xl p-6 border border-emerald-150 text-center space-y-3.5"
              >
                <CheckCircle className="h-10 w-10 text-emerald-600 mx-auto animate-bounce" />
                <div>
                  <h4 className="font-bold text-sm text-emerald-800 uppercase">Demande Transmise avec Succès</h4>
                  <p className="text-xs text-emerald-600 mt-1 max-w-sm mx-auto">
                    Merci {formData.name}! Nos directeurs de comptes sont mobilisés et vous recontacteront dans les plus brefs délais.
                  </p>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase text-gray-500 tracking-wider">Nom Complet</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Ex. Emmanuel Diarra"
                      className="w-full bg-gray-50 border border-gray-200 focus:border-accent rounded-xl py-2.5 px-4 text-xs focus:outline-none transition-colors"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase text-gray-500 tracking-wider">Adresse Email</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Ex. emmanuel@example.com"
                      className="w-full bg-gray-50 border border-gray-200 focus:border-accent rounded-xl py-2.5 px-4 text-xs focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase text-gray-500 tracking-wider">Numéro de Téléphone</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Ex. +225 07 08 72 72 11"
                      className="w-full bg-gray-50 border border-gray-200 focus:border-accent rounded-xl py-2.5 px-4 text-xs focus:outline-none transition-colors"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase text-gray-500 tracking-wider">Secteur d'Intérêt</label>
                    <select
                      name="interest"
                      value={formData.interest}
                      onChange={handleInputChange}
                      className="w-full bg-gray-50 border border-gray-200 focus:border-accent rounded-xl py-2.5 px-4 text-xs focus:outline-none transition-colors text-gray-700"
                    >
                      <option value="Gestion Locative - Property Management">Gestion Locative - Property Management</option>
                      <option value="Syndic de Copropriété">Syndic de Copropriété - Building Syndic</option>
                      <option value="Vente / Achat de Prestige">Vente / Achat de Prestige - Luxury Sales</option>
                      <option value="Investigation Foncière">Investigation Foncière & Évaluation</option>
                      <option value="Conseil Juridique / Fiscalité">Conseil Juridique / Fiscalité</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase text-gray-500 tracking-wider">Message</label>
                  <textarea
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Détaillez vos besoins ou le nombre de lots immobiliers sous gestion..."
                    className="w-full bg-gray-50 border border-gray-200 focus:border-accent rounded-xl py-2.5 px-4 text-xs focus:outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-accent hover:bg-accent-dark text-white font-bold text-xs uppercase tracking-widest py-3 rounded-xl flex items-center justify-center space-x-2 transition-transform active:scale-[0.99] shadow-md cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>Envoyer la Demande</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Side: Office Info Card */}
          <div className="lg:col-span-5 space-y-6">
            {/* Map frame */}
            <div className="bg-sky-50 rounded-3xl overflow-hidden border border-gray-100 h-64 relative shadow-2xs group">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15887.65!2d-4.0579!3d5.3536!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfb49a2f0d99b565%3A0x3ed82e0bde2a9a34!2sYopougon%2C%20Abidjan%2C%20C%C3%B4te%20d'Ivoire!5e0!3m2!1sfr!2sci!4v1716382029000!5m2!1sfr!2sci"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                title="Carte Yopougon Abidjan - Caliel Property Management"
                className="filter contrast-103 brightness-95"
              />
              <div className="absolute top-4 left-4 bg-brand-dark/95 text-white p-3.5 rounded-2xl text-[10px] leading-snug max-w-xs border border-white/5 shadow-md">
                <p className="font-extrabold uppercase text-accent tracking-wider">Siège — Yopougon</p>
                <p className="text-gray-300">Yopougon, Abidjan, Côte d'Ivoire</p>
              </div>
            </div>

            {/* Contacts Block cards */}
            <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-7 space-y-5 shadow-inner">
              <div className="flex items-start space-x-4">
                <div className="bg-orange-50 p-2.5 rounded-xl text-accent">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Nos Lignes Directes</span>
                  <p className="text-sm font-bold text-primary mt-0.5">+225 07 08 72 72 11</p>
                  <p className="text-[10px] text-gray-500">+225 01 02 02 12 33 &amp; +225 05 06 39 55 83</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-orange-50 p-2.5 rounded-xl text-accent">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Emails de Contact</span>
                  <p className="text-sm font-bold text-primary mt-0.5">info@calielpropertymanagement.com</p>
                  <p className="text-[10px] text-gray-500 font-medium">fulgence@calielpropertymanagement.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-orange-50 p-2.5 rounded-xl text-accent">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 uppercase tracking-widest font-bold font-mono">Localisation</span>
                  <p className="text-sm font-bold text-primary mt-0.5">Yopougon, Abidjan, Côte d'Ivoire</p>
                  <p className="text-[10px] text-gray-500">www.calielpropertymanagement.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
