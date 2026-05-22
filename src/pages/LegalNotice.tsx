import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Scale, FileText } from 'lucide-react';

export default function LegalNotice() {
    return (
        <div className="pb-20 space-y-12">
            {/* Header */}
            <section className="relative py-24 px-4 overflow-hidden text-center">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1600&q=80"
                        alt="Mentions Légales Caliel"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-primary/85 backdrop-blur-[2px]" />
                </div>

                <div className="max-w-4xl mx-auto space-y-3 relative z-10">
                    <Scale className="h-12 w-12 text-accent mx-auto mb-4" />
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-sans">
                        Mentions Légales
                    </h1>
                    <p className="text-gray-200 text-sm opacity-80 uppercase tracking-widest font-bold">
                        Informations Éditoriales & Juridiques
                    </p>
                </div>
            </section>

            {/* Content */}
            <section className="max-w-4xl mx-auto px-6 py-10">
                <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-gray-100 space-y-10 text-gray-700 leading-relaxed font-sans">

                    <div className="space-y-4">
                        <h2 className="text-xl font-bold text-primary flex items-center gap-3">
                            <ShieldCheck className="h-6 w-6 text-accent" />
                            1. Éditeur du Site
                        </h2>
                        <div className="pl-9 space-y-2 text-sm italic">
                            <p><strong>Dénomination sociale :</strong> CALIEL PROPERTY MANAGEMENT</p>
                            <p><strong>Forme Juridique :</strong> [SARL/SA - À compléter par le client]</p>
                            <p><strong>Siège social :</strong> Yopougon, Abidjan, Côte d'Ivoire</p>
                            <p><strong>Téléphone :</strong> +225 07 08 72 72 11 / 01 02 02 12 33</p>
                            <p><strong>E-mail :</strong> info@calielpropertymanagement.com</p>
                            <p><strong>Directeur de la publication :</strong> M. Fulgence [Nom de famille à compléter]</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-xl font-bold text-primary flex items-center gap-3">
                            <FileText className="h-6 w-6 text-accent" />
                            2. Hébergement
                        </h2>
                        <div className="pl-9 text-sm">
                            <p>Ce site est hébergé sur des infrastructures de serveurs sécurisés garantissant une haute disponibilité pour nos services immobiliers premium.</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-xl font-bold text-primary flex items-center gap-3">
                            <Scale className="h-6 w-6 text-accent" />
                            3. Propriété Intellectuelle
                        </h2>
                        <div className="pl-9 text-sm space-y-3">
                            <p>L'ensemble du contenu de ce site (logo, textes, visuels, photographies de propriétés) est la propriété exclusive de <strong>CALIEL PROPERTY MANAGEMENT</strong>.</p>
                            <p>Toute reproduction, représentation, modification, publication, adaptation de tout ou partie des éléments du site, quel que soit le moyen ou le procédé utilisé, est interdite, sauf autorisation écrite préalable.</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-xl font-bold text-primary flex items-center gap-3">
                            <ShieldCheck className="h-6 w-6 text-accent" />
                            4. Responsabilité
                        </h2>
                        <div className="pl-9 text-sm">
                            <p>Les informations relatives aux biens immobiliers (prix, surfaces, disponibilités) sont fournies à titre indicatif et ne sauraient constituer un engagement contractuel automatique. Caliel Property Management s'efforce de maintenir ces informations à jour, mais ne saurait être tenue responsable des éventuelles omissions ou erreurs.</p>
                        </div>
                    </div>

                    <div className="pt-10 border-t border-gray-100 flex justify-between items-center text-[10px] uppercase font-bold text-gray-400 tracking-tighter">
                        <span>Caliel Property Management</span>
                        <span>Dernière mise à jour : Mai 2026</span>
                    </div>
                </div>
            </section>
        </div>
    );
}
