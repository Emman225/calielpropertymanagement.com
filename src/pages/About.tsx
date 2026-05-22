import React from 'react';
import { timelineEvents, coreValuesData } from '../data';
import { Shield, Award, Users, CheckCircle2, Star, HelpingHand, Building2, Layout, Users2, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  const coreValuesIcons: Record<string, React.ReactNode> = {
    integrity: <Shield className="h-8 w-8 text-accent" />,
    excellence: <Award className="h-8 w-8 text-accent" />,
    partnership: <Users className="h-8 w-8 text-accent" />,
  };

  const certifications = [
    { name: 'CERTIFIED PROPERTY MANAGER', desc: 'Gestion Rigoureuse Éthique', icon: <CheckCircle2 className="h-8 w-8 text-emerald-600" /> },
    { name: 'AWARD WINNER 2023', desc: 'Best Management Company', icon: <Star className="h-8 w-8 text-accent" /> },
    { name: 'MEMBER ASSOCIATION OF REALTORS', desc: 'Standard Transactionnel de Référence', icon: <Users className="h-8 w-8 text-primary" /> },
    { name: 'ISO 9001 QUALITY SYSTEM', desc: 'Audit Comptable & Légal Certifié', icon: <HelpingHand className="h-8 w-8 text-blue-600" /> },
  ];

  const stats = [
    { label: 'Propriétés Gérées', value: '1,200+', icon: <Building2 className="h-6 w-6" /> },
    { label: 'Clients Satisfaits', value: '450+', icon: <Users2 className="h-6 w-6" /> },
    { label: 'Expertise Immobilière', value: '15+', sub: 'Ans', icon: <Award className="h-6 w-6" /> },
    { label: 'Taux d\'Occupation', value: '98%', icon: <TrendingUp className="h-6 w-6" /> },
  ];

  return (
    <div className="pb-16 space-y-24">
      {/* ── HERO HEADER ── */}
      <section className="relative py-32 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80"
            alt="Bureau Caliel"
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-primary/85 backdrop-blur-[2px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.3em] text-accent block"
          >
            Découvrez Notre Excellence
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white tracking-tight font-sans leading-tight"
          >
            L'IMMOBILIER DE PRESTIGE<br />REPENSI À ABIDJAN
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-3xl mx-auto text-sm sm:text-base lg:text-lg text-gray-200 font-medium font-sans leading-relaxed opacity-90"
          >
            Caliel Property Management administre les plus beaux parcs immobiliers de Côte d'Ivoire avec une rigueur comptable et une transparence absolue.
          </motion.p>
        </div>
      </section>

      {/* ── CORPORATE VISION SECTION ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Executive side */}
          <div className="lg:col-span-6 relative group">
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-accent/20 rounded-[3rem] -z-10 blur-2xl group-hover:bg-accent/30 transition-colors" />
            <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-primary/10 rounded-[3rem] -z-10 blur-2xl" />
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="rounded-[2.5rem] overflow-hidden shadow-2xl h-[500px] border border-white/20"
            >
              <img
                src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80"
                alt="Bureau Exécutif Caliel"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </motion.div>
          </div>

          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-5 py-2 rounded-full inline-block">
                Vision Stratégique
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-primary font-sans leading-tight">
                La rigueur au service de votre patrimoine
              </h2>
              <div className="h-1.5 w-20 bg-accent rounded-full" />
            </div>

            <div className="space-y-6 text-gray-600 leading-relaxed font-sans text-sm sm:text-base">
              <p>
                Depuis notre fondation à Abidjan, nous avons à cœur d'offrir plus qu'un simple service de conciergerie. Caliel incarne un cadre de confiance, régi par des standards de gestion qui protègent la valeur de vos actifs.
              </p>
              <p>
                Qu'il s'agisse de gestion comptable locative ou d'une syndication complète de copropriétés de luxe, nos équipes opèrent avec une diligence sans compromis.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="bg-brand-bg p-6 rounded-3xl border border-gray-100 flex flex-col space-y-2">
                <span className="text-2xl font-extrabold text-primary">100%</span>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Transparence</span>
              </div>
              <div className="bg-brand-bg p-6 rounded-3xl border border-gray-100 flex flex-col space-y-2">
                <span className="text-2xl font-extrabold text-accent">Audité</span>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Gestion Risque</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── KEY FIGURES (Replacement for Map) ── */}
      <section className="bg-[#0F1D2C] py-20 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 space-y-3">
            <span className="text-accent text-xs font-bold uppercase tracking-[0.3em]">Notre Influence</span>
            <h2 className="text-white text-3xl sm:text-4xl font-extrabold">L'EXCELLENCE EN CHIFFRES</h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-[2rem] text-center space-y-4"
              >
                <div className="w-12 h-12 bg-accent/20 rounded-2xl flex items-center justify-center mx-auto text-accent mb-2">
                  {stat.icon}
                </div>
                <div className="space-y-1">
                  <div className="text-3xl sm:text-4xl font-extrabold text-white font-sans">
                    {stat.value}
                    {stat.sub && <span className="text-sm ml-1 text-accent uppercase">{stat.sub}</span>}
                  </div>
                  <div className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/5 px-4 py-2 rounded-full">
            Notre Héritage
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-primary tracking-tight font-sans">
            CROISSANCE DE CALIEL
          </h2>
          <div className="h-1 w-12 bg-accent mx-auto" />
        </div>

        <div className="relative border-l-2 border-gray-100 max-w-3xl mx-auto pl-8 sm:pl-12 space-y-12">
          {timelineEvents.map((event, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="relative group"
            >
              <div className="absolute -left-[41px] sm:-left-[57px] top-1 bg-white border-2 border-accent text-accent rounded-full p-2.5 shadow-md flex items-center justify-center transition-transform group-hover:scale-110 z-10">
                <CheckCircle2 className="h-4 w-4" />
              </div>

              <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-xl hover:shadow-2xl transition-all duration-300">
                <span className="inline-block text-[11px] font-extrabold text-accent bg-accent/10 px-3 py-1 rounded-lg mb-3">
                  {event.year}
                </span>
                <h3 className="text-lg font-bold text-primary font-sans mb-2 uppercase tracking-wide">
                  {event.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed font-sans opacity-90">
                  {event.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── CORE VALUES ── */}
      <section className="bg-[#f8f9fa] py-24 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-20 space-y-4">
            <span className="text-xs font-bold text-accent uppercase tracking-widest font-mono">
              Nos Principes
            </span>
            <h2 className="text-3xl font-extrabold text-primary font-sans uppercase lg:text-4xl">
              VALEURS FONDAMENTALES
            </h2>
            <div className="h-1.5 w-16 bg-accent mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {coreValuesData.map((val) => (
              <motion.div
                key={val.id}
                whileHover={{ y: -10 }}
                className="bg-white rounded-[2.5rem] p-10 border border-gray-200/50 shadow-lg hover:shadow-2xl transition-all flex flex-col items-center text-center space-y-6"
              >
                <div className="bg-accent/10 p-5 rounded-[1.5rem] border border-accent/20">
                  {coreValuesIcons[val.id]}
                </div>
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-primary uppercase tracking-wider font-sans">
                    {val.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed font-sans opacity-90">
                    {val.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CERTIFICATIONS ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-gray-100 rounded-[3rem] p-12 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl pointer-events-none" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
            {certifications.map((cert, i) => (
              <div key={i} className="flex flex-col items-center text-center space-y-5">
                <motion.div
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  className="bg-[#0F1D2C]/5 p-4 rounded-2xl border border-primary/10"
                >
                  {cert.icon}
                </motion.div>
                <div>
                  <h4 className="text-[11px] font-extrabold text-primary tracking-widest leading-none uppercase mb-2">
                    {cert.name}
                  </h4>
                  <p className="text-[10px] font-bold text-accent uppercase opacity-70">{cert.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
