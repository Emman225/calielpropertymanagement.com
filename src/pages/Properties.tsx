import React, { useState, useMemo } from 'react';
import { propertiesData } from '../data';
import { Property } from '../types';
import { Search, MapPin, BedDouble, Bath, Maximize2, X, Send, Calendar, MessageCircle, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Properties() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeType, setActiveType] = useState<'all' | 'buy' | 'rent'>('all');
  const [activeCategory, setActiveCategory] = useState<'all' | 'residential' | 'commercial'>('all');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  // Inquiry states for simulation
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquirySubmitted, setInquirySubmitted] = useState(false);

  // Filter properties based on type, category, and search text
  const filteredProperties = useMemo(() => {
    return propertiesData.filter((prop) => {
      // Search term filter
      const matchesSearch =
        prop.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prop.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prop.description.toLowerCase().includes(searchTerm.toLowerCase());

      // Type filter
      const matchesType = activeType === 'all' || prop.type === activeType;

      // Category filter
      const matchesCategory =
        activeCategory === 'all' || prop.category === activeCategory;

      return matchesSearch && matchesType && matchesCategory;
    });
  }, [searchTerm, activeType, activeCategory]);

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (favorites.includes(id)) {
      setFavorites(favorites.filter((favId) => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inquiryName.trim() && inquiryEmail.trim()) {
      setInquirySubmitted(true);
      setTimeout(() => {
        setInquirySubmitted(false);
        setInquiryName('');
        setInquiryEmail('');
        setSelectedProperty(null);
      }, 3500);
    }
  };

  return (
    <div className="pb-16 space-y-12">
      {/* Search Header Banner (matches Image 4 layout style) */}
      <section className="bg-brand-dark py-12 px-4 shadow-inner relative overflow-hidden text-center">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80"
            alt="Propriétés de Luxe"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/85 backdrop-blur-[2px]" />
        </div>

        <div className="max-w-5xl mx-auto space-y-6 relative z-10">
          <div className="space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
              CALIEL PROPERTY MANAGEMENT
            </span>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight font-sans">
              Projets & Propriétés de Prestige
            </h1>
            <p className="text-gray-400 text-xs sm:text-sm max-w-2xl mx-auto">
              Découvrez notre sélection exclusive de villas de prestige, de lofts contemporains et d'immeubles commerciaux d'affaires de classe mondiale.
            </p>
          </div>

          {/* Interactive Search & Filter Action Bar */}
          <div className="glass-panel-dark rounded-2xl p-4 sm:p-5 max-w-4xl mx-auto border border-white/10 shadow-xl space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              {/* Type Selectors: BUY / RENT */}
              <div className="md:col-span-5 flex p-1 bg-white/5 rounded-xl border border-white/10">
                <button
                  onClick={() => setActiveType('all')}
                  className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all ${activeType === 'all'
                    ? 'bg-accent text-white shadow-md'
                    : 'text-gray-300 hover:text-white'
                    }`}
                >
                  Tout
                </button>
                <button
                  onClick={() => setActiveType('buy')}
                  className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all ${activeType === 'buy'
                    ? 'bg-accent text-white shadow-md'
                    : 'text-gray-300 hover:text-white'
                    }`}
                >
                  Achat
                </button>
                <button
                  onClick={() => setActiveType('rent')}
                  className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all ${activeType === 'rent'
                    ? 'bg-accent text-white shadow-md'
                    : 'text-gray-300 hover:text-white'
                    }`}
                >
                  Louer
                </button>
              </div>

              {/* Category Selectors: RESIDENTIAL / COMMERCIAL */}
              <div className="md:col-span-4 flex p-1 bg-white/5 rounded-xl border border-white/10">
                <button
                  onClick={() => setActiveCategory('all')}
                  className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all ${activeCategory === 'all'
                    ? 'bg-primary-light text-white shadow-md'
                    : 'text-gray-300 hover:text-white'
                    }`}
                >
                  Tous Secteurs
                </button>
                <button
                  onClick={() => setActiveCategory('residential')}
                  className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all ${activeCategory === 'residential'
                    ? 'bg-primary-light text-white shadow-md'
                    : 'text-gray-300 hover:text-white'
                    }`}
                >
                  Résidentiel
                </button>
                <button
                  onClick={() => setActiveCategory('commercial')}
                  className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all ${activeCategory === 'commercial'
                    ? 'bg-primary-light text-white shadow-md'
                    : 'text-gray-300 hover:text-white'
                    }`}
                >
                  Commercial
                </button>
              </div>

              {/* Keyword text search input with Icon */}
              <div className="md:col-span-3 relative">
                <input
                  type="text"
                  placeholder="Recherche (ex. Malibu, Cocody)..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-white/10 border border-white/15 focus:border-accent text-white rounded-xl py-2.5 pl-4 pr-10 text-xs focus:outline-none transition-all placeholder:text-gray-450"
                />
                <Search className="absolute right-3.5 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Properties Grid Display */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredProperties.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-gray-100 shadow-xs max-w-xl mx-auto space-y-4">
            <Search className="h-12 w-12 text-gray-300 mx-auto" />
            <h3 className="text-lg font-bold text-primary">Aucun bien ne correspond à vos critères</h3>
            <p className="text-xs text-gray-500 max-w-sm mx-auto">
              Essayez de modifier vos filtres d'achat/location ou l'orthographe du mot recherché pour de meilleurs résultats.
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setActiveType('all');
                setActiveCategory('all');
              }}
              className="mt-2 text-xs font-bold uppercase bg-primary hover:bg-primary-light text-white px-5 py-2.5 rounded-lg transition-colors"
            >
              Réinitialiser les Filtres
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProperties.map((prop, index) => {
              const isFav = favorites.includes(prop.id);
              return (
                <motion.div
                  key={prop.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: index * 0.1, duration: 0.6, ease: "easeOut" }}
                  whileHover={{ y: -10, transition: { duration: 0.4 } }}
                  onClick={() => setSelectedProperty(prop)}
                  className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col justify-between cursor-pointer group"
                >
                  <div>
                    {/* Property Card Thumbnail Overlay */}
                    <div className="h-64 overflow-hidden relative">
                      <img
                        src={prop.image}
                        alt={prop.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                        referrerPolicy="no-referrer"
                      />

                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={(e) => toggleFavorite(prop.id, e)}
                        className={`absolute top-4 right-4 p-3 rounded-full shadow-lg backdrop-blur-md transition-colors ${isFav
                          ? 'bg-red-550 text-white fill-current border border-red-500'
                          : 'bg-white/90 hover:bg-white text-gray-600 hover:text-red-550 border border-transparent'
                          }`}
                        aria-label="Add to Favorites"
                      >
                        <Heart className={`h-4 w-4 ${isFav ? 'fill-current' : ''}`} />
                      </motion.button>

                      {/* Buy/Rent Badge Overlay */}
                      <span className="absolute top-4 left-4 bg-brand-dark/90 backdrop-blur-md text-accent font-extrabold text-[10px] tracking-wider uppercase py-2 px-4 rounded-full shadow-xl">
                        {prop.type === 'buy' ? 'Acheter' : 'Location'}
                      </span>

                      {/* Specs Tag Strip Overlay */}
                      {prop.price && (
                        <div className="absolute bottom-4 left-4 right-4 bg-brand-dark/80 backdrop-blur-xs px-4 py-3 rounded-xl flex items-center justify-between text-white border border-white/5 shadow-md">
                          <span className="text-sm font-extrabold text-accent font-sans">
                            {prop.price}
                          </span>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-gray-300">
                            Prestige Level
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Content text */}
                    <div className="p-6 space-y-4">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-1 text-gray-500">
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-accent" />
                          <span className="text-xs truncate font-medium">{prop.location}</span>
                        </div>
                        <h3 className="text-base font-bold text-primary group-hover:text-primary-light transition-colors line-clamp-1 font-sans">
                          {prop.title}
                        </h3>
                      </div>

                      <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
                        {prop.description}
                      </p>
                    </div>
                  </div>

                  {/* Icon details summary footer */}
                  <div className="px-6 pb-6 pt-3 border-t border-gray-100 flex items-center justify-between text-gray-600 text-xs">
                    <div className="flex items-center space-x-4">
                      {prop.beds && (
                        <div className="flex items-center space-x-1.5" title="Bedrooms">
                          <BedDouble className="h-4 w-4 text-gray-400 shrink-0" />
                          <span className="font-semibold">{prop.beds} p.</span>
                        </div>
                      )}
                      {prop.baths && (
                        <div className="flex items-center space-x-1.5" title="Bathrooms">
                          <Bath className="h-4 w-4 text-gray-400 shrink-0" />
                          <span className="font-semibold">{prop.baths} sdb</span>
                        </div>
                      )}
                      {prop.area && (
                        <div className="flex items-center space-x-1.5" title="Surface Area">
                          <Maximize2 className="h-4 w-4 text-gray-400 shrink-0" />
                          <span className="font-semibold">{prop.area}</span>
                        </div>
                      )}
                    </div>

                    <span className="text-[10px] font-bold uppercase text-accent tracking-wider float-right group-hover:translate-x-0.5 transition-transform">
                      Détails →
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </section>

      {/* High-fidelity Lightbox/Inquiry detail modal */}
      <AnimatePresence>
        {selectedProperty && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-md flex items-center justify-center p-4"
          >
            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.9, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="bg-white rounded-3xl overflow-hidden max-w-4xl w-full max-h-[90vh] shadow-2xl border border-white/20 grid grid-cols-1 md:grid-cols-12 relative"
            >
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setSelectedProperty(null)}
                className="absolute top-4 right-4 z-10 p-3 bg-brand-dark/80 hover:bg-brand-dark text-white rounded-full shadow-xl backdrop-blur-md transition-colors cursor-pointer"
                aria-label="Close details"
              >
                <X className="h-5 w-5" />
              </motion.button>

              {/* Photo representation side */}
              <div className="md:col-span-7 h-60 md:h-[600px] relative">
                <img
                  src={selectedProperty.image}
                  alt={selectedProperty.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                  <span className="bg-accent text-white font-extrabold text-[10px] tracking-widest uppercase px-3 py-1 rounded-full outline-hidden inline-block shadow-xs">
                    {selectedProperty.type === 'buy' ? 'Achat - Prestige' : 'En Location'}
                  </span>
                  <p className="text-xl sm:text-2xl font-extrabold font-sans leading-tight">
                    {selectedProperty.title}
                  </p>
                  <p className="text-xs text-gray-300 flex items-center">
                    <MapPin className="h-3.5 w-3.5 mr-1" />
                    {selectedProperty.location}
                  </p>
                </div>
              </div>

              {/* Form & details panel side */}
              <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto max-h-[600px]">
                <div className="space-y-6">
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">
                      Prix Demandé
                    </span>
                    <span className="text-2xl font-extrabold text-primary font-sans leading-none block">
                      {selectedProperty.price}
                    </span>
                  </div>

                  {/* Surface area specs list */}
                  <div className="grid grid-cols-3 gap-3 py-3 border-y border-gray-100 text-center text-primary">
                    {selectedProperty.beds && (
                      <div className="bg-gray-50 rounded-xl p-2.5">
                        <BedDouble className="h-4.5 w-4.5 mx-auto text-accent mb-1" />
                        <span className="block text-xs font-bold font-sans">{selectedProperty.beds} Beds</span>
                      </div>
                    )}
                    {selectedProperty.baths && (
                      <div className="bg-gray-50 rounded-xl p-2.5">
                        <Bath className="h-4.5 w-4.5 mx-auto text-accent mb-1" />
                        <span className="block text-xs font-bold font-sans">{selectedProperty.baths} Baths</span>
                      </div>
                    )}
                    {selectedProperty.area && (
                      <div className="bg-gray-50 rounded-xl p-2.5">
                        <Maximize2 className="h-4.5 w-4.5 mx-auto text-accent mb-1" />
                        <span className="block text-xs font-bold font-sans">{selectedProperty.area}</span>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase text-primary tracking-wider">Description</h4>
                    <p className="text-xs text-gray-500 leading-relaxed font-sans">
                      {selectedProperty.description} Pour en savoir plus et planifier un entretien confidentiel ou une inspection physique accompagnée de nos experts, veuillez compléter notre formulaire ci-dessous.
                    </p>
                  </div>
                </div>

                {/* Simulated appointment inquiry form */}
                <div className="pt-6 border-t border-gray-100 mt-6">
                  {inquirySubmitted ? (
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="text-center bg-green-50 rounded-2xl p-4 border border-green-150 space-y-1.5"
                    >
                      <Calendar className="h-8 w-8 text-green-600 mx-auto animate-bounce" />
                      <h4 className="font-bold text-xs text-green-800 uppercase">Demande Planifiée</h4>
                      <p className="text-[10px] text-green-600">
                        Notre administrateur de compte Caliel vous contactera sous 2 heures avec le dossier complet.
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleInquirySubmit} className="space-y-3">
                      <span className="text-[10px] font-bold uppercase text-primary tracking-wider block">
                        Demande de Renseignement Rapide
                      </span>
                      <input
                        type="text"
                        placeholder="Votre Nom Complet"
                        required
                        value={inquiryName}
                        onChange={(e) => setInquiryName(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 focus:border-accent rounded-xl py-2 px-3 text-xs focus:outline-none"
                      />
                      <input
                        type="email"
                        placeholder="Votre Adresse Email"
                        required
                        value={inquiryEmail}
                        onChange={(e) => setInquiryEmail(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 focus:border-accent rounded-xl py-2 px-3 text-xs focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="w-full bg-accent hover:bg-accent-dark text-white font-bold text-xs uppercase tracking-wider py-2.5 rounded-xl flex items-center justify-center space-x-2 transition-colors cursor-pointer"
                      >
                        <Send className="h-3.5 w-3.5" />
                        <span>Envoyer le Dossier</span>
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
