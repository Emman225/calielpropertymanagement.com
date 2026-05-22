import React from 'react';
import { motion } from 'motion/react';
import { Lock, Eye, Database, UserCheck } from 'lucide-react';

export default function PrivacyPolicy() {
    return (
        <div className="pb-20 space-y-12">
            {/* Header */}
            <section className="relative py-24 px-4 overflow-hidden text-center">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=80"
                        alt="Confidentialité Caliel"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-primary/85 backdrop-blur-[2px]" />
                </div>

                <div className="max-w-4xl mx-auto space-y-3 relative z-10">
                    <Lock className="h-12 w-12 text-accent mx-auto mb-4" />
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-sans">
                        Politique de Confidentialité
                    </h1>
                    <p className="text-gray-200 text-sm opacity-80 uppercase tracking-widest font-bold">
                        Protection de Vos Données Personnelles
                    </p>
                </div>
            </section>

            {/* Content */}
            <section className="max-w-4xl mx-auto px-6 py-10">
                <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-gray-100 space-y-10 text-gray-700 leading-relaxed font-sans text-sm">

                    <div className="space-y-4">
                        <h2 className="text-xl font-bold text-primary flex items-center gap-3">
                            <Eye className="h-6 w-6 text-accent" />
                            1. Collecte de données
                        </h2>
                        <p>
                            Dans le cadre de son activité de gestion immobilière, <strong>Caliel Property Management</strong> peut être amenée à collecter des données personnelles via ses formulaires de contact, de prise de rendez-vous et d'inscription à la newsletter. Les données collectées comprennent notamment votre nom, adresse e-mail, numéro de téléphone et l'objet de votre projet immobilier.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-xl font-bold text-primary flex items-center gap-3">
                            <Database className="h-6 w-6 text-accent" />
                            2. Utilisation & Finalité
                        </h2>
                        <p>Vos données sont exclusivement utilisées pour :</p>
                        <ul className="list-disc pl-9 space-y-1">
                            <li>Le traitement de vos demandes de renseignements.</li>
                            <li>L'organisation de vos rendez-vous de conseil immobilier.</li>
                            <li>L'envoi d'actualités et d'analyses du marché (si vous êtes abonné à la newsletter).</li>
                            <li>L'amélioration de la qualité de nos services et de l'expérience utilisateur sur le site.</li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-xl font-bold text-primary flex items-center gap-3">
                            <Lock className="h-6 w-6 text-accent" />
                            3. Conservation & Sécurité
                        </h2>
                        <p>
                            Caliel Property Management s'engage à assurer la sécurité de vos données. Vos informations personnelles sont conservées pendant la durée strictement nécessaire au traitement de vos demandes et conformément aux obligations légales de conservation des documents administratifs et commerciaux.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-xl font-bold text-primary flex items-center gap-3">
                            <UserCheck className="h-6 w-6 text-accent" />
                            4. Vos Droits
                        </h2>
                        <p>
                            Conformément aux réglementations en vigueur, vous disposez d'un droit d'accès, de rectification, de suppression et d'opposition au traitement de vos données personnelles. Pour exercer ces droits, vous pouvez nous contacter à tout moment à l'adresse : <strong className="text-accent">info@calielpropertymanagement.com</strong>.
                        </p>
                    </div>

                    <div className="pt-10 border-t border-gray-100 flex justify-between items-center text-[10px] uppercase font-bold text-gray-400 tracking-tighter">
                        <span>Protection des Données - Caliel</span>
                        <span>Dernière mise à jour : Mai 2026</span>
                    </div>
                </div>
            </section>
        </div>
    );
}
