import React from 'react';
import { useUI } from '../context/UIContext';

const MobileMenu = () => {
    const { isMenuOpen, setIsMenuOpen, toggleModal, navigateTo } = useUI();

    return (
        <div
            className={`fixed inset-0 bg-[#0a0a0a] z-[45] transition-transform duration-500 ease-in-out flex items-center justify-center ${isMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}
            role="dialog"
            aria-modal="true"
            aria-label="Main Navigation Menu"
        >
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600607686527-6fb886090705?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] opacity-10 bg-cover bg-center mix-blend-luminosity"></div>
            <div className="relative z-10 flex flex-col space-y-8 text-center p-6">
                <button onClick={() => navigateTo('home')} className="text-4xl md:text-6xl font-serif text-left hover:text-[var(--color-brand-gold)] hover:italic transition-all">Home</button>
                <button onClick={() => navigateTo('story')} className="text-4xl md:text-6xl font-serif text-left hover:text-[var(--color-brand-gold)] hover:italic transition-all">Our Story</button>
                <button onClick={() => navigateTo('corporate')} className="text-4xl md:text-6xl font-serif text-left hover:text-[var(--color-brand-gold)] hover:italic transition-all">Event Partnerships</button>
                {/* <button onClick={() => navigateTo('login')} className="text-4xl md:text-6xl font-serif text-left hover:text-[var(--color-brand-gold)] hover:italic transition-all">My Account</button> */}
                <button onClick={() => { setIsMenuOpen(false); toggleModal(); }} className="text-4xl md:text-6xl font-serif text-left hover:text-[var(--color-brand-gold)] hover:italic transition-all text-gray-500 mt-8">Request Quote</button>
            </div>
        </div>
    );
};

export default MobileMenu;
