// M51 Designmanual-style icons
// Solid filled style with rounded corners, matching the brand's visual language

import React from "react";

interface IconProps {
    size?: number;
    className?: string;
    color?: string;
}

const defaultProps = { size: 24, className: "", color: "currentColor" };

// ─── Communication & Media ─────────────────────────────────────────

export function IconMicrophone({ size = defaultProps.size, className = "", color = defaultProps.color }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <rect x="8" y="2" width="8" height="12" rx="4" fill={color} />
            <path d="M5 11C5 14.866 8.134 18 12 18C15.866 18 19 14.866 19 11" stroke={color} strokeWidth="2" strokeLinecap="round" />
            <path d="M12 18V22M9 22H15" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </svg>
    );
}

export function IconChat({ size = defaultProps.size, className = "", color = defaultProps.color }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <path d="M4 4C4 2.895 4.895 2 6 2H18C19.105 2 20 2.895 20 4V14C20 15.105 19.105 16 18 16H8L4 20V4Z" fill={color} />
        </svg>
    );
}

// ─── Business & E-commerce ──────────────────────────────────────────

export function IconChart({ size = defaultProps.size, className = "", color = defaultProps.color }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <rect x="3" y="12" width="4" height="9" rx="1" fill={color} />
            <rect x="10" y="7" width="4" height="14" rx="1" fill={color} />
            <rect x="17" y="3" width="4" height="18" rx="1" fill={color} />
        </svg>
    );
}

export function IconTarget({ size = defaultProps.size, className = "", color = defaultProps.color }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <circle cx="12" cy="12" r="10" stroke={color} strokeWidth="2" />
            <circle cx="12" cy="12" r="6" stroke={color} strokeWidth="2" />
            <circle cx="12" cy="12" r="2" fill={color} />
        </svg>
    );
}

export function IconTrophy({ size = defaultProps.size, className = "", color = defaultProps.color }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <path d="M8 2H16V10C16 12.209 14.209 14 12 14C9.791 14 8 12.209 8 10V2Z" fill={color} />
            <path d="M16 4H19C19 7.314 16.314 9 14 9" stroke={color} strokeWidth="2" strokeLinecap="round" />
            <path d="M8 4H5C5 7.314 7.686 9 10 9" stroke={color} strokeWidth="2" strokeLinecap="round" />
            <path d="M12 14V18" stroke={color} strokeWidth="2" />
            <rect x="7" y="18" width="10" height="3" rx="1" fill={color} />
        </svg>
    );
}

// ─── Documents & Files ──────────────────────────────────────────────

export function IconDocument({ size = defaultProps.size, className = "", color = defaultProps.color }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <path d="M6 2C4.895 2 4 2.895 4 4V20C4 21.105 4.895 22 6 22H18C19.105 22 20 21.105 20 20V8L14 2H6Z" fill={color} />
            <path d="M14 2V8H20" fill={color} opacity="0.5" />
        </svg>
    );
}

export function IconFolder({ size = defaultProps.size, className = "", color = defaultProps.color }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <path d="M2 6C2 4.895 2.895 4 4 4H9L11 6H20C21.105 6 22 6.895 22 8V18C22 19.105 21.105 20 20 20H4C2.895 20 2 19.105 2 18V6Z" fill={color} />
        </svg>
    );
}

export function IconClipboard({ size = defaultProps.size, className = "", color = defaultProps.color }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <rect x="5" y="3" width="14" height="19" rx="2" fill={color} />
            <rect x="8" y="1" width="8" height="4" rx="1" fill={color} stroke="white" strokeWidth="1" />
            <path d="M9 10H15M9 14H13" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
    );
}

// ─── Security & Legal ───────────────────────────────────────────────

export function IconShield({ size = defaultProps.size, className = "", color = defaultProps.color }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <path d="M12 2L4 6V11C4 16.523 7.657 21.248 12 22C16.343 21.248 20 16.523 20 11V6L12 2Z" fill={color} />
            <path d="M9 12L11 14L15 10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export function IconScale({ size = defaultProps.size, className = "", color = defaultProps.color }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <path d="M12 2V22" stroke={color} strokeWidth="2" strokeLinecap="round" />
            <path d="M4 7L12 4L20 7" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M4 7L2 14H6L4 7Z" fill={color} />
            <path d="M20 7L18 14H22L20 7Z" fill={color} />
            <circle cx="4" cy="14" r="3" stroke={color} strokeWidth="1.5" fill="none" />
            <circle cx="20" cy="14" r="3" stroke={color} strokeWidth="1.5" fill="none" />
            <rect x="8" y="20" width="8" height="2" rx="1" fill={color} />
        </svg>
    );
}

