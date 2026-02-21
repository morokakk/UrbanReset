import React from 'react';
import { useUI } from '../context/UIContext';

const CorporateView = () => {
    const { navigateTo } = useUI();

    const handleCorporateSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const firstName = formData.get('firstName');
        const lastName = formData.get('lastName');
        const company = formData.get('company');
        const email = formData.get('email');
        const phone = formData.get('phone') || 'Not provided';
        const industry = formData.get('industry');
        const volume = formData.get('volume');

        const subject = encodeURIComponent(`B2B Account Application: ${company}`);
        const body = encodeURIComponent(`Applicant: ${firstName} ${lastName}\nCompany: ${company}\nEmail: ${email}\nContact Number: ${phone}\nIndustry: ${industry}\nEstimated Annual Volume: ${volume} units\n\nPlease review this application for a corporate B2B account.`);

        window.location.href = `mailto:lmvuselelocollective@gmail.com?subject=${subject}&body=${body}`;
        navigateTo('home');
    };

    return (
        <main className="pt-0 min-h-screen mb-32">
            <div className="relative w-full h-[50vh] xl:h-[60vh] overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2800&q=80"
                    alt="Modern corporate workspace aesthetic"
                    className="w-full h-full object-cover opacity-40 grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-[#0a0a0a])] via-transparent to-transparent"></div>
                <div className="absolute inset-0 bg-[#0a0a0a] mix-blend-overlay opacity-50"></div>
                <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 max-w-4xl mx-auto flex">
                    <h1 className="text-5xl md:text-7xl font-serif text-[var(--color-brand-gold)] mb-0 translate-y-1/2">Partnerships.</h1>
                </div>
            </div>

            <div className="px-6 max-w-4xl mx-auto pt-24 mt-12">
                <p className="text-gray-400 text-lg mb-16 font-light max-w-2xl">
                    Apply for a dedicated B2B account to access volume pricing, white-label branding options, and dedicated account management for your agency or enterprise.
                </p>

                <form className="space-y-12" onSubmit={handleCorporateSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                        <div className="space-y-2">
                            <label className="text-xs tracking-widest text-gray-500 uppercase">First Name</label>
                            <input type="text" name="firstName" required className="w-full bg-transparent border-b border-zinc-700 py-3 focus:outline-none focus:border-[var(--color-brand-gold)] transition-colors text-white text-lg" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs tracking-widest text-gray-500 uppercase">Last Name</label>
                            <input type="text" name="lastName" required className="w-full bg-transparent border-b border-zinc-700 py-3 focus:outline-none focus:border-[var(--color-brand-gold)] transition-colors text-white text-lg" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs tracking-widest text-gray-500 uppercase">Company Name</label>
                            <input type="text" name="company" required className="w-full bg-transparent border-b border-zinc-700 py-3 focus:outline-none focus:border-[var(--color-brand-gold)] transition-colors text-white text-lg" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs tracking-widest text-gray-500 uppercase">Industry</label>
                            <select name="industry" className="w-full bg-[#0a0a0a] border-b border-zinc-700 py-3 focus:outline-none focus:border-[var(--color-brand-gold)] transition-colors text-white text-lg appearance-none cursor-pointer">
                                <option>Event Planning / Production</option>
                                <option>Corporate HR / Employee Wellness</option>
                                <option>Hospitality / Hotels</option>
                                <option>Bridal / Wedding Planning</option>
                                <option>Other</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs tracking-widest text-gray-500 uppercase">Work Email</label>
                            <input type="email" name="email" required className="w-full bg-transparent border-b border-zinc-700 py-3 focus:outline-none focus:border-[var(--color-brand-gold)] transition-colors text-white text-lg" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs tracking-widest text-gray-500 uppercase">Contact Number (Optional)</label>
                            <input type="tel" name="phone" className="w-full bg-transparent border-b border-zinc-700 py-3 focus:outline-none focus:border-[var(--color-brand-gold)] transition-colors text-white text-lg" />
                        </div>
                    </div>

                    <div className="space-y-2 pt-4">
                        <label className="text-xs tracking-widest text-gray-500 uppercase">Estimated Annual Volume</label>
                        <select name="volume" className="w-full md:w-1/2 bg-[#0a0a0a] border-b border-zinc-700 py-3 focus:outline-none focus:border-[var(--color-brand-gold)] transition-colors text-white text-lg appearance-none cursor-pointer">
                            <option>100 - 500 units</option>
                            <option>501 - 2,000 units</option>
                            <option>2,001 - 10,000 units</option>
                            <option>10,000+ units</option>
                        </select>
                    </div>

                    <button type="submit" className="w-full md:w-auto px-12 bg-white text-black font-semibold tracking-widest uppercase py-4 hover:bg-[var(--color-brand-gold)] transition-colors duration-300">
                        Submit Application
                    </button>
                </form>
            </div>
        </main>
    );
};

export default CorporateView;
