import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { servicesData } from '../data';
import * as Icons from 'lucide-react';
import { motion } from 'motion/react';

export default function Services() {
  const location = useLocation();
  const navigate = useNavigate();

  // Highlight or scroll to service if hash present
  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [location.hash]);

  const handleConsultService = (serviceName: string) => {
    navigate(`/contact?interest=${encodeURIComponent(serviceName)}`);
  };

  // Helper to dynamically render Lucide Icons by string name
  const renderIcon = (iconName: string) => {
    const IconComponent = (Icons as any)[iconName];
    if (IconComponent) {
      return <IconComponent className="h-6 w-6 text-accent" />;
    }
    return <Icons.HelpCircle className="h-6 w-6 text-accent" />;
  };

  return (
    <div className="pb-16 space-y-16">
      {/* Intro Accent Banner (matches Image 2 banner visual styling) */}
      <section className="bg-primary text-white py-20 relative overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80"
            alt="Services Immobiliers"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/85 backdrop-blur-[1px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-accent bg-white/10 px-3.5 py-1.5 rounded-full inline-block">
            Services Professionnels de Premier Ordre
          </span>
          <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight font-sans">
            Nos Services Premium
          </h1>
          <p className="max-w-3xl text-sm sm:text-base text-gray-200 leading-relaxed font-sans">
            Élever votre expérience immobilière grâce à des solutions complètes et expertes de gestion et d'investissement. Nos approches modernes allient rigueur légale, audit comptable précis et dévouement au client.
          </p>
        </div>
      </section>

      {/* Grid of the 9 professional detailed services (matches Image 2) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-primary font-sans">
            UNE GAMME COMPLÈTE DE SOLUTIONS
          </h2>
          <p className="text-xs text-gray-400 font-bold uppercase tracking-widest text-accent">
            CALIEL EXPERTISE IMMOBILIÈRE
          </p>
          <div className="h-1 w-12 bg-accent mx-auto mt-2 rounded" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, idx) => {
            const hasHash = location.hash === `#${service.id}`;

            return (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: idx * 0.1, duration: 0.6, ease: "easeOut" }}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                className={`bg-white rounded-2xl overflow-hidden border transition-all duration-300 flex flex-col justify-between ${hasHash
                  ? 'ring-2 ring-accent border-accent shadow-2xl bg-orange-50/10'
                  : 'border-gray-100 shadow-lg hover:shadow-2xl'
                  }`}
              >
                <div>
                  {/* Service Card Photo with referrerPolicy */}
                  <div className="h-48 col-span-1 overflow-hidden relative group">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-xs p-2.5 rounded-xl shadow-md">
                      {renderIcon(service.icon || 'HelpCircle')}
                    </div>
                    {/* Tiny gradient fading under title */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
                  </div>

                  {/* Text Contents */}
                  <div className="p-6 space-y-3">
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold tracking-widest text-accent uppercase block">
                        {service.titleSecondary}
                      </span>
                      <h3 className="text-lg font-bold text-primary tracking-tight font-sans">
                        {service.title}
                      </h3>
                    </div>
                    <p className="text-xs text-gray-500 leading-relaxed font-sans">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Consult Action */}
                <div className="p-6 pt-0">
                  <button
                    onClick={() => handleConsultService(`${service.title} (${service.titleSecondary})`)}
                    className="w-full bg-primary hover:bg-primary-light text-white font-bold text-xs uppercase tracking-wider py-3 rounded-lg shadow-sm transition-colors cursor-pointer"
                  >
                    Faire une Demande d'Audit
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Trust & Accreditations strip */}
      <section className="bg-brand-bg py-12 border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block font-mono">
            - ACCRÉDITATIONS & STANDARDS INTERNATIONAUX -
          </span>
          <div className="flex flex-wrap justify-center items-center gap-10 opacity-70">
            <div className="flex items-center space-x-2">
              <Icons.ShieldCheck className="h-6 w-6 text-primary" />
              <span className="text-xs font-bold text-primary">CONFORME ISO 9001</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icons.Award className="h-6 w-6 text-primary" />
              <span className="text-xs font-bold text-primary">CERTIFIED PROPERTY MANAGER</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icons.FileText className="h-6 w-6 text-primary" />
              <span className="text-xs font-bold text-primary">CHARTE EXCELLENCE NATIONAL REALTORS</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
