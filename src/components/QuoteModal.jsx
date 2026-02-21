import React, { useState } from 'react';
import { X, AlertCircle } from 'lucide-react';
import { useUI } from '../context/UIContext';
import { useCart } from '../context/CartContext';

const QuoteModal = () => {
    const { isModalOpen, toggleModal } = useUI();
    const { cart } = useCart();
    const [errors, setErrors] = useState({});

    const handleQuoteSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const name = formData.get('name')?.trim();
        const email = formData.get('email')?.trim();
        const phone = formData.get('phone')?.trim();
        const type = formData.get('type');
        const essential = formData.get('essential') ? formData.get('essentialQty') : 0;
        const vip = formData.get('vip') ? formData.get('vipQty') : 0;

        const newErrors = {};
        if (!name) newErrors.name = "Name or Company is required.";
        if (!email) {
            newErrors.email = "Email Address is required.";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            newErrors.email = "Please enter a valid email address.";
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setErrors({});

        const subject = encodeURIComponent(`New Quote Request: ${name}`);
        const body = encodeURIComponent(`Name / Company: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\nEvent Type: ${type}\n\nProducts Requested:\n* The Essential Collection: ${essential || 0} units\n* The VIP Collection: ${vip || 0} units\n\nPlease provide a custom volume quote for this inquiry.`);

        window.location.href = `mailto:lmvuselelocollective@gmail.com?subject=${subject}&body=${body}`;
        toggleModal();
    };

    if (!isModalOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={toggleModal} aria-hidden="true"></div>

            <div className="bg-[#0a0a0a] border border-zinc-800 w-full max-w-2xl rounded-sm p-8 md:p-12 relative z-10 animate-fade-in shadow-2xl">
                <button
                    onClick={toggleModal}
                    className="absolute top-6 right-6 text-gray-400 hover:text-[var(--color-brand-gold)] transition-colors"
                    aria-label="Close quote form"
                >
                    <X size={24} />
                </button>

                <h2 className="text-3xl font-serif mb-2 text-[var(--color-brand-gold)]">Request a Quote</h2>
                <p className="text-gray-400 mb-8 font-serif italic">Let us tailor a wellness experience for your event.</p>

                <form className="space-y-6" onSubmit={handleQuoteSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className={`text-xs tracking-widest uppercase ${errors.name ? 'text-red-400' : 'text-gray-500'}`}>Name or Company *</label>
                            <input type="text" name="name" className={`w-full bg-transparent border-b py-2 focus:outline-none transition-colors text-white ${errors.name ? 'border-red-500 focus:border-red-400' : 'border-zinc-700 focus:border-[var(--color-brand-gold)]'}`} aria-invalid={!!errors.name} />
                            {errors.name && <p className="text-red-400 text-xs flex items-center gap-1 mt-1"><AlertCircle size={12} /> {errors.name}</p>}
                        </div>
                        <div className="space-y-2">
                            <label className={`text-xs tracking-widest uppercase ${errors.email ? 'text-red-400' : 'text-gray-500'}`}>Email Address *</label>
                            <input type="email" name="email" className={`w-full bg-transparent border-b py-2 focus:outline-none transition-colors text-white ${errors.email ? 'border-red-500 focus:border-red-400' : 'border-zinc-700 focus:border-[var(--color-brand-gold)]'}`} aria-invalid={!!errors.email} />
                            {errors.email && <p className="text-red-400 text-xs flex items-center gap-1 mt-1"><AlertCircle size={12} /> {errors.email}</p>}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs tracking-widest text-gray-500 uppercase">Phone Number (Optional)</label>
                        <input type="tel" name="phone" placeholder="+27 " className="w-full bg-transparent border-b border-zinc-700 py-2 focus:outline-none focus:border-[var(--color-brand-gold)] transition-colors text-white placeholder-zinc-600" />
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs tracking-widest text-gray-500 uppercase">Event Type</label>
                        <select name="type" className="w-full bg-[#0a0a0a] border-b border-zinc-700 py-2 focus:outline-none focus:border-[var(--color-brand-gold)] transition-colors text-white appearance-none cursor-pointer">
                            <option>Corporate Retreat</option>
                            <option>Wedding/Bridal</option>
                            <option>High-Volume Festival</option>
                            <option>Other</option>
                        </select>
                    </div>

                    <div className="pt-4 space-y-4 border-t border-zinc-800">
                        <h3 className="text-sm tracking-widest text-white uppercase mb-4">Select Collections</h3>

                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <label className="flex items-center space-x-3 cursor-pointer group">
                                    <input type="checkbox" name="essential" defaultChecked={cart.some(i => i.id === 1)} className="w-4 h-4 border-zinc-600 bg-transparent text-[var(--color-brand-gold)] rounded-none focus:ring-[var(--color-brand-gold)] cursor-pointer" aria-label="Select The Essential Collection" />
                                    <span className="font-serif text-lg text-gray-300 group-hover:text-white transition-colors">The Essential</span>
                                </label>
                                <input type="number" name="essentialQty" defaultValue={cart.find(i => i.id === 1)?.quantity || ""} placeholder="QTY" min="1" aria-label="Quantity for The Essential" className="w-20 border-b border-zinc-700 py-1 text-sm text-center focus:outline-none focus:border-[var(--color-brand-gold)] placeholder-gray-600 bg-transparent rounded-none text-white" />
                            </div>
                            <div className="flex items-center justify-between">
                                <label className="flex items-center space-x-3 cursor-pointer group">
                                    <input type="checkbox" name="vip" defaultChecked={cart.some(i => i.id === 2)} className="w-4 h-4 border-zinc-600 bg-transparent text-[var(--color-brand-gold)] rounded-none focus:ring-[var(--color-brand-gold)] cursor-pointer" aria-label="Select The VIP Collection" />
                                    <span className="font-serif text-lg text-gray-300 group-hover:text-white transition-colors">The VIP</span>
                                </label>
                                <input type="number" name="vipQty" defaultValue={cart.find(i => i.id === 2)?.quantity || ""} placeholder="QTY" min="1" aria-label="Quantity for The VIP" className="w-20 border-b border-zinc-700 py-1 text-sm text-center focus:outline-none focus:border-[var(--color-brand-gold)] placeholder-gray-600 bg-transparent rounded-none text-white" />
                            </div>
                        </div>
                    </div>

                    <button type="submit" className="w-full bg-white text-black font-semibold tracking-widest uppercase py-4 mt-8 hover:bg-[var(--color-brand-gold)] transition-colors duration-300">
                        Submit Inquiry
                    </button>
                </form>
            </div>
        </div>
    );
};

export default QuoteModal;
