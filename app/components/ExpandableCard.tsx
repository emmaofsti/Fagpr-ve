"use client";

import { useState, ReactNode } from "react";

interface ExpandableCardProps {
    title: string;
    icon: ReactNode;
    children: ReactNode;
    delay?: number;
}

export default function ExpandableCard({ title, icon, children, delay = 0 }: ExpandableCardProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div
            className="group"
            style={{ animationDelay: `${delay}ms` }}
        >
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`w-full text-left bg-white rounded-2xl p-6 shadow-sm border transition-all duration-300 cursor-pointer ${isOpen
                        ? "border-[var(--color-accent)] shadow-lg shadow-red-100/50"
                        : "border-[var(--color-border)] hover:border-[var(--color-accent)]/40 hover:shadow-md hover:-translate-y-1"
                    }`}
            >
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl transition-colors duration-300 ${isOpen ? "bg-[var(--color-accent)] text-white" : "bg-red-50 text-[var(--color-accent)]"
                            }`}>
                            {icon}
                        </div>
                        <h3 className="text-lg font-semibold text-[var(--color-primary)]" style={{ fontFamily: "var(--font-urbanist)" }}>
                            {title}
                        </h3>
                    </div>
                    <div className={`w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center transition-all duration-300 ${isOpen ? "rotate-180 bg-red-50" : ""}`}>
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-[var(--color-grey)]">
                            <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>
                </div>
            </button>

            <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? "max-h-[2000px] opacity-100 mt-2" : "max-h-0 opacity-0"}`}>
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-[var(--color-border)]">
                    <div className="prose prose-sm max-w-none text-[var(--color-grey)]">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}
