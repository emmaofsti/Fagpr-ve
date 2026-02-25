"use client";

import React from "react";
import AnimatedSection from "../components/AnimatedSection";
import EditableText from "../components/EditableText";
import { IconCalendar, IconChecklist, IconChat, IconBook, IconDocument, IconLightbulb } from "../components/Icons";

const criteria = [
    {
        label: "Planlegging",
        description: "Evne til å planlegge og forberede salgsarbeidet",
        icon: <IconCalendar size={20} color="var(--color-accent)" />,
    },
    {
        label: "Gjennomføring",
        description: "Kvalitet på salgssamtale, kundebehandling og produktpresentasjon",
        icon: <IconChecklist size={20} color="var(--color-accent)" />,
    },
    {
        label: "Kommunikasjon",
        description: "Evne til å kommunisere tydelig og tilpasse seg kundens behov",
        icon: <IconChat size={20} color="var(--color-accent)" />,
    },
    {
        label: "Fagkunnskap",
        description: "Kunnskap om produkter, tjenester, lover og regler",
        icon: <IconBook size={20} color="var(--color-accent)" />,
    },
    {
        label: "Dokumentasjon",
        description: "Evne til å dokumentere og rapportere arbeidet",
        icon: <IconDocument size={20} color="var(--color-accent)" />,
    },
];

export default function Egenvurdering() {
    return (
        <div className="min-h-screen bg-gray-50/50">
            {/* Header */}
            <section className="bg-white border-b border-[var(--color-border)]">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <AnimatedSection animation="fade-in">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-2 h-8 bg-[var(--color-accent)] rounded-full" />
                            <span className="text-sm text-[var(--color-grey)] uppercase tracking-wider font-medium">Fase 3</span>
                        </div>
                        <EditableText
                            as="h1"
                            defaultText="Egenvurdering"
                            className="text-4xl md:text-5xl font-bold text-[var(--color-primary)] mb-3"
                        />
                        <EditableText
                            as="p"
                            defaultText="Vurder din egen innsats under fagprøven. Reflekter over styrker, forbedringspunkter og læringsutbytte."
                            className="text-lg text-[var(--color-grey)] max-w-2xl"
                        />
                    </AnimatedSection>
                </div>
            </section>

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
                {/* Criteria Cards */}
                <AnimatedSection animation="slide-up">
                    <h2 className="text-2xl font-bold text-[var(--color-primary)] mb-6" style={{ fontFamily: "var(--font-urbanist)" }}>
                        Vurderingskriterier
                    </h2>
                    <div className="space-y-4 stagger-children">
                        {criteria.map((item, idx) => (
                            <div key={idx} className="bg-white rounded-2xl p-6 shadow-sm border border-[var(--color-border)] hover:shadow-md transition-all duration-300">
                                <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                                    <div className="shrink-0">
                                        <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center">
                                            {item.icon}
                                        </div>
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-base font-semibold text-[var(--color-primary)] mb-1" style={{ fontFamily: "var(--font-urbanist)" }}>
                                            {item.label}
                                        </h3>
                                        <p className="text-sm text-[var(--color-grey)] mb-3">{item.description}</p>
                                        <div
                                            contentEditable
                                            suppressContentEditableWarning
                                            className="min-h-[80px] p-3 bg-gray-50 rounded-xl border border-dashed border-[var(--color-border)] text-[var(--color-foreground)] text-sm leading-relaxed focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)]/20 transition-all"
                                        >
                                            Skriv din egenvurdering her...
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </AnimatedSection>

                {/* Overall reflection */}
                <AnimatedSection animation="slide-up" delay={300}>
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-[var(--color-border)]">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center">
                                <IconLightbulb size={22} color="var(--color-accent)" />
                            </div>
                            <h3 className="text-lg font-semibold text-[var(--color-primary)]" style={{ fontFamily: "var(--font-urbanist)" }}>
                                Samlet refleksjon
                            </h3>
                        </div>
                        <p className="text-sm text-[var(--color-grey)] mb-4 ml-[52px]">Oppsummer dine viktigste læringspunkter og hva du ville gjort annerledes.</p>
                        <div
                            contentEditable
                            suppressContentEditableWarning
                            className="min-h-[160px] p-4 bg-gray-50 rounded-xl border border-dashed border-[var(--color-border)] text-[var(--color-foreground)] text-sm leading-relaxed focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)]/20 transition-all"
                        >
                            Klikk her for å skrive din samlede refleksjon...
                        </div>
                    </div>
                </AnimatedSection>
            </div>
        </div>
    );
}
