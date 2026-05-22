import React, { useState, useMemo } from 'react';
import { articlesData } from '../data';
import { Article } from '../types';
import { Calendar, Tag, Search, ArrowRight, BookOpen, Send, Sparkles, UserCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function News() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Tous');
  const [emailInput, setEmailInput] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [activeArticleId, setActiveArticleId] = useState<string | null>(null);

  // Filter Categories
  const categories = ['Tous', 'Conseils en investissement', 'Gestion Immobilière', 'Tendances du Marché'];

  // Filter articles based on category & search text
  const filteredArticles = useMemo(() => {
    return articlesData.filter((art) => {
      const matchesCategory = selectedCategory === 'Tous' || art.category === selectedCategory;
      const matchesSearch =
        art.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        art.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
        art.content.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  // Find featured article
  const featuredArticle = useMemo(() => {
    return articlesData.find((art) => art.featured) || articlesData[0];
  }, []);

  // Filter non-featured articles
  const secondaryArticles = useMemo(() => {
    return filteredArticles.filter((art) => art.id !== featuredArticle.id || selectedCategory !== 'Tous');
  }, [filteredArticles, featuredArticle, selectedCategory]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmailInput('');
      }, 3500);
    }
  };

  const handleReadArticle = (id: string) => {
    setActiveArticleId(activeArticleId === id ? null : id);
  };

  return (
    <div className="pb-16 space-y-12">
      {/* Editorial Header Cover (matches Image 6 style) */}
      <section className="relative py-24 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=80"
            alt="Actualités Caliel"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-primary/80 backdrop-blur-[2px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent block">
            Analyses & Synthèses Immobilières
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold text-white tracking-tight leading-none block">
            Actualités & Tendances
          </h1>
          <p className="max-w-2xl mx-auto text-xs sm:text-sm text-gray-200 font-medium font-sans">
            Analyses d'experts et tendances du marché de l'immobilier de luxe. Suivez les éclairages de nos conseillers juridiques et experts de marché pour réussir vos investissements en Côte d'Ivoire.
          </p>
        </div>
      </section>

      {/* Main Grid View */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

          {/* Left Column: List of articles (8 units wide) */}
          <div className="lg:col-span-8 space-y-12">

            {/* Category horizontal scroll bar */}
            <div className="flex overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 space-x-2 scrollbar-none">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4.5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors shrink-0 ${selectedCategory === cat
                    ? 'bg-primary text-white shadow-xs'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                >
                  {cat === 'Tous' ? 'Tous les articles' : cat}
                </button>
              ))}
            </div>

            {/* Keyword Search text inside content sector */}
            <div className="relative max-w-md">
              <input
                type="text"
                placeholder="Filtrer les actualités..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 focus:border-accent rounded-xl py-2.5 pl-4 pr-10 text-xs focus:outline-none"
              />
              <Search className="absolute right-3.5 top-3 h-4 w-4 text-gray-400" />
            </div>

            {/* Highlighted/Featured Main Article (Only visible when Category is set to All and search results has entries) */}
            {selectedCategory === 'Tous' && !searchTerm && featuredArticle && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-3xl overflow-hidden border border-gray-150/70 shadow-xs flex flex-col md:grid md:grid-cols-12 gap-0 overflow-hidden"
              >
                {/* Image panel Cover */}
                <div className="md:col-span-6 h-64 md:h-full relative overflow-hidden">
                  <img
                    src={featuredArticle.image}
                    alt={featuredArticle.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-4 left-4 bg-accent text-white font-extrabold text-[10px] uppercase tracking-wider py-1 px-3 rounded-md">
                    ★ En vedette
                  </span>
                </div>

                {/* Text Panel panel */}
                <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3 text-xs text-gray-500 font-bold uppercase tracking-wider">
                      <span className="text-accent">{featuredArticle.category}</span>
                      <span>•</span>
                      <span>{featuredArticle.date}</span>
                    </div>

                    <h2 className="text-xl sm:text-2xl font-serif font-bold text-primary tracking-tight leading-snug">
                      {featuredArticle.title}
                    </h2>

                    <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-sans">
                      {featuredArticle.summary}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-gray-100 mt-6 flex flex-col space-y-4">
                    {/* Read Toggle Box */}
                    <AnimatePresence>
                      {activeArticleId === featuredArticle.id && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="text-xs text-gray-600 bg-gray-50 p-4 rounded-xl leading-relaxed"
                        >
                          {featuredArticle.content}
                        </motion.p>
                      )}
                    </AnimatePresence>

                    <button
                      onClick={() => handleReadArticle(featuredArticle.id)}
                      className="bg-primary hover:bg-primary-light text-white font-bold text-xs uppercase tracking-widest px-6 py-3 rounded-xl flex items-center justify-center space-x-2 w-fit transition-colors cursor-pointer"
                    >
                      <BookOpen className="h-4 w-4" />
                      <span>{activeArticleId === featuredArticle.id ? 'Fermer la lecture' : 'Lire l\'Article'}</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* List of remaining secondary articles */}
            {secondaryArticles.length === 0 ? (
              <div className="text-center py-10 bg-gray-50 rounded-2xl border border-dashed border-gray-250">
                <p className="text-xs text-gray-500 font-bold">Aucun article de blog disponible.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {secondaryArticles.map((art, idx) => (
                  <motion.div
                    key={art.id}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.05, duration: 0.4 }}
                    className="bg-white rounded-2xl overflow-hidden border border-gray-150/70 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="h-48 overflow-hidden relative">
                        <img
                          src={art.image}
                          alt={art.title}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <span className="absolute bottom-4 left-4 bg-brand-dark/80 backdrop-blur-xs text-white text-[10px] font-bold uppercase py-1 px-3 rounded-md">
                          {art.category}
                        </span>
                      </div>

                      <div className="p-6 space-y-3">
                        <div className="flex items-center space-x-2 text-[10px] text-gray-400 font-bold uppercase">
                          <Calendar className="h-3 w-3 text-accent" />
                          <span>{art.date}</span>
                        </div>

                        <h3 className="text-base font-bold text-primary font-sans leading-snug line-clamp-2">
                          {art.title}
                        </h3>

                        <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
                          {art.summary}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-0 space-y-3">
                      <AnimatePresence>
                        {activeArticleId === art.id && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="text-xs text-gray-600 bg-gray-50 p-4 rounded-xl leading-relaxed"
                          >
                            {art.content}
                          </motion.p>
                        )}
                      </AnimatePresence>

                      <button
                        onClick={() => handleReadArticle(art.id)}
                        className="text-xs font-bold text-accent hover:text-accent-dark flex items-center space-x-1 uppercase tracking-wider pt-2 border-t border-gray-100 w-full text-left"
                      >
                        <span>{activeArticleId === art.id ? '✓ Masquer le contenu' : 'Lire l\'article completo →'}</span>
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Sidebar content (4 units wide) */}
          <div className="lg:col-span-4 space-y-8">

            {/* Newsletter widget (matches Image 6 sidebar visual) */}
            <div className="bg-brand-dark text-white p-6 sm:p-8 rounded-3xl border border-white/5 shadow-xl space-y-6">
              <div className="space-y-2">
                <Sparkles className="h-6 w-6 text-accent" />
                <h3 className="text-lg font-bold tracking-tight font-sans">
                  Abonnez-vous à notre Newsletter
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Recevez directement par email notre rapport de tendance mensuel sur le marché haut de gamme d'Abidjan.
                </p>
              </div>

              {subscribed ? (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="bg-green-600/20 text-green-300 rounded-2xl p-4 border border-green-500/30 text-center flex flex-col items-center space-y-1.5"
                >
                  <UserCheck className="h-6 w-6" />
                  <span className="text-xs font-bold uppercase tracking-wider">Inscription confirmée</span>
                </motion.div>
              ) : (
                <form onSubmit={handleSubscribe} className="space-y-3">
                  <input
                    type="email"
                    placeholder="Votre adresse email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className="w-full bg-white/10 border border-white/15 focus:border-accent text-white rounded-xl py-3 px-4 text-xs focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="w-full bg-accent hover:bg-accent-dark text-white font-bold text-xs uppercase tracking-widest py-3 rounded-xl flex items-center justify-center space-x-2 transition-colors cursor-pointer text-center"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>S'abonner</span>
                  </button>
                </form>
              )}
            </div>

            {/* Popular Topics tag cloud */}
            <div className="bg-white rounded-3xl border border-gray-100 p-6 space-y-4">
              <h3 className="text-sm font-bold text-primary uppercase tracking-wider pb-2 border-b border-gray-100">
                Sujets Populaires
              </h3>
              <div className="flex flex-wrap gap-2 pt-1">
                {['Eco-Luxury', 'Sustainability', 'Abidjan', 'Syndic Law', 'Appraisal', 'Plateau Office', 'Assinie Beach', 'Villa Design'].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setSearchTerm(tag)}
                    className="px-3 py-1.5 bg-gray-50 hover:bg-gray-100 text-gray-600 text-[10px] font-bold uppercase rounded-lg border border-gray-150 transition-colors"
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Recent Posts List with simple click to read */}
            <div className="bg-white rounded-3xl border border-gray-100 p-6 space-y-4">
              <h3 className="text-sm font-bold text-primary uppercase tracking-wider pb-2 border-b border-gray-100">
                Articles Récents
              </h3>
              <div className="space-y-4 pt-1">
                {articlesData.map((art) => (
                  <button
                    key={art.id}
                    onClick={() => {
                      setSelectedCategory('Tous');
                      setSearchTerm(art.title);
                      window.scrollTo({ top: 150, behavior: 'smooth' });
                    }}
                    className="text-left flex items-start space-x-3.5 group cursor-pointer w-full"
                  >
                    <img
                      src={art.image}
                      alt={art.title}
                      className="w-14 h-14 object-cover rounded-xl shrink-0"
                    />
                    <div className="space-y-0.5">
                      <span className="text-[10px] font-bold text-accent uppercase">{art.category}</span>
                      <h4 className="text-xs font-bold text-primary group-hover:text-primary-light transition-colors line-clamp-2">
                        {art.title}
                      </h4>
                    </div>
                  </button>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>
    </div>
  );
}
