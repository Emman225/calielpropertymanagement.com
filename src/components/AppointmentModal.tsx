import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, User, Mail, Phone, MessageSquare } from 'lucide-react';

interface AppointmentModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function AppointmentModal({ isOpen, onClose }: AppointmentModalProps) {
    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
                {/* Blurred backdrop */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-brand-dark/60 backdrop-blur-sm"
                />

                {/* Modal Content */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    transition={{ type: "spring", duration: 0.5 }}
                    className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row z-10"
                >
                    {/* Left Side: Brand presentation */}
                    <div className="hidden md:flex md:w-2/5 bg-primary p-8 flex-col justify-between relative overflow-hidden">
                        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 rounded-full bg-accent/20 blur-2xl" />
                        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-48 h-48 rounded-full bg-accent/20 blur-2xl" />

                        <div className="relative z-10">
                            <span className="text-accent text-xs font-bold uppercase tracking-widest block mb-2">Avec nous, vos projets prennent vie</span>
                            <h2 className="text-white text-2xl font-extrabold font-sans leading-tight">
                                Planifions votre succès immobilier.
                            </h2>
                        </div>

                        <div className="relative z-10 space-y-4">
                            <p className="text-gray-300 text-sm font-light leading-relaxed">
                                Nos experts sont à votre disposition pour vous accompagner dans tous vos projets patrimoniaux de prestige.
                            </p>
                            <div className="flex items-center space-x-3 text-white text-sm font-medium pt-4">
                                <Calendar className="h-5 w-5 text-accent" />
                                <span>Réponse sous 24h</span>
                            </div>
                            <div className="text-gray-400 text-xs space-y-1 pt-2">
                                <p>📞 +225 07 08 72 72 11</p>
                                <p>📞 +225 01 02 02 12 33</p>
                                <p>✉ info@calielpropertymanagement.com</p>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Form */}
                    <div className="w-full md:w-3/5 p-8 sm:p-10 bg-[#f8f9fa] relative">
                        <button
                            onClick={onClose}
                            className="absolute top-6 right-6 text-gray-400 hover:text-gray-700 hover:bg-gray-200 p-2 rounded-full transition-colors"
                        >
                            <X className="h-5 w-5" />
                        </button>

                        <h3 className="text-2xl font-extrabold text-primary font-sans mb-6">
                            Prendre Rendez-vous
                        </h3>

                        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onClose(); alert('Votre demande a bien été envoyée !'); }}>
                            <div className="space-y-4">
                                <div className="relative">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                                    <input
                                        type="text"
                                        required
                                        placeholder="Nom complet *"
                                        className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                                    />
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="relative">
                                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                                        <input
                                            type="email"
                                            required
                                            placeholder="Email *"
                                            className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                                        />
                                    </div>
                                    <div className="relative">
                                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                                        <input
                                            type="tel"
                                            required
                                            placeholder="Téléphone *"
                                            className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                                        />
                                    </div>
                                </div>

                                <div className="relative">
                                    <MessageSquare className="absolute left-4 top-4 h-5 w-5 text-gray-400" />
                                    <textarea
                                        placeholder="Sujet de votre rendez-vous..."
                                        rows={4}
                                        className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors resize-none"
                                    ></textarea>
                                </div>
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                type="submit"
                                className="w-full bg-accent hover:bg-accent-dark text-white font-bold text-sm uppercase tracking-widest py-4 rounded-xl shadow-[0_10px_20px_-10px_rgba(247,148,29,0.5)] transition-colors mt-4"
                            >
                                Confirmer la demande
                            </motion.button>
                        </form>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