export function IconLock({ size = defaultProps.size, className = "", color = defaultProps.color }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <rect x="5" y="10" width="14" height="12" rx="3" fill={color} />
            <path d="M8 10V7C8 4.791 9.791 3 12 3C14.209 3 16 4.791 16 7V10" stroke={color} strokeWidth="2" />
            <circle cx="12" cy="16" r="2" fill="white" />
        </svg>
    );
}

// ─── Analytics & Search ─────────────────────────────────────────────

export function IconSearch({ size = defaultProps.size, className = "", color = defaultProps.color }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <circle cx="10" cy="10" r="7" stroke={color} strokeWidth="2.5" />
            <path d="M15 15L21 21" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
        </svg>
    );
}

export function IconPieChart({ size = defaultProps.size, className = "", color = defaultProps.color }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <path d="M12 2C6.477 2 2 6.477 2 12C2 17.523 6.477 22 12 22C17.523 22 22 17.523 22 12H12V2Z" fill={color} />
            <path d="M14 2.052V10H21.948C21.449 5.398 18.602 2.551 14 2.052Z" fill={color} opacity="0.5" />
        </svg>
    );
}

// ─── Settings & Tools ───────────────────────────────────────────────

export function IconGear({ size = defaultProps.size, className = "", color = defaultProps.color }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <path d="M12 15C13.657 15 15 13.657 15 12C15 10.343 13.657 9 12 9C10.343 9 9 10.343 9 12C9 13.657 10.343 15 12 15Z" fill={color} />
            <path d="M19.4 15C19.166 15.543 19.186 16.162 19.5 16.7L19.6 16.9C20.088 17.722 19.88 18.78 19.1 19.3L18.9 19.4C18.357 19.634 17.946 20.091 17.77 20.655L17.7 20.9C17.437 21.804 16.545 22.363 15.6 22.2L15.4 22.2C14.825 22.106 14.237 22.26 13.8 22.6L13.6 22.8C12.866 23.368 11.834 23.368 11.1 22.8L10.9 22.6C10.463 22.26 9.875 22.106 9.3 22.2L9.1 22.2C8.155 22.363 7.263 21.804 7 20.9L6.93 20.655C6.754 20.091 6.343 19.634 5.8 19.4L5.6 19.3C4.82 18.78 4.612 17.722 5.1 16.9L5.2 16.7C5.514 16.162 5.534 15.543 5.3 15L5.2 14.8C4.92 14.274 4.878 13.655 5.082 13.1L5.15 12.9C5.354 12.363 5.29 11.768 4.98 11.28L4.9 11.1C4.412 10.278 4.62 9.22 5.4 8.7L5.6 8.6C6.143 8.366 6.554 7.909 6.73 7.345L6.8 7.1C7.063 6.196 7.955 5.637 8.9 5.8L9.1 5.8C9.675 5.894 10.263 5.74 10.7 5.4L10.9 5.2C11.634 4.632 12.666 4.632 13.4 5.2L13.6 5.4C14.037 5.74 14.625 5.894 15.2 5.8L15.4 5.8C16.345 5.637 17.237 6.196 17.5 7.1L17.57 7.345C17.746 7.909 18.157 8.366 18.7 8.6L18.9 8.7C19.68 9.22 19.888 10.278 19.4 11.1L19.3 11.28C18.986 11.768 18.946 12.363 19.15 12.9L19.22 13.1C19.422 13.655 19.38 14.274 19.1 14.8L19.4 15Z" stroke={color} strokeWidth="1.5" />
        </svg>
    );
}

export function IconWrench({ size = defaultProps.size, className = "", color = defaultProps.color }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <path d="M14.7 6.3C14.3 5.1 14.5 3.7 15.4 2.8C16.5 1.7 18.2 1.5 19.5 2.1L17 4.6L17.4 7L19.4 7L21.9 4.5C22.5 5.8 22.3 7.5 21.2 8.6C20.3 9.5 18.9 9.7 17.7 9.3L9.3 17.7C9.7 18.9 9.5 20.3 8.6 21.2C7.5 22.3 5.8 22.5 4.5 21.9L7 19.4L6.6 17L4.6 17L2.1 19.5C1.5 18.2 1.7 16.5 2.8 15.4C3.7 14.5 5.1 14.3 6.3 14.7L14.7 6.3Z" fill={color} />
        </svg>
    );
}

