import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const NavButton = ({ children, onClick, className, ...props }) => (
    <button
        onClick={onClick}
        className={twMerge("text-xs tracking-[0.2em] hover:text-[var(--color-brand-gold)] transition-colors", className)}
        {...props}
    >
        {children}
    </button>
);
