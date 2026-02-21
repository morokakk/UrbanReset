import React from 'react';
import { Menu, X } from 'lucide-react';
import { useUI } from '../context/UIContext';
import { useCart } from '../context/CartContext';
import { NavButton } from './NavButton';
import LogoIcon from './LogoIcon';

const Navbar = () => {
    const { isMenuOpen, toggleMenu, scrolled, activeView, navigateTo, toggleBag, isBagOpen } = useUI();
    const { cartItemCount } = useCart();

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled || isMenuOpen || activeView !== 'home' ? 'bg-[#0a0a0a]/95 backdrop-blur-sm py-4 border-b border-zinc-900' : 'bg-transparent py-6'}`} aria-label="Main Navigation">
            <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-3 items-center">
                {/* Left: Hamburger & Desktop Links */}
                <div className="flex items-center space-x-8">
                    <button
                        onClick={toggleMenu}
                        className="focus:outline-none z-50 hover:text-[var(--color-brand-gold)] transition-colors"
                        aria-expanded={isMenuOpen}
                        aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                    >
                        {isMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
                    </button>
                    <div className="hidden xl:flex space-x-6" role="menubar">
                        <NavButton onClick={() => navigateTo('home')} role="menuitem">HOME</NavButton>
                        <NavButton onClick={() => navigateTo('story')} role="menuitem">OUR STORY</NavButton>
                        <NavButton onClick={() => navigateTo('corporate')} role="menuitem">CORPORATE</NavButton>
                    </div>
                </div>

                {/* Center Logo */}
                <div
                    className={`flex items-center justify-center gap-3 cursor-pointer transition-opacity duration-300 ${activeView !== 'home' || scrolled ? 'opacity-100' : 'opacity-0 xl:opacity-100'}`}
                    onClick={() => navigateTo('home')}
                    role="button"
                    aria-label="Return to homepage"
                >
                    <LogoIcon className="w-8 h-8 md:w-10 md:h-10 shrink-0" />
                    <span className="zara-logo-style text-lg md:text-xl lg:text-xl xl:text-2xl tracking-tighter text-[var(--color-brand-gold)] whitespace-nowrap pt-1">THE URBAN RESET</span>
                </div>

                {/* Right: Search, Login, Bag */}
                <div className="flex items-center justify-end space-x-6 z-50">
                    {/* <NavButton onClick={() => navigateTo('login')} className="hidden xl:block">LOG IN</NavButton> */}
                    <button
                        onClick={toggleBag}
                        className="text-xs tracking-[0.2em] hover:text-[var(--color-brand-gold)] transition-colors flex items-center gap-2 whitespace-nowrap"
                        aria-expanded={isBagOpen}
                        aria-label={`Open quote bag, ${cartItemCount} items`}
                    >
                        BAG ({cartItemCount})
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
