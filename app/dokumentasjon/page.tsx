"use client";

import React from "react";
import AnimatedSection from "../components/AnimatedSection";
import EditableText from "../components/EditableText";
import { IconClipboard, IconImage, IconLink, IconDocument } from "../components/Icons";

const docSections = [
    {
        title: "Vedlegg",
        icon: <IconClipboard size={24} color="var(--color-teal)" />,
        description: "Last opp eller beskriv vedlegg knyttet til fagprøven.",
    },
    {
        title: "Bilder og skjermbilder",
        icon: <IconImage size={24} color="var(--color-teal)" />,
        description: "Dokumenter prosessen med bilder og skjermbilder.",
    },
    {
        title: "Referanser",
        icon: <IconLink size={24} color="var(--color-teal)" />,
        description: "Kilder, referanser og lenker brukt under fagprøven.",
    },
    {
        title: "Oppsummering",
        icon: <IconDocument size={24} color="var(--color-teal)" />,
        description: "En samlet oppsummering av fagprøven.",
    },
];

export default function Dokumentasjon() {
    return (
        <div className="min-h-screen bg-gray-50/50">
            {/* Header */}
            <section className="bg-white border-b border-[var(--color-border)]">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <AnimatedSection animation="fade-in">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-2 h-8 bg-[var(--color-teal)] rounded-full" />
                            <span className="text-sm text-[var(--color-grey)] uppercase tracking-wider font-medium">Dokumentasjon</span>
                        </div>
                        <EditableText
                            as="h1"
                            defaultText="Dokumentasjon"
                            className="text-4xl md:text-5xl font-bold text-[var(--color-primary)] mb-3"
                        />
                        <EditableText
                            as="p"
                            defaultText="Samle all dokumentasjon, vedlegg, bilder og referanser knyttet til fagprøven."
                            className="text-lg text-[var(--color-grey)] max-w-2xl"
                        />
                    </AnimatedSection>
                </div>
            </section>

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 stagger-children">
                    {docSections.map((section, idx) => (
                        <AnimatedSection key={idx} animation="slide-up" delay={idx * 100}>
                            <div className="bg-white rounded-2xl p-6 shadow-sm border border-[var(--color-border)] hover:shadow-md hover:-translate-y-1 transition-all duration-300 h-full">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center">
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

                {/* Quick Links */}
                <AnimatedSection animation="slide-up" delay={500}>
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-[var(--color-border)]">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center">
                                <IconLink size={22} color="var(--color-teal)" />
                            </div>
                            <h3 className="text-lg font-semibold text-[var(--color-primary)]" style={{ fontFamily: "var(--font-urbanist)" }}>
                                Nyttige lenker
                            </h3>
                        </div>
                        <div
                            contentEditable
                            suppressContentEditableWarning
                            className="min-h-[100px] p-4 bg-gray-50 rounded-xl border border-dashed border-[var(--color-border)] text-[var(--color-foreground)] text-sm leading-relaxed focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)]/20 transition-all"
                        >
                            Legg til lenker og referanser her...
                        </div>
                    </div>
                </AnimatedSection>
            </div>
        </div>
    );
}
