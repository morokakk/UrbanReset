import { ArrowRight } from 'lucide-react';
import { useUI } from '../context/UIContext';
import { useCart } from '../context/CartContext';
import LogoIcon from '../components/LogoIcon';

const HomeView = () => {
    const { toggleModal } = useUI();
    const { cart } = useCart();

    return (
        <>
            <main className="pt-0">
                <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
                    <div className="absolute inset-0">
                        <img
                            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2800&q=80"
                            alt="Luxury modern interior with African texture influences"
                            className="w-full h-full object-cover opacity-30 grayscale contrast-125"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-transparent to-[#0a0a0a]"></div>
                        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/80 via-transparent to-[#0a0a0a]/80"></div>
                    </div>

                    <div className="relative z-10 text-center max-w-4xl mx-auto px-6 mt-20 xl:mt-0 animate-fade-in-up flex flex-col items-center">
                        <LogoIcon className="w-24 h-24 md:w-32 md:h-32 mb-8" />
                        <h1 className="zara-logo-style text-6xl md:text-8xl lg:text-9xl text-[var(--color-brand-gold)] mb-6 drop-shadow-2xl">
                            THE URBAN
                            <br />
                            RESET
                        </h1>
                        <p className="text-sm md:text-base tracking-[0.3em] uppercase text-gray-300 mb-12 font-medium">
                            Rooted in African texture.<br className="md:hidden" /> Refined for cosmopolitan spaces.
                        </p>
                    </div>
                    <div className="absolute bottom-12 right-12 z-20 hidden md:block animate-fade-in delay-500">
                        <button
                            onClick={toggleModal}
                            className="group flex items-center gap-3 text-xs tracking-widest uppercase hover:text-[var(--color-brand-gold)] transition-colors"
                        >
                            <span>Inquire for Events</span>
                            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </section>

                <section className="py-32 bg-[#0a0a0a] px-6 relative border-t border-zinc-900">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-[var(--color-brand-gold)] to-transparent opacity-50"></div>
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-4xl md:text-6xl font-serif mb-8 text-[var(--color-brand-gold)]">Soft. Grounded. Intentional.</h2>
                        <p className="text-lg md:text-xl text-gray-400 font-sans leading-relaxed mb-12 font-light">
                            The Urban Reset was created for modern lives that move quickly and quietly drain us.
                            We are shifting the narrative from a reactive, desperate recovery fix toward proactive,
                            sensory wellness. In a world that constantly asks for output, we offer pause without
                            requiring a retreat, a belief system, or a full day off. Just thirty minutes.
                        </p>
                        <button className="text-xs tracking-[0.2em] text-gray-500 hover:text-[var(--color-brand-gold)] border-b border-gray-800 pb-1 transition-colors">
                            READ OUR FULL STORY
                        </button>
                    </div>
                </section>

                <section className="py-32 bg-[#0d0d0d] px-6 border-t border-zinc-900">
                    <div className="max-w-[1400px] mx-auto">
                        <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-24 gap-6">
                            <h2 className="text-5xl md:text-7xl font-serif text-[var(--color-brand-gold)]">The Rituals.</h2>
                            <p className="text-xs tracking-widest uppercase text-gray-500">Curated Recovery</p>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-8">
                            {/* Product 1 */}
                            <div className="group relative bg-[#111] overflow-hidden">
                                <div className="absolute inset-0 z-0">
                                    <img src="https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1200&q=80" alt="The Essential Collection" className="w-full h-full object-cover opacity-20 grayscale mix-blend-overlay group-hover:scale-105 group-hover:opacity-30 transition-all duration-1000" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent"></div>
                                </div>
                                <div className="relative z-10 p-8 md:p-12 h-full flex flex-col justify-between">
                                    <div>
                                        <h3 className="text-3xl font-serif mb-2 text-[var(--color-brand-gold)]">The Essential</h3>
                                        <p className="text-[10px] tracking-widest text-gray-500 uppercase mb-8">High-Volume Events & Corporate</p>
                                    </div>

                                    <div className="mt-[400px] mb-12">
                                        <ul className="space-y-4 text-sm text-gray-400 font-light">
                                            <li className="flex gap-3"><span className="text-[var(--color-brand-gold)]">•</span><span className="text-white font-medium">The Anchor:</span> Cardstock guide with grounding exercise and Afro-ambient audio QR code.</li>
                                            <li className="flex gap-3"><span className="text-[var(--color-brand-gold)]">•</span><span className="text-white font-medium">Hydration:</span> 200ml Soda Water for crucial post-event replenishment.</li>
                                            <li className="flex gap-3"><span className="text-[var(--color-brand-gold)]">•</span><span className="text-white font-medium">The Ritual Sip:</span> Ginger tea sachet for a gentle, warming digestive reset.</li>
                                            <li className="flex gap-3"><span className="text-[var(--color-brand-gold)]">•</span><span className="text-white font-medium">Refresh & Rest:</span> Subtly scented compressed towel and a blackout eye mask.</li>
                                            <li className="flex gap-3"><span className="text-[var(--color-brand-gold)]">•</span><span className="text-white font-medium">Sustenance:</span> Freegells chocolates and 50g savory Biltong for blood sugar stability.</li>
                                        </ul>
                                        <p className="text-xs italic text-gray-600 mt-4 font-serif">Note: Panado and Biltong can be swapped for allergy and dietary requirements.</p>
                                    </div>
                                    <button onClick={toggleModal} className="self-start uppercase tracking-widest text-xs border border-zinc-700 px-8 py-3 hover:bg-white hover:text-black transition-all">
                                        Request Volume Quote
                                    </button>
                                </div>
                            </div>

                            {/* Product 2 */}
                            <div className="group relative bg-[#111] overflow-hidden">
                                <div className="absolute inset-0 z-0">
                                    <img src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1200&q=80" alt="The VIP Collection" className="w-full h-full object-cover opacity-20 grayscale mix-blend-overlay group-hover:scale-105 group-hover:opacity-30 transition-all duration-1000" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent"></div>
                                </div>
                                <div className="relative z-10 p-8 md:p-12 h-full flex flex-col justify-between">
                                    <div>
                                        <h3 className="text-3xl font-serif mb-2 text-[var(--color-brand-gold)]">The VIP</h3>
                                        <p className="text-[10px] tracking-widest text-gray-500 uppercase mb-8">Bespoke & Bridal</p>
                                    </div>

                                    <div className="mt-[400px] mb-12">
                                        <p className="text-sm text-gray-400 italic font-serif mb-6">Includes the mental "Anchor" ritual, elevated with:</p>
                                        <ul className="space-y-4 text-sm text-gray-400 font-light">
                                            <li className="flex gap-3"><span className="text-[var(--color-brand-gold)]">•</span><span className="text-white font-medium">Clean Hydration:</span> Premium glass bottled water.</li>
                                            <li className="flex gap-3"><span className="text-[var(--color-brand-gold)]">•</span><span className="text-white font-medium">Gentle Energy:</span> A natural artisan booster shot.</li>
                                            <li className="flex gap-3"><span className="text-[var(--color-brand-gold)]">•</span><span className="text-white font-medium">Sensory Activation:</span> Premium crystallised ginger.</li>
                                            <li className="flex gap-3"><span className="text-[var(--color-brand-gold)]">•</span><span className="text-white font-medium">Grounding & Stillness:</span> Charcoal facial wipe and a lavender weighted eye pillow.</li>
                                            <li className="flex gap-3"><span className="text-[var(--color-brand-gold)]">•</span><span className="text-white font-medium">Bespoke Branding:</span> Fully customizable white-label packaging.</li>
                                        </ul>
                                    </div>
                                    <button onClick={toggleModal} className="self-start uppercase tracking-widest text-xs border border-zinc-700 px-8 py-3 hover:bg-white hover:text-black transition-all">
                                        Request Custom Quote
                                    </button>
                                </div>
                            </div>

                        </div>
                    </div>
                </section>
            </main>
        </>
    );
};

export default HomeView;
