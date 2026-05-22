import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, ArrowRight, Search, MapPin, Building, Key } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const slides = [
    {
        id: 0,
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1920&q=80', // belle villa moderne vue de l'extérieur (immobilier clair)
        title: "L'Excellence\nImmobilière",
        subtitle: "Propriétés exclusives, opportunités d'investissement à haut rendement et gestion de patrimoine sur mesure.",
        cta: "Explorer Nos Biens",
        link: "/properties"
    },
    {
        id: 1,
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=80',
        title: "Gestion Intelligente\net Innovante",
        subtitle: "Des services de gestion immobilière efficaces, sécurisés et performants, assurant votre tranquillité d'esprit.",
        cta: "Nos Solutions",
        link: "/services"
    },
    {
        id: 2,
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80',
        title: "Investissez dans\nle Futur",
        subtitle: "Des opportunités immobilières modernes et prestigieuses conçues pour les investisseurs exigeants.",
        cta: "Contacter un Expert",
        link: "/contact"
    }
];

export default function HeroSlider() {
    const [current, setCurrent] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);
    const navigate = useNavigate();

    const nextSlide = useCallback(() => {
        setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, []);

    const prevSlide = () => {
        setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    };

    useEffect(() => {
        if (!isAutoPlaying) return;
        const interval = setInterval(nextSlide, 7000); // 7 secondes pour bien apprécier les détails
        return () => clearInterval(interval);
    }, [isAutoPlaying, nextSlide]);

    // Premium Image Transition (Cinematic Fade + Scale + Blur)
    const imageVariants = {
        hidden: { scale: 1.15, opacity: 0, filter: "brightness(0.5) blur(15px)" },
        visible: {
            scale: 1.02,
            opacity: 1,
            filter: "brightness(1) blur(0px)",
            transition: { duration: 1.6, ease: [0.16, 1, 0.3, 1] }
        },
        exit: {
            scale: 1,
            opacity: 0,
            filter: "brightness(0.3) blur(10px)",
            transition: { duration: 1.2, ease: "easeInOut" }
        }
    };

    // Text container for stagger effect
    const contentVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15, delayChildren: 0.5 }
        },
        exit: {
            opacity: 0,
            transition: { staggerChildren: 0.1, staggerDirection: -1, duration: 0.4 }
        }
    };

    // Text Reveal effect (Slide up and fade)
    const textRevealVariants = {
        hidden: { y: "100%", opacity: 0, rotateX: 20 },
        visible: {
            y: 0,
            opacity: 1,
            rotateX: 0,
            transition: { duration: 1, ease: [0.16, 1, 0.3, 1] }
        },
        exit: {
            y: "-50%",
            opacity: 0,
            transition: { duration: 0.5 }
        }
    };

    return (
        <div
            className="relative w-full h-[85vh] min-h-[600px] overflow-hidden bg-[#0A0A0A]"
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
        >
            <AnimatePresence mode="sync">
                <motion.div
                    key={current}
                    className="absolute inset-0"
                >
                    {/* Background Image Animation */}
                    <motion.img
                        src={slides[current].image}
                        alt="Hero Background"
                        variants={imageVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="absolute inset-0 w-full h-full object-cover origin-center"
                        referrerPolicy="no-referrer"
                    />

                    {/* Overlay Gradients for Depth and Readability */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0F1D2C]/90 via-[#0F1D2C]/40 to-transparent z-10" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-transparent to-transparent z-10" />
                    <div className="absolute inset-0 bg-black/10 z-10" />

                    {/* Animated Ambient Light Globs */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 0.4, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 2, ease: "easeOut" }}
                        className="absolute top-1/4 left-32 w-[500px] h-[500px] bg-[#0066B3]/60 rounded-full blur-[120px] mix-blend-screen pointer-events-none z-10"
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 0.3, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 2, delay: 0.3, ease: "easeOut" }}
                        className="absolute bottom-1/4 right-32 w-[300px] h-[300px] bg-[#F7941D]/40 rounded-full blur-[100px] mix-blend-screen pointer-events-none z-10"
                    />

                    {/* Texts & Main Elements Workspace */}
                    <div className="absolute inset-0 flex items-center z-20 pb-20">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-8 md:mt-0">
                            <motion.div
                                variants={contentVariants}
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                                className="max-w-4xl space-y-6"
                            >
                                {/* Accent Tag */}
                                <div className="overflow-hidden pb-2">
                                    <motion.div variants={textRevealVariants} className="flex items-center space-x-4">
                                        <div className="h-[2px] w-14 bg-[#F7941D]" />
                                        <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.3em] text-[#F7941D] glow-text">
                                            Avec nous, vos projets prennent vie
                                        </span>
                                    </motion.div>
                                </div>

                                {/* Main Titles - Splitting by lines for staggered reveal */}
                                <div className="space-y-1">
                                    {slides[current].title.split('\n').map((line, i) => (
                                        <div key={i} className="overflow-hidden pb-3">
                                            <motion.h1
                                                variants={textRevealVariants}
                                                className="text-5xl sm:text-6xl md:text-7xl lg:text-[5rem] font-extrabold text-white tracking-tight leading-[1.05] font-sans drop-shadow-2xl"
                                            >
                                                {line}
                                            </motion.h1>
                                        </div>
                                    ))}
                                </div>

                                {/* Subtitle */}
                                <div className="overflow-hidden pb-4 pt-2">
                                    <motion.p
                                        variants={textRevealVariants}
                                        className="text-lg sm:text-xl md:text-2xl text-gray-300 font-light max-w-2xl leading-relaxed"
                                    >
                                        {slides[current].subtitle}
                                    </motion.p>
                                </div>

                                {/* Animated Button */}
                                <div className="overflow-hidden pt-4">
                                    <motion.div variants={textRevealVariants}>
                                        <Link
                                            to={slides[current].link}
                                            className="group relative inline-flex items-center space-x-4 overflow-hidden rounded-full bg-[#0066B3] px-10 py-5 text-sm font-bold shadow-[0_0_40px_-5px_#0066b3] transition-all duration-300 hover:scale-105 hover:bg-[#005599] hover:shadow-[0_0_60px_-5px_#0066b3]"
                                        >
                                            <span className="relative z-10 uppercase tracking-widest text-white">
                                                {slides[current].cta}
                                            </span>
                                            <ArrowRight className="relative z-10 h-5 w-5 text-[#F7941D] transition-transform duration-300 group-hover:translate-x-1.5 group-hover:scale-110" />
                                            {/* Swipe light effect */}
                                            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-in-out group-hover:translate-x-full" />
                                        </Link>
                                    </motion.div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* Chic Premium Search Bar - Overlapping the bottom of the slider */}
            <motion.div
                initial={{ y: 80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.2, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="absolute bottom-6 md:bottom-12 left-1/2 -translate-x-1/2 w-[95%] max-w-5xl z-40"
            >
                <div className="bg-white/10 backdrop-blur-2xl border border-white/20 p-3 sm:p-4 rounded-3xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)]">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">

                        {/* Location */}
                        <div className="md:col-span-4 bg-white/5 rounded-2xl px-5 py-3.5 border border-white/10 flex items-center space-x-3 transition-colors hover:bg-white/10">
                            <MapPin className="text-[#F7941D] h-5 w-5 shrink-0" />
                            <div className="flex-1">
                                <p className="text-[10px] uppercase font-bold tracking-widest text-gray-400">Emplacement</p>
                                <input
                                    type="text"
                                    placeholder="Abidjan, Cocody..."
                                    className="w-full bg-transparent text-white text-sm font-semibold placeholder:text-gray-300 focus:outline-none"
                                />
                            </div>
                        </div>

                        {/* Property Type */}
                        <div className="md:col-span-3 bg-white/5 rounded-2xl px-5 py-3.5 border border-white/10 flex items-center space-x-3 transition-colors hover:bg-white/10">
                            <Building className="text-[#F7941D] h-5 w-5 shrink-0" />
                            <div className="flex-1">
                                <p className="text-[10px] uppercase font-bold tracking-widest text-gray-400">Action</p>
                                <select className="w-full bg-transparent text-white text-sm font-semibold focus:outline-none appearance-none cursor-pointer">
                                    <option value="buy" className="text-black">À Acheter</option>
                                    <option value="rent" className="text-black">À Louer</option>
                                    <option value="invest" className="text-black">Investissement</option>
                                </select>
                            </div>
                        </div>

                        {/* Keyword */}
                        <div className="md:col-span-3 bg-white/5 rounded-2xl px-5 py-3.5 border border-white/10 flex items-center space-x-3 transition-colors hover:bg-white/10">
                            <Key className="text-[#F7941D] h-5 w-5 shrink-0" />
                            <div className="flex-1">
                                <p className="text-[10px] uppercase font-bold tracking-widest text-gray-400">Type de Bien</p>
                                <select className="w-full bg-transparent text-white text-sm font-semibold focus:outline-none appearance-none cursor-pointer">
                                    <option value="villa" className="text-black">Villa de Prestige</option>
                                    <option value="apartment" className="text-black">Appartement Haut de Gamme</option>
                                    <option value="commercial" className="text-black">Espaces Commerciaux</option>
                                </select>
                            </div>
                        </div>

                        {/* Search Button */}
                        <div className="md:col-span-2 h-full flex">
                            <button
                                onClick={() => navigate('/properties')}
                                className="w-full h-full bg-[#F7941D] hover:bg-[#e68412] text-white rounded-2xl flex items-center justify-center space-x-2 shadow-lg transition-transform hover:scale-[1.03] active:scale-95 py-4"
                            >
                                <Search className="h-5 w-5" />
                                <span className="font-bold text-sm tracking-wider uppercase">Trouver</span>
                            </button>
                        </div>

                    </div>
                </div>
            </motion.div>

            {/* Navigation Controls Center Right */}
            <div className="absolute right-6 sm:right-10 top-1/2 -translate-y-1/2 flex flex-col space-y-4 z-30 hidden md:flex">
                <button
                    onClick={prevSlide}
                    className="group flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-black/20 backdrop-blur-xl transition-all hover:border-[#F7941D] hover:bg-[#F7941D] text-white hover:text-white hover:scale-110 shadow-2xl"
                >
                    <ChevronLeft className="h-6 w-6 transition-transform group-hover:-translate-x-1" />
                </button>
                <button
                    onClick={nextSlide}
                    className="group flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-black/20 backdrop-blur-xl transition-all hover:border-[#F7941D] hover:bg-[#F7941D] text-white hover:text-white hover:scale-110 shadow-2xl"
                >
                    <ChevronRight className="h-6 w-6 transition-transform group-hover:translate-x-1" />
                </button>
            </div>

            {/* Small Pagination Indicators for mobile/below */}
            <div className="absolute top-1/2 right-4 md:hidden -translate-y-1/2 flex flex-col space-y-3 z-30">
                {slides.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => setCurrent(idx)}
                        className="group relative w-3 h-3 flex items-center justify-center"
                        aria-label={`Aller au slide ${idx + 1}`}
                    >
                        <div
                            className={`rounded-full transition-all duration-500 ease-out ${current === idx
                                ? 'h-8 w-2 bg-[#F7941D]'
                                : 'h-2 w-2 bg-white/40 group-hover:bg-white/80'
                                }`}
                        />
                    </button>
                ))}
            </div>
        </div>
    );
}
