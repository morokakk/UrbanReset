import React from 'react';
import { useUI } from '../context/UIContext';
import LogoIcon from '../components/LogoIcon';

const LoginView = () => {
    const { navigateTo } = useUI();

    return (
        <main className="pt-32 min-h-[80vh] px-6 max-w-md mx-auto flex flex-col justify-center">
            <div className="text-center mb-12 flex flex-col items-center">
                <LogoIcon className="w-16 h-16 mb-6" />
                <h1 className="zara-logo-style text-4xl text-[var(--color-brand-gold)] mb-4">THE URBAN RESET</h1>
                <p className="text-xs tracking-widest text-gray-400 uppercase">Client Portal</p>
            </div>

            <form className="space-y-8" onSubmit={(e) => { e.preventDefault(); navigateTo('home'); }}>
                <div className="space-y-2">
                    <label className="text-xs tracking-widest text-gray-500 uppercase">Email</label>
                    <input type="email" required className="w-full bg-transparent border-b border-zinc-700 py-3 focus:outline-none focus:border-[var(--color-brand-gold)] transition-colors text-white text-lg" />
                </div>
                <div className="space-y-2">
                    <div className="flex justify-between">
                        <label className="text-xs tracking-widest text-gray-500 uppercase">Password</label>
                        <button type="button" className="text-xs text-gray-600 hover:text-white transition-colors">Forgot?</button>
                    </div>
                    <input type="password" required className="w-full bg-transparent border-b border-zinc-700 py-3 focus:outline-none focus:border-[var(--color-brand-gold)] transition-colors text-white text-lg" />
                </div>

                <button type="submit" className="w-full bg-white text-black font-semibold tracking-widest uppercase py-4 hover:bg-[var(--color-brand-gold)] transition-colors duration-300">
                    Sign In
                </button>
            </form>

            <div className="mt-12 text-center text-xs text-gray-500 border-t border-zinc-900 pt-8">
                Don't have an account? <button onClick={() => navigateTo('corporate')} className="text-white hover:text-[var(--color-brand-gold)] ml-2 transition-colors">Apply for B2B Access</button>
            </div>
        </main>
    );
};

export default LoginView;
