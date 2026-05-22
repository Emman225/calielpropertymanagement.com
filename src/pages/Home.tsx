import React, { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { Award, Shield, CheckCircle, ArrowRight, Mail, Building, Handshake, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import HeroSlider from '../components/HeroSlider';
import AppointmentModal from '../components/AppointmentModal';
import { servicesData, articlesData } from '../data';

export default function Home() {
  const navigate = useNavigate();
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);

  const handleServiceClick = (category: string) => {
    navigate(`/services#${category}`);
  };

  const renderIcon = (iconName: string) => {
    const IconComponent = (Icons as any)[iconName];
    return IconComponent ? <IconComponent className="h-10 w-10" /> : <Icons.HelpCircle className="h-10 w-10" />;
  };

  const homeServices = servicesData.slice(0, 4);

  return (
    <div className="flex flex-col w-full bg-[#f8f9fa]">
      {/* 1. Moderm Premium Hero Slider */}
      <HeroSlider />

      {/* 3. Qui Sommes-Nous Section */}
      <section className="w-full bg-[#FDFCF9] py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-16 overflow-hidden">
          <div className="md:w-1/2 space-y-8">
            <div className="space-y-4">
              <span className="text-[10px] font-bold text-accent uppercase tracking-widest bg-accent/10 px-4 py-2 rounded-full inline-block">
                Avec nous, vos projets prennent vie
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-primary font-sans leading-tight">
                L'excellence au service de votre <span className="text-accent relative inline-block">
                  Patrimoine
                  <span className="absolute bottom-1 left-0 w-full h-3 bg-accent/20 -z-10 twist"></span>
                </span>
              </h2>
            </div>
            <p className="text-gray-500 leading-relaxed text-lg max-w-lg">
              Depuis plus de 20 ans, Caliel Property Management s'est imposé comme le partenaire privilégié des propriétaires, investisseurs et locataires exigeants en Côte d'Ivoire. Notre approche allie l'expertise locale à des standards internationaux de gestion.
            </p>
            <div className="pt-2">
              <Link
                to="/a-propos"
                className="group inline-flex items-center space-x-3 bg-primary hover:bg-primary-light text-white font-bold text-sm uppercase tracking-widest px-8 py-4 rounded-xl shadow-lg transition-all hover:shadow-xl hover:-translate-y-1"
              >
                <span>Découvrir Caliel</span>
                <Icons.ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <div className="md:w-1/2 h-[600px] w-full rounded-[2rem] overflow-hidden relative shadow-2xl group border border-gray-100">
            <div
              className="absolute inset-0 w-full h-full bg-cover bg-center bg-fixed transition-transform duration-1000 group-hover:scale-105"
              style={{ backgroundImage: `url('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80')` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-black/20 to-transparent pointer-events-none" />
            <div className="absolute bottom-8 left-8 right-8 pointer-events-none">
              <div className="backdrop-blur-xl bg-white/10 border border-white/20 p-6 rounded-2xl flex items-center space-x-5 shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-transform hover:-translate-y-2 pointer-events-auto">
                <Award className="h-12 w-12 text-accent shrink-0 drop-shadow-md" />
                <div>
                  <p className="text-white text-lg font-bold font-sans tracking-wide">Leader du Marché</p>
                  <p className="text-gray-300 text-xs uppercase tracking-widest mt-1">Récompensé pour l'excellence de notre gestion</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. NOS SERVICES PREMIUM Section */}
      <section className="w-full bg-white py-24" id="nos-services-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-5 py-2 rounded-full inline-block">
              Savoir-Faire Caliel
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-primary uppercase font-sans">
              Nos Services
            </h2>
            <div className="h-1 w-24 bg-accent mx-auto rounded-full mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {homeServices.map((service, idx) => (
              <motion.div
                key={service.id}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: idx * 0.1, duration: 0.6, ease: "easeOut" }}
                className="bg-gray-50 rounded-[2rem] p-8 border border-gray-100 shadow-lg hover:shadow-2xl hover:bg-white transition-all duration-300 flex flex-col justify-between items-center text-center group"
              >
                <div className="space-y-6 flex flex-col items-center">
                  <div className="bg-white p-5 rounded-full shadow-md group-hover:bg-accent group-hover:shadow-[0_0_30px_rgba(247,148,29,0.5)] transition-all duration-300">
                    <span className="text-accent group-hover:text-white transition-colors duration-300 [&>svg]:h-10 [&>svg]:w-10">
                      {renderIcon(service.icon)}
                    </span>
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-base font-bold text-primary uppercase tracking-wider">
                      {service.title}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => handleServiceClick(service.id)}
                  className="mt-10 w-full bg-primary hover:bg-primary-light text-white font-bold text-xs uppercase tracking-wider py-4 rounded-xl shadow-md transition-colors group-hover:bg-accent"
                >
                  En savoir plus
                </button>
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center mt-16">
            <Link
              to="/services"
              className="inline-flex items-center space-x-3 bg-white text-primary border-2 border-primary hover:bg-primary hover:text-white font-bold text-sm uppercase tracking-widest px-10 py-5 rounded-xl shadow-[0_10px_20px_-10px_rgba(0,59,109,0.5)] transition-all duration-300 hover:scale-105"
            >
              <span>Explorer Tous Nos Services</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. NEW FULL-WIDTH PARALLAX DIVIDER */}
      <section
        className="w-full relative h-[500px] flex items-center justify-center overflow-hidden bg-cover bg-center bg-no-repeat bg-fixed"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=80')` }}
      >
        <div className="absolute inset-0 bg-[#003B6D]/80 mix-blend-multiply pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F1D2C] via-transparent to-transparent pointer-events-none" />

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto space-y-6">
          <Award className="h-16 w-16 text-accent mx-auto mb-6 drop-shadow-[0_0_15px_rgba(247,148,29,0.5)]" />
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white font-sans drop-shadow-2xl leading-tight tracking-tight">
            Un standard d'excellence inégalé pour votre tranquillité.
          </h2>
        </div>
      </section>

      {/* 6. Luxury Real Estate Spotlight section - DARK THEME for ultra-premium flow */}
      <section className="w-full bg-[#0F1D2C] py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <span className="text-xs font-bold text-accent uppercase tracking-widest border border-accent/30 py-2 px-5 rounded-full inline-block">
                  Excellence Immobilière
                </span>
                <h2 className="text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-sans leading-tight">
                  Propriétés d'exception à Abidjan & d'ailleurs
                </h2>
              </div>
              <p className="text-lg text-gray-300 font-light leading-relaxed">
                Qu'il s'agisse de penthouses d'affaires au Plateau, de villas exclusives à Cocody Beverly Hills, ou d'espaces commerciaux à louer en Zone 4, Caliel met à votre service un catalogue inégalé de logements prestigieux.
              </p>

              <ul className="space-y-5">
                {[
                  'Sécurité accrue et conciergerie 24/7',
                  'Évaluations conformes aux audits internationaux',
                  'Intermédiation transparente sans frais cachés',
                  'Optimisation fiscale pour les investisseurs'
                ].map((feat, i) => (
                  <li key={i} className="flex items-center space-x-4 text-base text-gray-200 font-medium bg-white/5 p-4 rounded-xl border border-white/5">
                    <CheckCircle className="h-6 w-6 text-accent shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-6 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-5">
                <Link
                  to="/proprietes"
                  className="bg-accent hover:bg-accent-dark text-white font-bold text-sm uppercase tracking-widest px-8 py-5 rounded-xl shadow-[0_0_30px_rgba(247,148,29,0.3)] hover:shadow-[0_0_40px_rgba(247,148,29,0.5)] transition-all text-center hover:-translate-y-1"
                >
                  Voir les Propriétés
                </Link>
                <button
                  onClick={() => setIsAppointmentModalOpen(true)}
                  className="bg-transparent hover:bg-white/10 text-white font-bold text-sm uppercase tracking-widest px-8 py-5 rounded-xl border-2 border-white/20 transition-all text-center"
                >
                  Prendre Rendez-vous
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 gap-6 relative">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                  className="rounded-3xl overflow-hidden h-[300px] shadow-2xl relative border border-white/10"
                >
                  <div
                    className="absolute inset-0 w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: `url('https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=600&q=80')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6">
                    <span className="text-3xl font-extrabold font-sans text-accent block">6.5%</span>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-white block">Rendement Moyen</span>
                  </div>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="space-y-6 pt-12"
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                  className="rounded-3xl overflow-hidden h-[350px] shadow-2xl relative border border-white/10"
                >
                  <div
                    className="absolute inset-0 w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: `url('https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&q=80')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-accent/90 to-transparent flex flex-col justify-end p-6">
                    <span className="text-4xl font-extrabold font-sans text-white block">98%</span>
                    <span className="text-xs font-bold uppercase tracking-widest text-white block mt-1">Taux d'occupation</span>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Aperçu des Actualités */}
      <section className="w-full bg-[#f8f9fa] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-6 md:space-y-0">
            <div className="space-y-4 max-w-2xl">
              <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-5 py-2 rounded-full inline-block">
                Le Journal Caliel
              </span>
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-primary font-sans leading-tight">
                Actualités & Tendances du Marché
              </h2>
            </div>
            <Link
              to="/actualites"
              className="inline-flex items-center space-x-3 bg-white border border-gray-200 hover:border-accent text-primary hover:text-accent font-bold text-sm uppercase tracking-widest px-8 py-4 rounded-xl shadow-md transition-all hover:shadow-lg whitespace-nowrap"
            >
              <span>Voir toutes nos actualités</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {articlesData.map((news, idx) => (
              <motion.div
                key={news.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15, duration: 0.6 }}
                onClick={() => navigate(`/actualites#${news.id}`)}
                className="bg-white rounded-[2rem] overflow-hidden shadow-xl hover:shadow-[0_20px_40px_rgba(0,0,0,0.1)] transition-all duration-300 border border-gray-100 group cursor-pointer flex flex-col"
              >
                <div className="h-60 overflow-hidden relative">
                  <div
                    className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                    style={{ backgroundImage: `url('${news.image}')` }}
                  />
                  <div className="absolute top-5 left-5 bg-white/90 backdrop-blur-md px-4 py-2 rounded-xl text-[10px] font-bold text-primary uppercase shadow-md">
                    {news.category}
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-grow justify-between">
                  <div>
                    <span className="text-gray-400 text-xs font-semibold uppercase tracking-widest">{news.date}</span>
                    <h3 className="text-lg font-bold text-primary mt-3 leading-snug group-hover:text-accent transition-colors line-clamp-2">
                      {news.title}
                    </h3>
                  </div>
                  <div className="mt-8">
                    <span className="inline-flex items-center space-x-2 text-xs font-bold text-accent uppercase tracking-widest group-hover:translate-x-2 transition-transform">
                      <span>Lire l'article</span> <ChevronRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Corporate Values Section */}
      <section className="w-full bg-white py-24 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                icon: <Shield className="h-8 w-8 text-accent" />,
                title: 'Transparence Absolue',
                desc: "Relevés mensuels précis et audités pour garantir la traçabilité des loyers."
              },
              {
                icon: <CheckCircle className="h-8 w-8 text-accent" />,
                title: 'Syndic de Confiance',
                desc: "Administration vigilante préservant l'attractivité et la valeur de vos immeubles."
              },
              {
                icon: <Handshake className="h-8 w-8 text-accent" />,
                title: 'Intervention Rapide',
                desc: "Assistance technique et service de garde opérant dès le moindre incident."
              }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15, duration: 0.6 }}
                className="bg-[#f8f9fa] p-10 rounded-[2rem] border border-gray-100 transition-all duration-300 space-y-6 hover:bg-white hover:shadow-2xl hover:-translate-y-2 group"
              >
                <div className="bg-white p-5 rounded-2xl shadow-sm group-hover:shadow-md transition-shadow inline-block">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-primary">{item.title}</h3>
                <p className="text-base text-gray-500 leading-relaxed font-light">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Newsletter Section */}
      <section className="w-full bg-white pb-32 pt-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-[#0F1D2C] rounded-[3rem] p-12 sm:p-16 lg:p-20 shadow-[0_30px_60px_-15px_rgba(0,59,109,0.3)] relative overflow-hidden"
          >
            {/* Decorative abstract shape */}
            <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full bg-accent/20 blur-[100px] pointer-events-none mix-blend-screen" />
            <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-96 h-96 rounded-full bg-[#0066B3]/30 blur-[100px] pointer-events-none mix-blend-screen" />

            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
              <div className="text-white space-y-6 max-w-xl text-center lg:text-left">
                <span className="text-accent font-bold text-xs uppercase tracking-widest flex items-center justify-center lg:justify-start gap-3">
                  <Mail className="h-5 w-5" /> Newsletter
                </span>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-sans tracking-tight leading-tight">
                  Restez toujours à <span className="text-accent italic font-medium">l'avant-garde.</span>
                </h2>
                <p className="text-gray-300 text-lg leading-relaxed font-light">
                  L'actualité du marché ivoirien, nos meilleures opportunités et les conseils d'experts en investissement livrés directement.
                </p>
              </div>

              <form onSubmit={(e) => e.preventDefault()} className="w-full lg:w-auto flex-1 max-w-lg">
                <div className="flex flex-col sm:flex-row gap-4">
                  <input
                    type="email"
                    placeholder="Votre adresse email..."
                    className="w-full px-6 py-5 rounded-2xl bg-white/5 text-white placeholder:text-gray-400 border border-white/10 focus:outline-none focus:border-accent focus:bg-white/10 backdrop-blur-md transition-all text-sm font-medium"
                    required
                  />
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="bg-accent hover:bg-accent-dark text-white font-bold text-sm uppercase tracking-widest px-10 py-5 rounded-2xl shadow-lg shadow-accent/20 hover:shadow-accent/40 transition-all whitespace-nowrap"
                  >
                    S'inscrire
                  </motion.button>
                </div>
                <p className="text-xs text-gray-400 mt-4 text-center lg:text-left font-light">
                  En vous inscrivant, vous acceptez notre stricte politique de confidentialité.
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Appointment Modal */}
      <AppointmentModal
        isOpen={isAppointmentModalOpen}
        onClose={() => setIsAppointmentModalOpen(false)}
      />
    </div>
  );
}
