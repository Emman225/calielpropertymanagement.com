import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, AlertCircle, CheckSquare, Clock } from 'lucide-react';

export default function TermsOfService() {
    return (
        <div className="pb-20 space-y-12">
            {/* Header */}
            <section className="relative py-24 px-4 overflow-hidden text-center">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=1600&q=80"
                        alt="Conditions Générales Caliel"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-primary/85 backdrop-blur-[2px]" />
                </div>

                <div className="max-w-4xl mx-auto space-y-3 relative z-10">
                    <BookOpen className="h-12 w-12 text-accent mx-auto mb-4" />
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-sans">
                        Conditions Générales
                    </h1>
                    <p className="text-gray-200 text-sm opacity-80 uppercase tracking-widest font-bold">
                        Conditions d'Utilisation des Services Digitaux
                    </p>
                </div>
            </section>

            {/* Content */}
            <section className="max-w-4xl mx-auto px-6 py-10">
                <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-gray-100 space-y-10 text-gray-700 leading-relaxed font-sans text-sm">

                    <div className="space-y-4">
                        <h2 className="text-xl font-bold text-primary flex items-center gap-3">
                            <CheckSquare className="h-6 w-6 text-accent" />
                            1. Objet
                        </h2>
                        <p>
                            Les présentes Conditions Générales d'Utilisation ont pour objet de définir les modalités de mise à disposition des services du site de <strong>Caliel Property Management</strong> et les conditions d'utilisation du site par l'utilisateur. Toute consultation du site implique l'acceptation sans réserve des présentes CGU.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-xl font-bold text-primary flex items-center gap-3">
                            <AlertCircle className="h-6 w-6 text-accent" />
                            2. Nature des Informations
                        </h2>
                        <p>
                            Caliel Property Management s'efforce d'assurer au mieux de ses possibilités, l'exactitude et la mise à jour des informations diffusées sur ce site. Toutefois, nous attirons l'attention de l'utilisateur sur le fait que les descriptions de propriétés, les prix indiqués et les statistiques du marché sont donnés à titre indicatif et peuvent faire l'objet de modifications. Seuls les documents signés officiellement en bureau font foi d'engagement contractuel.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-xl font-bold text-primary flex items-center gap-3">
                            <Clock className="h-6 w-6 text-accent" />
                            3. Services & Mandats
                        </h2>
                        <p>
                            L'utilisation du site permet la prise de contact pour des services de gestion locative, de promotion immobilière et d'intermédiation. L'activation réelle d'un service ne devient effective qu'après signature d'un mandat de gestion ou d'un contrat de service écrit en bonne et due forme entre Caliel Property Management et le client.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-xl font-bold text-primary flex items-center gap-3">
                            <BookOpen className="h-6 w-6 text-accent" />
                            4. Droit Applicable
                        </h2>
                        <p>
                            Les présentes Conditions Générales sont régies par le droit en vigueur en Côte d'Ivoire. En cas de litige relatif à l'interprétation ou à l'exécution de ces conditions, et à défaut de résolution amiable, les tribunaux d'Abidjan seront seuls compétents.
                        </p>
                    </div>

                    <div className="pt-10 border-t border-gray-100 flex justify-between items-center text-[10px] uppercase font-bold text-gray-400 tracking-tighter">
                        <span>CGU - Caliel Property Management</span>
                        <span>Dernière mise à jour : Mai 2026</span>
                    </div>
                </div>
            </section>
        </div>
    );
}
