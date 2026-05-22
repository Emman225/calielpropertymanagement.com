import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import logo from '../assets/logo.png';

export default function PremiumLoader() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Temps de chargement défini pour l'effet d'entrée luxueux
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 2000); // 2 secondes
        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    key="premium-loader"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
                    className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0F1D2C] overflow-hidden"
                >
                    {/* Cercles de lumière d'ambiance luxueuse (Glow) */}
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1.5, opacity: 0.4 }}
                        exit={{ scale: 2, opacity: 0 }}
                        transition={{ duration: 2, ease: "easeOut" }}
                        className="absolute rounded-full w-[40vw] h-[40vw] max-w-[600px] max-h-[600px] bg-[#0066B3]/30 blur-[100px] pointer-events-none"
                    />
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1.2, opacity: 0.2 }}
                        exit={{ scale: 2, opacity: 0 }}
                        transition={{ duration: 2, ease: "easeOut", delay: 0.2 }}
                        className="absolute rounded-full w-[30vw] h-[30vw] max-w-[400px] max-h-[400px] bg-[#F7941D]/20 blur-[80px] pointer-events-none"
                    />

                    <motion.div
                        initial={{ scale: 0.9, opacity: 0, y: 15 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 1.05, opacity: 0, y: -10 }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                        className="relative z-10 flex flex-col items-center space-y-10"
                    >
                        {/* Panneau Glassmorphism du Logo */}
                        <div className="bg-white/10 p-6 sm:p-8 rounded-[2rem] border border-white/10 backdrop-blur-2xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)]">
                            <img
                                src={logo}
                                alt="Caliel Logo"
                                className="h-20 sm:h-28 w-auto object-contain"
                            />
                        </div>

                        {/* Ligne de chargement animée très fine */}
                        <div className="w-56 h-[2px] bg-white/10 rounded-full overflow-hidden shadow-inner">
                            <motion.div
                                initial={{ x: "-100%" }}
                                animate={{ x: "0%" }}
                                transition={{ duration: 1.8, ease: "easeInOut" }}
                                className="w-full h-full bg-gradient-to-r from-[#0066B3] via-[#F7941D] to-[#F7941D] rounded-full shadow-[0_0_10px_#F7941D]"
                            />
                        </div>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.8, duration: 0.8 }}
                            className="text-[10px] text-gray-400 uppercase tracking-[0.3em] font-bold"
                        >
                            Élévation de l'expérience...
                        </motion.p>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
