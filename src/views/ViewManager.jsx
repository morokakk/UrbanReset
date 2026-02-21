import React from 'react';
import { useUI } from '../context/UIContext';
import HomeView from './HomeView';
import StoryView from './StoryView';
import CorporateView from './CorporateView';
import LoginView from './LoginView';
import ShippingView from './ShippingView';
import FAQView from './FAQView';

const ViewManager = () => {
    const { activeView } = useUI();

    return (
        <>
            {activeView === 'home' && <HomeView />}
            {activeView === 'story' && <StoryView />}
            {activeView === 'corporate' && <CorporateView />}
            {activeView === 'login' && <LoginView />}
            {activeView === 'shipping' && <ShippingView />}
            {activeView === 'faq' && <FAQView />}
        </>
    );
};

export default ViewManager;
