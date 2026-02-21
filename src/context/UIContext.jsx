import React, { createContext, useContext, useState, useEffect } from 'react';

const UIContext = createContext();

export const UIProvider = ({ children }) => {
    const [activeView, setActiveView] = useState('home');
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isBagOpen, setIsBagOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // Handle scroll for navbar styling (throttled)
    useEffect(() => {
        let ticking = false;
        const handleScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    setScrolled(window.scrollY > 50);
                    ticking = false;
                });
                ticking = true;
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navigateTo = (view) => {
        setActiveView(view);
        setIsMenuOpen(false);
        window.scrollTo(0, 0);
    };

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
    const toggleModal = () => setIsModalOpen(!isModalOpen);
    const toggleBag = () => setIsBagOpen(!isBagOpen);

    return (
        <UIContext.Provider value={{
            activeView,
            isMenuOpen,
            isModalOpen,
            isBagOpen,
            scrolled,
            navigateTo,
            toggleMenu,
            toggleModal,
            toggleBag
        }}>
            {children}
        </UIContext.Provider>
    );
};

export const useUI = () => useContext(UIContext);
