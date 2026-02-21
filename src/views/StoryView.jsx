import React from 'react';

const StoryView = () => {
    return (
        <main className="pt-0 min-h-screen">
            <div className="relative w-full h-[50vh] xl:h-[60vh] overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=2800&q=80"
                    alt="Grounding aesthetic visual"
                    className="w-full h-full object-cover opacity-40 grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-[#0a0a0a])] via-transparent to-transparent"></div>
                <div className="absolute inset-0 bg-[#0a0a0a] mix-blend-overlay opacity-50"></div>
                <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 max-w-4xl mx-auto flex">
                    <h1 className="text-5xl md:text-7xl font-serif text-[var(--color-brand-gold)] mb-0 translate-y-1/2">Our Story.</h1>
                </div>
            </div>

            <div className="px-6 max-w-4xl mx-auto py-24">
                <div className="space-y-8 text-gray-300 font-light leading-relaxed text-lg">
                    <p>
                        African texture is rich, grounding, and inherently tied to community and restoration. Yet, in modern cosmopolitan environments, the concept of wellness often feels sterile, individualized, and overly clinical.
                    </p>
                    <p>
                        The Urban Reset is the bridge. We observed a gap in the market — particularly in high-volume events, corporate spaces, and weddings — where recovery was an afterthought. The dreaded "morning after" or the "post-event slump" was accepted as unavoidable collateral.
                    </p>
                    <p>
                        We didn't believe it had to be.
                    </p>
                    <p className="text-2xl font-serif text-[var(--color-brand-gold)] py-8 border-l-2 border-[var(--color-brand-gold)] pl-8 my-12">
                        "We offer pause without requiring a retreat, a belief system, or a full day off. Just thirty minutes."
                    </p>
                    <p>
                        Our kits are meticulously curated to engage the senses—taste, touch, sound, and smell. They do not just replenish bodily fluids; they guide the mind through a brief, secular grounding ritual using our signature "Anchor" card and Afro-ambient audioscapes.
                    </p>
                    <p>
                        Whether you are gifting 500 festival VIPs or curating welcome boxes for an intimate destination wedding, The Urban Reset delivers an aesthetic, functional, and deeply intentional recovery experience.
                    </p>
                </div>
            </div>
        </main>
    );
};

export default StoryView;
