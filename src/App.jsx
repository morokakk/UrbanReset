import React from 'react';
import { UIProvider } from './context/UIContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import MobileMenu from './components/MobileMenu';
import CartDrawer from './components/CartDrawer';
import QuoteModal from './components/QuoteModal';
import Footer from './components/Footer';
import ViewManager from './views/ViewManager';

const App = () => {
  return (
    <UIProvider>
      <CartProvider>
        <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-[var(--color-brand-gold)] selection:text-black">

          {/* Global UI Components */}
          <Navbar />
          <MobileMenu />
          <CartDrawer />
          <QuoteModal />

          {/* Active View Routing */}
          <ViewManager />

          {/* Footer */}
          <Footer />
        </div>
      </CartProvider>
    </UIProvider>
  );
};

export default App;
