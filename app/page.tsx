"use client";

import Link from "next/link";
import EditableText from "./components/EditableText";

export default function Forside() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-white">
      {/* Animated background shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-20 -right-20 w-96 h-96 rounded-full opacity-20 animate-float"
          style={{ background: "radial-gradient(circle, #FF3B3D 0%, transparent 70%)" }}
        />
        <div
          className="absolute top-1/3 -left-32 w-72 h-72 rounded-full opacity-10 animate-float"
          style={{ background: "radial-gradient(circle, #3C6E71 0%, transparent 70%)", animationDelay: "2s" }}
        />
        <div
          className="absolute bottom-20 right-1/4 w-48 h-48 rounded-full opacity-15 animate-float"
          style={{ background: "radial-gradient(circle, #FF3B3D 0%, transparent 70%)", animationDelay: "4s" }}
        />
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "linear-gradient(#151313 1px, transparent 1px), linear-gradient(90deg, #151313 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center">
        {/* M51 Badge */}
        <div className="animate-fade-in mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-primary)] text-white text-sm font-medium">
            <div className="w-6 h-6 bg-[var(--color-accent)] rounded-md flex items-center justify-center">
              <span className="text-[10px] font-bold" style={{ fontFamily: "var(--font-urbanist)" }}>M51</span>
            </div>
            <span style={{ fontFamily: "var(--font-urbanist)" }}>Digital Agency</span>
          </div>
        </div>

        {/* Main Title */}
        <div className="animate-slide-up" style={{ animationDelay: "0.1s" }}>
          <EditableText
            as="h1"
            defaultText="Emma Øfsti"
            className="text-6xl md:text-8xl font-bold text-[var(--color-primary)] tracking-tight leading-none mb-4"
          />
        </div>

        {/* Subtitle */}
        <div className="animate-slide-up" style={{ animationDelay: "0.2s" }}>
          <EditableText
            as="h2"
            defaultText="Fagprøve i Salgsfaget"
            className="text-xl md:text-2xl text-[var(--color-grey)] font-light tracking-wide mb-8"
          />
        </div>

        {/* Decorative line */}
        <div className="animate-fade-in w-16 h-1 bg-[var(--color-accent)] rounded-full mb-8" style={{ animationDelay: "0.3s" }} />

        {/* Date Field */}
        <div className="animate-slide-up mb-10" style={{ animationDelay: "0.35s" }}>
          <div className="inline-flex items-center gap-3 bg-gray-50 rounded-2xl px-6 py-4 border border-[var(--color-border)]">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-[var(--color-accent)] shrink-0">
              <rect x="2" y="4" width="16" height="14" rx="3" stroke="currentColor" strokeWidth="1.5" />
              <path d="M2 9H18" stroke="currentColor" strokeWidth="1.5" />
              <path d="M7 2V6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M13 2V6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <div>
              <p className="text-xs text-[var(--color-grey)] mb-0.5 font-medium uppercase tracking-wider">Dato</p>
              <EditableText
                as="p"
                defaultText="TBA"
                className="text-[var(--color-primary)] font-medium"
              />
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="animate-slide-up" style={{ animationDelay: "0.45s" }}>
          <Link
            href="/planlegging"
            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-[var(--color-accent)] text-white rounded-2xl font-semibold text-lg shadow-lg shadow-red-200/50 hover:shadow-xl hover:shadow-red-200/70 hover:bg-[var(--color-accent-dark)] transition-all duration-300 hover:-translate-y-0.5"
            style={{ fontFamily: "var(--font-urbanist)" }}
          >
            Start fagprøve
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="transition-transform group-hover:translate-x-1">
              <path d="M4 10H16M16 10L11 5M16 10L11 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>

        {/* Bottom scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in" style={{ animationDelay: "0.8s" }}>
          <div className="flex flex-col items-center gap-2 text-[var(--color-grey)]">
            <span className="text-xs tracking-wider uppercase">Scroll</span>
            <div className="w-5 h-8 border-2 border-[var(--color-grey)]/30 rounded-full flex items-start justify-center p-1">
              <div className="w-1 h-2 bg-[var(--color-grey)]/50 rounded-full animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
