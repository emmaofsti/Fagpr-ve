"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
    { href: "/", label: "Forside" },
    { href: "/planlegging", label: "Planlegging" },
    { href: "/gjennomforing", label: "Gjennomføring", disabled: true },
    { href: "/egenvurdering", label: "Egenvurdering", disabled: true },
    { href: "/dokumentasjon", label: "Dokumentasjon", disabled: true },
];

export default function Navbar() {
    const pathname = usePathname();
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-[var(--color-border)] shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="w-8 h-8 bg-[var(--color-primary)] rounded-lg flex items-center justify-center transition-transform group-hover:scale-105">
                            <span className="text-white font-bold text-sm" style={{ fontFamily: "var(--font-urbanist)" }}>M51</span>
                        </div>
                        <span className="text-[var(--color-primary)] font-semibold text-lg hidden sm:block" style={{ fontFamily: "var(--font-urbanist)" }}>
                            Fagprøve
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => {
                            const isActive = pathname === link.href;
                            if (link.disabled) {
                                return (
                                    <span
                                        key={link.href}
                                        className="px-4 py-2 rounded-lg text-sm font-medium text-[var(--color-grey)]/40 cursor-not-allowed select-none"
                                    >
                                        {link.label}
                                    </span>
                                );
                            }
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isActive
                                        ? "text-[var(--color-accent)] bg-red-50"
                                        : "text-[var(--color-grey)] hover:text-[var(--color-primary)] hover:bg-gray-50"
                                        }`}
                                >
                                    {link.label}
                                    {isActive && (
                                        <span className="block h-0.5 bg-[var(--color-accent)] mt-0.5 rounded-full" />
                                    )}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                        aria-label="Meny"
                    >
                        <div className="w-5 h-4 flex flex-col justify-between">
                            <span className={`h-0.5 bg-[var(--color-primary)] rounded transition-all duration-300 ${mobileOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
                            <span className={`h-0.5 bg-[var(--color-primary)] rounded transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`} />
                            <span className={`h-0.5 bg-[var(--color-primary)] rounded transition-all duration-300 ${mobileOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
                        </div>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`md:hidden transition-all duration-300 overflow-hidden ${mobileOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"}`}>
                <div className="px-4 pb-4 pt-2 space-y-1 bg-white/95 backdrop-blur-md border-t border-[var(--color-border)]">
                    {navLinks.map((link) => {
                        const isActive = pathname === link.href;
                        if (link.disabled) {
                            return (
                                <span
                                    key={link.href}
                                    className="block px-4 py-3 rounded-lg text-sm font-medium text-[var(--color-grey)]/40 cursor-not-allowed select-none"
                                >
                                    {link.label}
                                </span>
                            );
                        }
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setMobileOpen(false)}
                                className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${isActive
                                    ? "text-[var(--color-accent)] bg-red-50 border-l-2 border-[var(--color-accent)]"
                                    : "text-[var(--color-grey)] hover:text-[var(--color-primary)] hover:bg-gray-50"
                                    }`}
                            >
                                {link.label}
                            </Link>
                        );
                    })}
                </div>
            </div>
        </nav>
    );
}
