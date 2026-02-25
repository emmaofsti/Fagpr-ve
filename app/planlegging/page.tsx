"use client";

import { useState, ReactNode } from "react";
import AnimatedSection from "../components/AnimatedSection";
import ExpandableCard from "../components/ExpandableCard";
import EditableText from "../components/EditableText";
import {
    IconScale,
    IconSearch,
    IconHandshake,
    IconChart,
    IconTarget,
    IconCheckCircle,
    IconLightbulb,
    IconWrench,
    IconGlobe,
    IconBook,
    IconNotes,
    IconBuilding,
    IconUsers,
} from "../components/Icons";

/* ── Expandable Schedule Row ────────────────────────────────────── */

function ScheduleRow({
    idx,
    label,
    task,
    hours,
    subtasks,
    detail,
}: {
    idx: number;
    label: string;
    task: string;
    hours: string;
    subtasks: string[];
    detail?: ReactNode;
}) {
    const [open, setOpen] = useState(false);
    const hasDetail = !!detail;

    return (
        <div className="border-b border-[var(--color-border)] last:border-b-0">
            <button
                onClick={() => hasDetail && setOpen(!open)}
                className={`w-full text-left px-6 md:px-8 py-5 transition-colors ${hasDetail ? "cursor-pointer hover:bg-gray-50/80" : "cursor-default"
                    } ${open ? "bg-gray-50/50" : ""}`}
            >
                <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4">
                    <div className="flex items-center gap-3 shrink-0">
                        <span className="w-8 h-8 rounded-lg bg-[var(--color-accent)] text-white text-sm font-bold flex items-center justify-center shrink-0">
                            {label}
                        </span>
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-teal-50 text-[var(--color-teal)] text-xs font-semibold shrink-0">
                            {hours}
                        </span>
                    </div>
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                            <h3
                                className="font-semibold text-[var(--color-primary)] text-sm"
                                style={{ fontFamily: "var(--font-urbanist)" }}
                            >
                                {task}
                            </h3>
                            {hasDetail && (
                                <div
                                    className={`w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center transition-transform duration-300 shrink-0 ${open ? "rotate-180 bg-red-50" : ""
                                        }`}
                                >
                                    <svg
                                        width="10"
                                        height="10"
                                        viewBox="0 0 12 12"
                                        fill="none"
                                        className="text-[var(--color-grey)]"
                                    >
                                        <path
                                            d="M2 4L6 8L10 4"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </div>
                            )}
                        </div>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mt-2">
                            {subtasks.map((sub, subIdx) => (
                                <li
                                    key={subIdx}
                                    className="flex items-start gap-2 text-sm text-[var(--color-grey)]"
                                >
                                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]/40 mt-1.5 shrink-0" />
                                    {sub}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </button>

            {/* Expandable detail panel */}
            <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${open ? "max-h-[5000px] opacity-100" : "max-h-0 opacity-0"
                    }`}
            >
                <div className="px-6 md:px-8 pb-6 pt-2">
                    <div className="bg-white rounded-2xl border border-[var(--color-border)] p-6 md:p-8 shadow-sm">
                        {detail}
                    </div>
                </div>
            </div>
        </div>
    );
}

/* ── Detail section helper ──────────────────────────────────────── */

function DetailSection({
    number,
    title,
    timeEstimate,
    children,
}: {
    number: number;
    title: string;
    timeEstimate?: string;
    children: ReactNode;
}) {
    return (
        <div className="mb-6 last:mb-0">
            <div className="flex items-start gap-3 mb-3">
                <span className="w-7 h-7 rounded-lg bg-[var(--color-accent)]/10 text-[var(--color-accent)] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {number}
                </span>
                <div>
                    <h4
                        className="font-semibold text-[var(--color-primary)] text-base"
                        style={{ fontFamily: "var(--font-urbanist)" }}
                    >
                        {title}
                    </h4>
                    {timeEstimate && (
                        <span className="text-xs text-[var(--color-teal)] font-medium">
                            {timeEstimate}
                        </span>
                    )}
                </div>
            </div>
            <div className="ml-10 text-sm text-[var(--color-foreground)] leading-relaxed space-y-3">
                {children}
            </div>
        </div>
    );
}

function BulletList({ items }: { items: string[] }) {
    return (
        <ul className="space-y-1.5">
            {items.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]/50 mt-1.5 shrink-0" />
                    <span>{item}</span>
                </li>
            ))}
        </ul>
    );
}

/* ── Data ────────────────────────────────────────────────────────── */

const hjelpemidler = [
    { name: "Internett", icon: <IconGlobe size={28} color="var(--color-primary)" /> },
    { name: "Fagbøker", icon: <IconBook size={28} color="var(--color-primary)" /> },
    { name: "Egne notater", icon: <IconNotes size={28} color="var(--color-primary)" /> },
    {
        name: "Bedriftens interne systemer",
        icon: <IconBuilding size={28} color="var(--color-primary)" />,
    },
    {
        name: "Ansatte i bedriften",
        icon: <IconUsers size={28} color="var(--color-primary)" />,
    },
    {
        name: "AI-tjenester",
        icon: <IconLightbulb size={28} color="var(--color-primary)" />,
    },
];

/* ── Detail content for Oppgave 1 ────────────────────────────────── */

const oppgave1Detail = (
    <>
        <p className="text-[var(--color-foreground)] leading-relaxed mb-5">
            Jeg setter av totalt 4 timer til Oppgave 1. Denne oppgaven handler om å
            presentere bedriftens organisering og bærekraftsarbeid på en faglig og
            strukturert måte.
        </p>

        <DetailSection number={1} title="Innhenting og kvalitetssikring av informasjon" timeEstimate="ca. 1 time">
            <p>
                Jeg vil ta utgangspunkt i en eksisterende presentasjon av bedriften, men
                gjennomgå den kritisk for å sikre at innholdet er relevant for fagprøven.
                Det innebærer å:
            </p>
            <BulletList
                items={[
                    "Fjerne informasjon som ikke er direkte relevant for oppgaven",
                    "Legge til forklaringer som viser faglig forståelse",
                    "Sikre at begreper brukes korrekt",
                ]}
            />
            <p className="mt-3">
                Jeg vil også snakke med lederen min for å få en tydeligere forståelse av:
            </p>
            <BulletList
                items={[
                    "Hvordan bedriften faktisk er organisert i praksis",
                    "Hvilke rammebetingelser virksomheten har (konkurranse, marked, økonomi, lovverk)",
                ]}
            />
            <p className="mt-3 text-[var(--color-grey)] italic text-xs">
                Dette sikrer at presentasjonen er oppdatert og realistisk.
            </p>
        </DetailSection>

        <DetailSection number={2} title="Organisering og rammebetingelser" timeEstimate="ca. 1 time">
            <p>Basert på informasjonen jeg innhenter, vil jeg:</p>
            <BulletList
                items={[
                    "Lage et tydelig organisasjonskart",
                    "Forklare ansvarsfordeling og roller",
                ]}
            />
            <p className="mt-3">
                Jeg vil også beskrive hvilke rammebetingelser som påvirker virksomheten,
                for eksempel:
            </p>
            <BulletList
                items={[
                    "Markedssituasjon",
                    "Konkurranse",
                    "Økonomiske forhold",
                    "Teknologisk utvikling",
                ]}
            />
            <p className="mt-3 text-[var(--color-grey)] italic text-xs">
                Dette viser forståelse for hvordan eksterne faktorer påvirker bedriften.
            </p>
        </DetailSection>

        <DetailSection number={3} title="Bærekraft" timeEstimate="ca. 1 time">
            <p>
                Jeg vil gjennomgå FNs bærekraftsmål og velge ut de som er relevante for
                vår virksomhet. Deretter vil jeg:
            </p>
            <BulletList
                items={[
                    "Begrunne hvorfor disse målene er relevante",
                    "Forklare hvordan bedriften jobber med bærekraft i praksis",
                    "Knytte dette til verdier og strategi",
                ]}
            />
            <p className="mt-3 text-[var(--color-grey)] italic text-xs">
                Målet er å vise refleksjon og ikke bare ramse opp mål.
            </p>
        </DetailSection>

        <DetailSection number={4} title="Struktur og visuell utforming" timeEstimate="ca. 30–60 minutter">
            <p>Til slutt vil jeg:</p>
            <BulletList
                items={[
                    "Sikre at presentasjonen har en tydelig og logisk struktur",
                    "Lage et visuelt ryddig organisasjonskart",
                    "Justere design slik at det fremstår profesjonelt og oversiktlig",
                ]}
            />
            <p className="mt-3 text-[var(--color-grey)] italic text-xs">
                God struktur og visuelt uttrykk bidrar til tydelig kommunikasjon.
            </p>
        </DetailSection>

        <DetailSection number={5} title="Pauser og effektivitet">
            <p>
                Jeg setter også av 30 minutter til spisepause og korte pauser underveis.
                Dette for å sikre konsentrasjon og kvalitet i arbeidet. Strukturert
                arbeid med planlagte pauser bidrar til bedre gjennomføring.
            </p>
        </DetailSection>
    </>
);

/* ── Detail content for Oppgave 2 ────────────────────────────────── */

const oppgave2Detail = (
    <>
        <p className="text-[var(--color-foreground)] leading-relaxed mb-5">
            Jeg setter av totalt 8 timer til Oppgave 2. Målet er å presentere et nytt
            produkt/tjeneste som kan være lønnsomt for bedriften, og vise både økonomisk
            forståelse og evne til å planlegge markedsføring.
        </p>

        <DetailSection number={1} title="Idé og produktbeskrivelse" timeEstimate="ca. 2 timer">
            <p>
                Jeg starter med å utvikle en tydelig idé til en ny tjeneste som passer inn
                i det vi tilbyr og som kan være lønnsom. I denne fasen vil jeg:
            </p>
            <BulletList
                items={[
                    "Definere hva tjenesten er og hvilken verdi den gir kunden",
                    "Beskrive hvem tjenesten passer for (målgruppe)",
                    "Forklare hvorfor jeg mener den er aktuell og lønnsom",
                    "Lage en enkel plan for hvordan tjenesten leveres i praksis",
                ]}
            />
            <p className="mt-3">
                Jeg vil mest sannsynlig &quot;vibecode&quot; en enkel demo eller prototype
                underveis. Dette gjør det lettere å forklare konseptet visuelt og styrker
                presentasjonen ved at jeg kan vise til en konkret løsning.
            </p>
        </DetailSection>

        <DetailSection number={2} title="Kalkyle og prisfastsettelse" timeEstimate="ca. 2 timer">
            <p>
                I denne delen vil jeg først sette meg grundig inn i ulike kalkylemodeller
                for å vurdere hvilken som er mest relevant for denne typen tjeneste. Siden
                dette er en tjeneste og ikke et fysisk produkt, vurderer jeg at en
                DB-kalkyle (dekningsbidrag) mest sannsynlig vil være riktig valg.
            </p>
            <p className="mt-3">Jeg vil:</p>
            <BulletList
                items={[
                    "Identifisere variable kostnader (for eksempel tidsbruk, verktøy og lisenskostnader)",
                    "Beregne dekningsbidrag",
                    "Regne ut dekningsgrad",
                    "Vurdere om prisen gir tilfredsstillende lønnsomhet",
                ]}
            />
            <p className="mt-3 text-[var(--color-grey)] italic text-xs">
                Målet er å vise at prisen er faglig begrunnet og at tjenesten bidrar
                positivt til bedriftens økonomi.
            </p>
        </DetailSection>

        <DetailSection number={3} title="Markedsføringsplan" timeEstimate="ca. 3 timer">
            <p>
                Når produkt og pris er avklart, lager jeg en markedsføringsplan. Her vil jeg:
            </p>
            <BulletList
                items={[
                    "Definere målgruppe og behov",
                    "Formulere tydelig budskap",
                    "Velge kanaler og tiltak (for eksempel kundemøter, e-post, case, nettside, sosiale medier)",
                    "Beskrive hvordan tjenesten kan eksponeres og følges opp",
                ]}
            />
            <p className="mt-3 text-[var(--color-grey)] italic text-xs">
                Jeg vil begrunne valg av strategi ut fra hva som er mest effektivt og
                kostnadsbevisst for bedriften.
            </p>
        </DetailSection>

        <DetailSection number={4} title="Visuell utforming og kvalitetssikring" timeEstimate="ca. 1 time">
            <p>Til slutt setter jeg av tid til å gjøre oppgaven presentasjonsklar. Jeg vil:</p>
            <BulletList
                items={[
                    "Rydde opp i struktur og språk",
                    "Sikre at fagbegreper brukes korrekt",
                    "Dobbeltsjekke beregninger",
                    "Legge inn eventuell demo/prototype",
                ]}
            />
            <p className="mt-3 text-[var(--color-grey)] italic text-xs">
                Dette sikrer en helhetlig og profesjonell presentasjon.
            </p>
        </DetailSection>
    </>
);

/* ── Detail content for Oppgave 3 ────────────────────────────────── */

const oppgave3Detail = (
    <>
        <p className="text-[var(--color-foreground)] leading-relaxed mb-3">
            Jeg setter av totalt 4–5 timer til Oppgave 3. Denne oppgaven handler om
            garanti og reklamasjonsansvar, og krever god forståelse av lovverk og
            fagbegreper.
        </p>
        <p className="text-[var(--color-foreground)] leading-relaxed mb-5">
            I min arbeidshverdag møter jeg sjelden klassiske reklamasjonssituasjoner,
            siden vi leverer tjenester til andre bedrifter. Likevel har jeg erfaring med
            kundeklager og tilbakemeldinger, noe som gjør det relevant å forstå hvordan
            lovverket regulerer slike situasjoner.
        </p>

        <DetailSection number={1} title="Faglig oppfriskning og forståelse" timeEstimate="ca. 3 timer">
            <p>Jeg vil bruke tid på å sette meg grundig inn i:</p>
            <BulletList
                items={[
                    "Forskjellen mellom kjøpsloven og forbrukerkjøpsloven",
                    "Hva som menes med reklamasjon, mangel og garanti",
                    "Absolutt og relativ reklamasjonsfrist",
                ]}
            />
            <p className="mt-3 text-[var(--color-grey)] italic text-xs">
                Målet er å sikre at jeg bruker fagbegreper korrekt og forstår
                sammenhengen mellom teori og praksis.
            </p>
            <p className="mt-3">
                Deretter vil jeg skrive en generell forklaring av begrepene, før jeg
                knytter dette opp mot vår virksomhet. Siden vi leverer tjenester til
                bedrifter, vil jeg særlig fokusere på hvordan kjøpsloven gjelder i
                B2B-forhold.
            </p>
        </DetailSection>

        <DetailSection number={2} title="Knytte teori til egen bedrift" timeEstimate="ca. 1–1,5 time">
            <p>
                Etter å ha forklart det teoretiske grunnlaget, vil jeg knytte det til vår
                arbeidshverdag. Jeg vil:
            </p>
            <BulletList
                items={[
                    "Beskrive hvordan vi håndterer kundeklager",
                    "Forklare hvordan typiske feil kan oppstå i en tjenesteleveranse",
                    "Reflektere over ansvarsfordeling og håndtering i slike situasjoner for vår bedrift",
                ]}
            />
            <p className="mt-3 text-[var(--color-grey)] italic text-xs">
                Målet er å vise at jeg forstår hvordan lovverket kan anvendes i praksis,
                selv om vi ikke selger fysiske varer.
            </p>
        </DetailSection>

        <DetailSection number={3} title="Begrepsbruk og kvalitetssikring" timeEstimate="ca. 30 minutter">
            <p>Til slutt vil jeg bruke tid på å:</p>
            <BulletList
                items={[
                    "Kontrollere at begrepene brukes korrekt",
                    "Sikre tydelig struktur",
                    "Se over at drøftingen er faglig begrunnet",
                ]}
            />
            <p className="mt-3 text-[var(--color-grey)] italic text-xs">
                Dette er viktig for å vise presis og profesjonell fagforståelse.
            </p>
        </DetailSection>
    </>
);

/* ── Detail content for Oppgave 4 ────────────────────────────────── */

const oppgave4Detail = (
    <>
        <p className="text-[var(--color-foreground)] leading-relaxed mb-5">
            Jeg setter av ca. 2 timer til Oppgave 4. Denne oppgaven handler om å
            forklare de tre ulike typene service i salgsfaget og reflektere over
            hvordan disse samlet bidrar til en helhetlig kundeopplevelse.
        </p>

        <DetailSection number={1} title="Faglig oppfriskning" timeEstimate="ca. 30–45 minutter">
            <p>
                Jeg vil bruke læreboken for å sikre at jeg har en presis og faglig
                korrekt forståelse av de tre typene service:
            </p>
            <BulletList
                items={[
                    "Personlig service",
                    "Materiell service",
                    "Systemservice",
                ]}
            />
        </DetailSection>

        <DetailSection number={2} title="Anvendelse i praksis" timeEstimate="ca. 1 time">
            <p>
                Etter den teoretiske gjennomgangen vil jeg knytte servicebegrepene til
                egen arbeidshverdag i M51. Jeg vil:
            </p>
            <BulletList
                items={[
                    "Gi konkrete eksempler fra vår bedrift",
                    "Forklare hvordan personlig service påvirker relasjon, kommunikasjon og tillit",
                    "Beskrive hvordan materiell service påvirker inntrykk, profesjonalitet og merkevare",
                    "Vise hvordan systemservice skaper struktur, forutsigbarhet og effektivitet",
                ]}
            />
            <p className="mt-3">
                Deretter vil jeg reflektere over hvordan disse tre formene for service
                samlet bidrar til en helhetlig kundeopplevelse gjennom hele samarbeidet
                med kunden.
            </p>
        </DetailSection>

        <DetailSection number={3} title="Struktur og visuell utforming" timeEstimate="ca. 30 minutter">
            <p>Til slutt vil jeg:</p>
            <BulletList
                items={[
                    "Sikre tydelig og logisk struktur i besvarelsen",
                    "Kontrollere at fagbegreper brukes korrekt",
                    "Legge innholdet inn i en presentasjon",
                    "Tilpasse det visuelle uttrykket slik at det fremstår profesjonelt og oversiktlig",
                ]}
            />
            <p className="mt-3 text-[var(--color-grey)] italic text-xs">
                Dette bidrar til en helhetlig og gjennomarbeidet besvarelse.
            </p>
        </DetailSection>
    </>
);

/* ── Page ─────────────────────────────────────────────────────────── */

export default function Planlegging() {
    return (
        <div className="min-h-screen bg-gray-50/50">
            {/* Header */}
            <section className="bg-white border-b border-[var(--color-border)]">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <AnimatedSection animation="fade-in">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-2 h-8 bg-[var(--color-accent)] rounded-full" />
                            <span className="text-sm text-[var(--color-grey)] uppercase tracking-wider font-medium">
                                Fase 1
                            </span>
                        </div>
                        <EditableText
                            as="h1"
                            defaultText="Planlegging"
                            className="text-4xl md:text-5xl font-bold text-[var(--color-primary)] mb-3"
                        />
                        <EditableText
                            as="p"
                            defaultText="Planleggingsdel for fagprøve i salgsfaget – struktur, tidsplan, og faglig grunnlag."
                            className="text-lg text-[var(--color-grey)] max-w-2xl"
                        />
                    </AnimatedSection>
                </div>
            </section>

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
                {/* 1. Innledning */}
                <AnimatedSection animation="slide-up">
                    <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-[var(--color-border)]">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center">
                                <span
                                    className="text-[var(--color-accent)] font-bold text-sm"
                                    style={{ fontFamily: "var(--font-urbanist)" }}
                                >
                                    1
                                </span>
                            </div>
                            <h2
                                className="text-xl font-bold text-[var(--color-primary)]"
                                style={{ fontFamily: "var(--font-urbanist)" }}
                            >
                                Innledning
                            </h2>
                        </div>
                        <div className="space-y-3 text-[var(--color-foreground)] leading-relaxed">
                            <EditableText
                                as="p"
                                defaultText="I denne fagprøven skal jeg løse fire oppgaver knyttet til organisering, produktvalg og markedsføring, reklamasjon og service. For å sikre en strukturert og faglig god gjennomføring har jeg valgt å bruke god tid på planlegging før selve gjennomføringen starter."
                            />
                            <EditableText
                                as="p"
                                defaultText="En grundig planlegging vil bidra til bedre struktur, redusert risiko for feil og mer bevisste valg underveis i arbeidet."
                            />
                        </div>
                    </div>
                </AnimatedSection>

                {/* 2. Tidsplan og fremdriftsplan */}
                <AnimatedSection animation="slide-up" delay={100}>
                    <div className="bg-white rounded-2xl shadow-sm border border-[var(--color-border)] overflow-hidden">
                        <div className="px-6 md:px-8 py-5 border-b border-[var(--color-border)] bg-gray-50/50">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center">
                                    <span
                                        className="text-[var(--color-accent)] font-bold text-sm"
                                        style={{ fontFamily: "var(--font-urbanist)" }}
                                    >
                                        2
                                    </span>
                                </div>
                                <div>
                                    <h2
                                        className="text-xl font-bold text-[var(--color-primary)]"
                                        style={{ fontFamily: "var(--font-urbanist)" }}
                                    >
                                        Tidsplan og fremdriftsplan
                                    </h2>
                                    <p className="text-sm text-[var(--color-grey)] mt-0.5">
                                        21 timer totalt – 7 timer per dag over 3 dager
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Info banner */}
                        <div className="px-6 md:px-8 py-3 bg-teal-50/50 border-b border-teal-100">
                            <div className="flex items-center gap-2">
                                <p className="text-sm text-[var(--color-teal)]">
                                    <strong>3 timer</strong> er satt av til planleggingsdelen.
                                    <span className="hidden sm:inline"> Klikk på en oppgave for å se detaljert begrunnelse.</span>
                                </p>
                            </div>
                        </div>

                        {/* Schedule Rows */}
                        <ScheduleRow
                            idx={0}
                            label="P"
                            task="Planleggingsdel"
                            hours="3 timer"
                            subtasks={[
                                "Gå igjennom alle oppgaver",
                                "Lage en tidsplan",
                                "Skrive om faglig grunnlag",
                                "Sette det opp i fagprøvesystemet mitt",
                            ]}
                        />

                        <ScheduleRow
                            idx={1}
                            label="1"
                            task="Oppgave 1 – Organisering og bærekraft"
                            hours="4 timer"
                            subtasks={[
                                "Innhenting og kvalitetssikring av informasjon",
                                "Organisering og rammebetingelser",
                                "Bærekraft og bærekraftsmål",
                                "Struktur og visuell utforming",
                                "Pauser og effektivitet",
                            ]}
                            detail={oppgave1Detail}
                        />

                        <ScheduleRow
                            idx={2}
                            label="2"
                            task="Oppgave 2 – Produktvalg og markedsføring"
                            hours="8 timer"
                            subtasks={[
                                "Idé og produktbeskrivelse",
                                "Kalkyle og prisfastsettelse",
                                "Markedsføringsplan",
                                "Visuell utforming og kvalitetssikring",
                            ]}
                            detail={oppgave2Detail}
                        />

                        <ScheduleRow
                            idx={3}
                            label="3"
                            task="Oppgave 3 – Garanti og reklamasjon"
                            hours="4–5 timer"
                            subtasks={[
                                "Faglig oppfriskning og forståelse",
                                "Knytte teori til egen bedrift",
                                "Begrepsbruk og kvalitetssikring",
                            ]}
                            detail={oppgave3Detail}
                        />

                        <ScheduleRow
                            idx={4}
                            label="4"
                            task="Oppgave 4 – Service"
                            hours="ca. 2 timer"
                            subtasks={[
                                "Faglig oppfriskning",
                                "Anvendelse i praksis",
                                "Struktur og visuell utforming",
                            ]}
                            detail={oppgave4Detail}
                        />
                    </div>
                </AnimatedSection>

                {/* Expandable Cards Grid */}
                <AnimatedSection animation="slide-up" delay={200}>
                    <h2
                        className="text-2xl font-bold text-[var(--color-primary)] mb-6"
                        style={{ fontFamily: "var(--font-urbanist)" }}
                    >
                        Faglig grunnlag
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 stagger-children">
                        <ExpandableCard
                            title="Kontrolltiltak"
                            icon={<IconCheckCircle size={22} color="currentColor" />}
                            delay={0}
                        >
                            <div className="space-y-3">
                                <EditableText
                                    as="p"
                                    defaultText="For å sikre kvalitet i arbeidet vil jeg:"
                                    className="text-[var(--color-foreground)] leading-relaxed"
                                />
                                <ul className="space-y-2">
                                    {[
                                        "Dobbeltsjekke økonomiske beregninger",
                                        "Kontrollere at fagbegreper brukes korrekt",
                                        "Sikre at lover og regler er korrekt anvendt",
                                        "Vurdere om løsningene er realistiske innenfor bedriftens rammer",
                                    ].map((item, i) => (
                                        <li key={i} className="flex items-start gap-2 text-[var(--color-foreground)]">
                                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] mt-2 shrink-0" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                                <EditableText
                                    as="p"
                                    defaultText="Jeg vil også sette av tid til gjennomlesing og forbedring før innlevering."
                                    className="text-[var(--color-foreground)] leading-relaxed mt-3"
                                />
                            </div>
                        </ExpandableCard>

                        <ExpandableCard
                            title="Plan for vurdering av eget arbeid"
                            icon={<IconLightbulb size={22} color="currentColor" />}
                            delay={50}
                        >
                            <div className="space-y-3">
                                <EditableText
                                    as="p"
                                    defaultText="Etter gjennomføringen vil jeg reflektere over:"
                                    className="text-[var(--color-foreground)] leading-relaxed"
                                />
                                <ul className="space-y-2">
                                    {[
                                        "Om jeg fulgte fremdriftsplanen",
                                        "Om løsningene er faglig begrunnet",
                                        "Om jeg oppnådde målene i læreplanen",
                                        "Hva jeg kunne gjort annerledes",
                                    ].map((item, i) => (
                                        <li key={i} className="flex items-start gap-2 text-[var(--color-foreground)]">
                                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] mt-2 shrink-0" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                                <EditableText
                                    as="p"
                                    defaultText="Dette gir grunnlag for faglig refleksjon og videre utvikling."
                                    className="text-[var(--color-foreground)] leading-relaxed mt-3"
                                />
                            </div>
                        </ExpandableCard>

                        <ExpandableCard
                            title="Hjelpemidler"
                            icon={<IconWrench size={22} color="currentColor" />}
                            delay={100}
                        >
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-2">
                                {hjelpemidler.map((item, idx) => (
                                    <div
                                        key={idx}
                                        className="flex flex-col items-center gap-2 p-4 bg-gray-50 rounded-xl border border-[var(--color-border)] hover:border-[var(--color-accent)]/40 hover:shadow-sm transition-all duration-200"
                                    >
                                        {item.icon}
                                        <span className="text-sm font-medium text-[var(--color-primary)] text-center">
                                            {item.name}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </ExpandableCard>
                    </div>
                </AnimatedSection>
            </div>
        </div>
    );
}