// ─── People & Users ─────────────────────────────────────────────────

export function IconUsers({ size = defaultProps.size, className = "", color = defaultProps.color }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <circle cx="9" cy="7" r="4" fill={color} />
            <path d="M2 21C2 17.134 5.134 14 9 14C12.866 14 16 17.134 16 21H2Z" fill={color} />
            <circle cx="17" cy="8" r="3" fill={color} opacity="0.5" />
            <path d="M18 14C20.761 14 23 16.686 23 21H16C16 17.134 16.537 14 18 14Z" fill={color} opacity="0.5" />
        </svg>
    );
}

export function IconHandshake({ size = defaultProps.size, className = "", color = defaultProps.color }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <path d="M2 11L7 6L10 8L14 4L17 7L22 2" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M2 17L5 14L8.5 16.5L12 13L15.5 15.5L18 13L22 17" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M7 21L12 17L17 21" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

// ─── Calendar & Time ────────────────────────────────────────────────

export function IconCalendar({ size = defaultProps.size, className = "", color = defaultProps.color }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <rect x="3" y="4" width="18" height="18" rx="3" fill={color} />
            <path d="M3 9H21" stroke="white" strokeWidth="1.5" />
            <path d="M8 2V6M16 2V6" stroke={color} strokeWidth="2" strokeLinecap="round" />
            <rect x="7" y="12" width="3" height="3" rx="0.5" fill="white" />
            <rect x="14" y="12" width="3" height="3" rx="0.5" fill="white" opacity="0.5" />
            <rect x="7" y="16.5" width="3" height="3" rx="0.5" fill="white" opacity="0.5" />
        </svg>
    );
}

// ─── Check & Verification ───────────────────────────────────────────

export function IconCheckCircle({ size = defaultProps.size, className = "", color = defaultProps.color }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <circle cx="12" cy="12" r="10" fill={color} />
            <path d="M8 12L11 15L16 9" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export function IconChecklist({ size = defaultProps.size, className = "", color = defaultProps.color }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <rect x="3" y="3" width="7" height="7" rx="1.5" fill={color} />
            <path d="M5 6.5L6.5 8L8.5 5.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="3" y="14" width="7" height="7" rx="1.5" fill={color} />
            <path d="M5 17.5L6.5 19L8.5 16.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M14 6H21" stroke={color} strokeWidth="2" strokeLinecap="round" />
            <path d="M14 17H21" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </svg>
    );
}

// ─── Arrows & Navigation ────────────────────────────────────────────

export function IconArrowRight({ size = defaultProps.size, className = "", color = defaultProps.color }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

// ─── Technology & Devices ───────────────────────────────────────────

export function IconComputer({ size = defaultProps.size, className = "", color = defaultProps.color }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <rect x="2" y="3" width="20" height="14" rx="2" fill={color} />
            <path d="M8 21H16" stroke={color} strokeWidth="2" strokeLinecap="round" />
            <path d="M12 17V21" stroke={color} strokeWidth="2" />
        </svg>
    );
}

export function IconGlobe({ size = defaultProps.size, className = "", color = defaultProps.color }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <circle cx="12" cy="12" r="10" stroke={color} strokeWidth="2" />
            <ellipse cx="12" cy="12" rx="4" ry="10" stroke={color} strokeWidth="1.5" />
            <path d="M2 12H22" stroke={color} strokeWidth="1.5" />
            <path d="M4 7H20M4 17H20" stroke={color} strokeWidth="1" opacity="0.5" />
        </svg>
    );
}

export function IconCalculator({ size = defaultProps.size, className = "", color = defaultProps.color }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <rect x="4" y="2" width="16" height="20" rx="3" fill={color} />
            <rect x="6" y="4" width="12" height="5" rx="1" fill="white" />
            <circle cx="8" cy="13" r="1.2" fill="white" />
            <circle cx="12" cy="13" r="1.2" fill="white" />
            <circle cx="16" cy="13" r="1.2" fill="white" />
            <circle cx="8" cy="17" r="1.2" fill="white" />
            <circle cx="12" cy="17" r="1.2" fill="white" />
            <rect x="14.5" y="15.5" width="3" height="3" rx="0.5" fill="white" />
        </svg>
    );
}

