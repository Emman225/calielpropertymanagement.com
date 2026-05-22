import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { faqData } from '../data';
import { ChevronDown, ChevronUp, HelpCircle, Phone, Mail, MessageSquare, Headphones, Building, TrendingUp, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const tabConfig = [
  {
    key: 'management' as const,
    label: 'Gestion Immobilière',
    icon: <Building className="h-4 w-4" />,
    firstId: 'faq-1',
  },
  {
    key: 'investment' as const,
    label: 'Investissement',
    icon: <TrendingUp className="h-4 w-4" />,
    firstId: 'faq-5',
  },
  {
    key: 'sales' as const,
    label: 'Vente & Achat',
    icon: <ShoppingBag className="h-4 w-4" />,
    firstId: 'faq-6',
  },
];

export default function FAQ() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'management' | 'investment' | 'sales'>('management');
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>('faq-1');

  const filteredFaqs = useMemo(() => {
    return faqData.filter((faq) => faq.category === activeTab);
  }, [activeTab]);

  const toggleExpand = (id: string) => {
    setExpandedFaqId(expandedFaqId === id ? null : id);
  };

  return (
    <div className="pb-20">

      {/* ── HERO HEADER ── */}
      <section className="relative overflow-hidden py-24">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1497366858526-0766cadbe8fa?auto=format&fit=crop&w=1600&q=80"
            alt="FAQ Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0F1D2C]/85 backdrop-blur-[2px]" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <span className="inline-flex items-center space-x-2 bg-accent/10 border border-accent/30 text-accent text-xs font-bold uppercase tracking-widest px-5 py-2 rounded-full">
              <HelpCircle className="h-3.5 w-3.5" />
              <span>Centre d'aide Caliel</span>
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight font-sans leading-tight">
              Toutes vos réponses,<br />
              <span className="text-accent">en un seul endroit.</span>
            </h1>
            <p className="max-w-2xl mx-auto text-base text-gray-300 font-light leading-relaxed">
              Retrouvez les réponses aux questions les plus fréquentes sur nos services immobiliers premium. Notre équipe d'experts reste à votre disposition pour toute demande spécifique.
            </p>
          </motion.div>

          {/* Quick contact pills */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-3 pt-2"
          >
            <a href="tel:+2250708727211" className="inline-flex items-center space-x-2 bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-semibold px-5 py-2.5 rounded-full backdrop-blur-sm transition-colors">
              <Phone className="h-3.5 w-3.5 text-accent" />
              <span>+225 07 08 72 72 11</span>
            </a>
            <a href="mailto:info@calielpropertymanagement.com" className="inline-flex items-center space-x-2 bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-semibold px-5 py-2.5 rounded-full backdrop-blur-sm transition-colors">
              <Mail className="h-3.5 w-3.5 text-accent" />
              <span>info@calielpropertymanagement.com</span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* ── CALL CENTER BANNER ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative rounded-3xl overflow-hidden h-72 md:h-96 shadow-2xl"
        >
          <img
            src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1600&q=80"
            alt="Équipe service client Caliel"
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F1D2C]/90 via-[#0F1D2C]/60 to-transparent" />
          <div className="absolute inset-0 flex items-center px-8 md:px-14">
            <div className="space-y-3 max-w-lg">
              <div className="flex items-center space-x-2">
                <Headphones className="h-5 w-5 text-accent" />
                <span className="text-accent text-xs font-bold uppercase tracking-widest">Support Premium 24h/24</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-white font-sans leading-snug">
                Une équipe dédiée à votre<br className="hidden md:block" /> service immobilier
              </h2>
              <p className="text-gray-300 text-sm leading-relaxed hidden md:block">
                Nos conseillers spécialisés répondent à chacune de vos questions avec rapidité et expertise.
              </p>
            </div>
          </div>
          {/* Right floating cards */}
          <div className="absolute right-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-3">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-5 py-3 text-white text-center">
              <span className="text-2xl font-extrabold text-accent block">24h</span>
              <span className="text-[10px] uppercase tracking-widest font-bold text-gray-300">Temps de réponse</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-5 py-3 text-white text-center">
              <span className="text-2xl font-extrabold text-accent block">98%</span>
              <span className="text-[10px] uppercase tracking-widest font-bold text-gray-300">Satisfaction client</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── MAIN FAQ SECTION ── */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 space-y-10">

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap justify-center gap-3"
        >
          {tabConfig.map((tab) => (
            <button
              key={tab.key}
              onClick={() => {
                setActiveTab(tab.key);
                setExpandedFaqId(tab.firstId);
              }}
              className={`inline-flex items-center space-x-2 px-6 py-3 rounded-xl text-sm font-bold uppercase tracking-wider border transition-all duration-300 ${activeTab === tab.key
                ? 'bg-primary text-white border-primary shadow-[0_8px_24px_-8px_rgba(0,59,109,0.5)]'
                : 'bg-white text-gray-600 border-gray-200 hover:border-primary hover:text-primary shadow-sm'
                }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </motion.div>

        {/* Accordion */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

          {/* Left: Questions */}
          <div className="lg:col-span-8 space-y-4">
            {filteredFaqs.map((faq, index) => {
              const isOpen = expandedFaqId === faq.id;
              return (
                <motion.div
                  key={faq.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.07, duration: 0.4 }}
                  className={`rounded-2xl border overflow-hidden transition-all duration-300 ${isOpen
                    ? 'border-accent bg-white shadow-[0_8px_32px_-8px_rgba(247,148,29,0.25)]'
                    : 'border-gray-150 bg-white hover:border-primary/30 shadow-md hover:shadow-lg'
                    }`}
                >
                  <button
                    onClick={() => toggleExpand(faq.id)}
                    className="w-full text-left px-6 py-5 flex items-center justify-between outline-none group"
                  >
                    <div className="flex items-center space-x-4">
                      {/* Number badge */}
                      <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-extrabold transition-colors duration-300 ${isOpen ? 'bg-accent text-white' : 'bg-gray-100 text-gray-500 group-hover:bg-accent/10 group-hover:text-accent'
                        }`}>
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className={`font-bold text-sm sm:text-base tracking-tight font-sans transition-colors duration-300 ${isOpen ? 'text-accent' : 'text-primary group-hover:text-primary-light'
                        }`}>
                        {faq.question}
                      </span>
                    </div>
                    {isOpen
                      ? <ChevronUp className="h-5 w-5 text-accent shrink-0 ml-4" />
                      : <ChevronDown className="h-5 w-5 text-gray-400 shrink-0 ml-4 group-hover:text-accent transition-colors" />
                    }
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-2 border-t border-orange-100">
                          <p className="text-sm text-gray-600 leading-relaxed font-sans pl-12">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* Right: Sidebar */}
          <div className="lg:col-span-4 space-y-6">

            {/* Need Help card */}
            <div className="bg-[#0F1D2C] rounded-2xl p-6 text-white space-y-4">
              <div className="bg-accent/10 w-12 h-12 rounded-xl flex items-center justify-center">
                <MessageSquare className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-extrabold text-lg font-sans leading-tight">Vous avez encore des questions ?</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Notre équipe d'experts répond sous 24h à toutes vos demandes personnalisées.
              </p>
              <button
                onClick={() => navigate('/contact')}
                className="w-full bg-accent hover:bg-[#e07a10] text-white font-bold text-xs uppercase tracking-widest py-3.5 rounded-xl transition-colors shadow-[0_8px_20px_-8px_rgba(247,148,29,0.5)]"
              >
                Contacter notre équipe
              </button>
            </div>

            {/* Stats */}
            <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm space-y-4">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100 pb-3">
                Pourquoi Caliel ?
              </h4>
              {[
                { value: '+10 ans', label: "d'expérience sectorielle" },
                { value: '98%', label: 'de clients satisfaits' },
                { value: '24h/24', label: 'de disponibilité' },
              ].map((stat, i) => (
                <div key={i} className="flex items-center justify-between">
                  <span className="text-xs text-gray-500 font-medium">{stat.label}</span>
                  <span className="text-base font-extrabold text-accent">{stat.value}</span>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
