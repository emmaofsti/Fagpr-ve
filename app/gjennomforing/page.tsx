"use client";

import React from "react";
import AnimatedSection from "../components/AnimatedSection";
import EditableText from "../components/EditableText";
import { IconTarget, IconUsers, IconBook, IconChart, IconNotes } from "../components/Icons";

const sections = [
    {
        title: "Salgssamtale",
        icon: <IconTarget size={24} color="var(--color-accent)" />,
        description: "Dokumenter gjennomføringen av salgssamtalen. Beskriv tilnærming, argumentasjon og resultat.",
    },
    {
        title: "Kundebehandling",
        icon: <IconUsers size={24} color="var(--color-accent)" />,
        description: "Beskriv hvordan du håndterte kunden, identifiserte behov, og tilpasset din kommunikasjon.",
    },
    {
        title: "Produktkunnskap",
        icon: <IconBook size={24} color="var(--color-accent)" />,
        description: "Vis din kunnskap om produktene/tjenestene du har solgt, og hvordan du presenterte dem.",
    },
    {
        title: "Tilleggsalg",
        icon: <IconChart size={24} color="var(--color-accent)" />,
        description: "Dokumenter eventuelle tilleggsalg og merverdi du skapte for kunden.",
    },
];

export default function Gjennomforing() {
    return (
        <div className="min-h-screen bg-gray-50/50">
            {/* Header */}
            <section className="bg-white border-b border-[var(--color-border)]">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <AnimatedSection animation="fade-in">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-2 h-8 bg-[var(--color-teal)] rounded-full" />
                            <span className="text-sm text-[var(--color-grey)] uppercase tracking-wider font-medium">Fase 2</span>
                        </div>
                        <EditableText
                            as="h1"
                            defaultText="Gjennomføring"
                            className="text-4xl md:text-5xl font-bold text-[var(--color-primary)] mb-3"
                        />
                        <EditableText
                            as="p"
                            defaultText="Dokumenter gjennomføringen av fagprøven. Beskriv salgsprosessen, kundemøter og resultater."
                            className="text-lg text-[var(--color-grey)] max-w-2xl"
                        />
                    </AnimatedSection>
                </div>
            </section>

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 stagger-children">
                    {sections.map((section, idx) => (
                        <AnimatedSection key={idx} animation="slide-up" delay={idx * 100}>
                            <div className="bg-white rounded-2xl p-6 shadow-sm border border-[var(--color-border)] hover:shadow-md hover:-translate-y-1 transition-all duration-300 h-full">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center">
                                        {section.icon}
                                    </div>
                                    <h3 className="text-lg font-semibold text-[var(--color-primary)]" style={{ fontFamily: "var(--font-urbanist)" }}>
                                        {section.title}
                                    </h3>
                                </div>
                                <p className="text-sm text-[var(--color-grey)] mb-4">{section.description}</p>
                                <div
                                    contentEditable
                                    suppressContentEditableWarning
                                    className="min-h-[120px] p-4 bg-gray-50 rounded-xl border border-dashed border-[var(--color-border)] text-[var(--color-foreground)] text-sm leading-relaxed focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)]/20 transition-all"
                                >
                                    Klikk her for å skrive...
                                </div>
                            </div>
                        </AnimatedSection>
                    ))}
                </div>

                {/* General notes section */}
                <AnimatedSection animation="slide-up" delay={500}>
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-[var(--color-border)]">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center">
                                <IconNotes size={22} color="var(--color-accent)" />
                            </div>
                            <h3 className="text-lg font-semibold text-[var(--color-primary)]" style={{ fontFamily: "var(--font-urbanist)" }}>
                                Generelle notater
                            </h3>
                        </div>
                        <div
                            contentEditable
                            suppressContentEditableWarning
                            className="min-h-[200px] p-4 bg-gray-50 rounded-xl border border-dashed border-[var(--color-border)] text-[var(--color-foreground)] text-sm leading-relaxed focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)]/20 transition-all"
                        >
                            Klikk her for å skrive generelle notater fra gjennomføringen...
                        </div>
                    </div>
                </AnimatedSection>
            </div>
        </div>
    );
}