export function IconBook({ size = defaultProps.size, className = "", color = defaultProps.color }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <path d="M4 4C4 2.895 4.895 2 6 2H18C19.105 2 20 2.895 20 4V20C20 21.105 19.105 22 18 22H6C4.895 22 4 21.105 4 20V4Z" fill={color} />
            <path d="M8 2V22" stroke="white" strokeWidth="1.5" opacity="0.4" />
            <path d="M11 7H16" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M11 11H14" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
    );
}

export function IconNotes({ size = defaultProps.size, className = "", color = defaultProps.color }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <path d="M4 4C4 2.895 4.895 2 6 2H14L20 8V20C20 21.105 19.105 22 18 22H6C4.895 22 4 21.105 4 20V4Z" fill={color} />
            <path d="M14 2V8H20" fill={color} opacity="0.5" />
            <path d="M8 13H16M8 17H13" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
    );
}

export function IconBuilding({ size = defaultProps.size, className = "", color = defaultProps.color }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <rect x="4" y="2" width="16" height="20" rx="2" fill={color} />
            <rect x="7" y="5" width="3" height="3" rx="0.5" fill="white" opacity="0.6" />
            <rect x="14" y="5" width="3" height="3" rx="0.5" fill="white" opacity="0.6" />
            <rect x="7" y="10" width="3" height="3" rx="0.5" fill="white" opacity="0.6" />
            <rect x="14" y="10" width="3" height="3" rx="0.5" fill="white" opacity="0.6" />
            <rect x="9" y="17" width="6" height="5" rx="1" fill="white" />
        </svg>
    );
}

// ─── Misc ───────────────────────────────────────────────────────────

export function IconStar({ size = defaultProps.size, className = "", color = defaultProps.color }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <path d="M12 2L14.9 8.6L22 9.3L16.8 14L18.2 21L12 17.3L5.8 21L7.2 14L2 9.3L9.1 8.6L12 2Z" fill={color} />
        </svg>
    );
}

export function IconEye({ size = defaultProps.size, className = "", color = defaultProps.color }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <path d="M2 12C2 12 5 5 12 5C19 5 22 12 22 12C22 12 19 19 12 19C5 19 2 12 2 12Z" fill={color} opacity="0.2" stroke={color} strokeWidth="2" />
            <circle cx="12" cy="12" r="3" fill={color} />
        </svg>
    );
}

export function IconLightbulb({ size = defaultProps.size, className = "", color = defaultProps.color }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <path d="M12 2C8.134 2 5 5.134 5 9C5 11.386 6.21 13.48 8 14.71V17C8 17.552 8.448 18 9 18H15C15.552 18 16 17.552 16 17V14.71C17.79 13.48 19 11.386 19 9C19 5.134 15.866 2 12 2Z" fill={color} />
            <path d="M9 21H15" stroke={color} strokeWidth="2" strokeLinecap="round" />
            <path d="M10 18V15M14 18V15" stroke="white" strokeWidth="1" opacity="0.4" />
        </svg>
    );
}

export function IconImage({ size = defaultProps.size, className = "", color = defaultProps.color }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <rect x="3" y="3" width="18" height="18" rx="3" fill={color} />
            <circle cx="8.5" cy="8.5" r="2" fill="white" />
            <path d="M3 17L8 12L11 15L15 10L21 17V18C21 19.657 19.657 21 18 21H6C4.343 21 3 19.657 3 18V17Z" fill="white" opacity="0.4" />
        </svg>
    );
}

export function IconLink({ size = defaultProps.size, className = "", color = defaultProps.color }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <path d="M10 13C10.869 13.836 12.131 13.836 13 13L17 9C18.657 7.343 18.657 4.657 17 3C15.343 1.343 12.657 1.343 11 3L9 5" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
            <path d="M14 11C13.131 10.164 11.869 10.164 11 11L7 15C5.343 16.657 5.343 19.343 7 21C8.657 22.657 11.343 22.657 13 21L15 19" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
        </svg>
    );
}

export function IconClipboardList({ size = defaultProps.size, className = "", color = defaultProps.color }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <rect x="5" y="3" width="14" height="19" rx="2" fill={color} />
            <rect x="8" y="1" width="8" height="4" rx="1" fill={color} stroke="white" strokeWidth="1" />
            <circle cx="9" cy="10" r="1" fill="white" />
            <path d="M12 10H16" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="9" cy="14" r="1" fill="white" />
            <path d="M12 14H16" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="9" cy="18" r="1" fill="white" />
            <path d="M12 18H16" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
    );
}
