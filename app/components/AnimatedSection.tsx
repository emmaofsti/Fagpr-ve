"use client";

import { useRef, useEffect, useState, ReactNode } from "react";

interface AnimatedSectionProps {
    children: ReactNode;
    className?: string;
    animation?: "fade-in" | "slide-up" | "slide-in-left" | "slide-in-right";
    delay?: number;
}

export default function AnimatedSection({
    children,
    className = "",
    animation = "slide-up",
    delay = 0,
}: AnimatedSectionProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            { threshold: 0.1 }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, []);

    const animationClass = {
        "fade-in": "animate-fade-in",
        "slide-up": "animate-slide-up",
        "slide-in-left": "animate-slide-in-left",
        "slide-in-right": "animate-slide-in-right",
    }[animation];

    return (
        <div
            ref={ref}
            className={className}
            style={{
                opacity: isVisible ? undefined : 0,
                animationDelay: `${delay}ms`,
                ...(isVisible ? {} : { transform: "translateY(20px)" }),
            }}
        >
            <div className={isVisible ? animationClass : ""}>
                {children}
            </div>
        </div>
    );
}
