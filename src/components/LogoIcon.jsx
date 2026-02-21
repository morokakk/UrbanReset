import React from 'react';

/**
 * LogoIcon Component
 * A custom SVG designed to mimic the geometric 'diamond' pattern 
 * from the generated Urban Reset logo.
 */
const LogoIcon = ({ className = "w-8 h-8", color = "var(--color-brand-gold)" }) => (
    <svg
        viewBox="0 0 100 100"
        className={className}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
    >
        {/* Outer Diamond Frame */}
        <rect
            x="50" y="5"
            width="63.6" height="63.6"
            transform="rotate(45 50 5)"
            stroke={color}
            strokeWidth="4"
        />
        {/* Inner Diamond Frame */}
        <rect
            x="50" y="20"
            width="42.4" height="42.4"
            transform="rotate(45 50 20)"
            stroke={color}
            strokeWidth="3"
        />
        {/* Solid Center Core */}
        <rect
            x="50" y="35"
            width="21.2" height="21.2"
            transform="rotate(45 50 35)"
            fill={color}
        />
        {/* Stylized 'African Texture' Accents */}
        <path
            d="M50 0V10M100 50H90M50 100V90M0 50H10"
            stroke={color}
            strokeWidth="4"
            strokeLinecap="round"
        />
    </svg>
);

export default LogoIcon;
