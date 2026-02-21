import React from 'react';
import { useUI } from '../context/UIContext';

const Footer = () => {
    const { navigateTo } = useUI();

    return (
        <footer className="bg-black py-16 border-t border-zinc-900">
            <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 text-sm text-gray-400">
                <div className="space-y-4">
                    <h4 className="font-serif text-xl text-[var(--color-brand-gold)] uppercase tracking-tight">The Urban Reset</h4>
                    <p className="text-xs">&copy; 2026 THE URBAN RESET. ALL RIGHTS RESERVED.</p>
                </div>
                <div className="space-y-4 flex flex-col">
                    <a href="#" className="hover:text-[var(--color-brand-gold)] transition-colors tracking-widest text-xs">INSTAGRAM</a>
                    <a href="#" className="hover:text-[var(--color-brand-gold)] transition-colors tracking-widest text-xs">LINKEDIN</a>
                </div>
                <div className="space-y-4 flex flex-col">
                    <button onClick={(e) => { e.preventDefault(); navigateTo('story'); }} className="text-left w-fit hover:text-[var(--color-brand-gold)] transition-colors tracking-widest text-xs">OUR STORY</button>
                    <button onClick={(e) => { e.preventDefault(); navigateTo('corporate'); }} className="text-left w-fit hover:text-[var(--color-brand-gold)] transition-colors tracking-widest text-xs">CORPORATE</button>
                </div>
                <div className="space-y-4 flex flex-col">
                    <button onClick={(e) => { e.preventDefault(); navigateTo('faq'); }} className="text-left w-fit hover:text-[var(--color-brand-gold)] transition-colors tracking-widest text-xs uppercase">FAQ</button>
                    <button onClick={(e) => { e.preventDefault(); navigateTo('shipping'); }} className="text-left w-fit hover:text-[var(--color-brand-gold)] transition-colors tracking-widest text-xs">SHIPPING</button>
                    <a href="#" className="flex hover:text-[var(--color-brand-gold)] items-start pt-[6px] transition-colors tracking-widest text-xs">TERMS</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
