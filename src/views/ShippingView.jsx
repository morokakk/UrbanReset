import React from 'react';

const ShippingView = () => {
    return (
        <main className="pt-0 min-h-screen pb-32">
            <div className="relative w-full h-[50vh] xl:h-[60vh] overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1607344645866-009c320b63e0?ixlib=rb-4.0.3&amp;auto=format&amp;fit=crop&amp;w=2800&amp;q=80"
                    alt="Premium discreet packaging"
                    className="w-full h-full object-cover opacity-40 grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent"></div>
                <div className="absolute inset-0 bg-[#0a0a0a] mix-blend-overlay opacity-50"></div>
                <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 max-w-4xl mx-auto flex">
                    <h1 className="text-5xl md:text-7xl font-serif text-[var(--color-brand-gold)] mb-0 translate-y-1/2">Shipping.</h1>
                </div>
            </div>

            <div className="px-6 max-w-4xl mx-auto pt-24 mt-12">
                <div className="mb-16">
                    <p className="text-gray-400 text-lg font-light leading-relaxed">
                        At The Urban Reset, we understand that timing is a critical component of wellness and event success. Our delivery framework is designed to support the meticulous planning required for corporate functions, luxury weddings, and high-end hospitality.
                    </p>
                </div>

                <div className="space-y-16">
                    <section>
                        <h2 className="text-2xl font-serif text-[var(--color-brand-gold)] mb-6 border-b border-zinc-900 pb-4">1. Delivery Zones and Tiered Incentives</h2>
                        <p className="text-gray-400 mb-6 font-light">We operate out of Sandton, Johannesburg, and offer a tiered shipping structure based on order volume.</p>
                        <ul className="space-y-4 text-gray-300 font-light ml-4">
                            <li><span className="text-white font-medium">Sandton Local (Tier 1):</span> For orders of 10 units or more, we provide complimentary delivery within a 15km radius of Sandton City.</li>
                            <li><span className="text-white font-medium">Greater Johannesburg (Tier 2):</span> For orders of 20 units or more, complimentary delivery is provided across the Greater Johannesburg region.</li>
                            <li><span className="text-white font-medium">National South Africa (Tier 3):</span> For orders of 50 units or more, we offer complimentary national door-to-door delivery. For smaller orders outside of Johannesburg, shipping is calculated at checkout based on weight and destination.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif text-[var(--color-brand-gold)] mb-6 border-b border-zinc-900 pb-4">2. Fulfillment and Lead Times</h2>
                        <p className="text-gray-400 mb-6 font-light">To maintain the integrity and freshness of our botanical and sensory ingredients, we utilize a batch fulfillment model.</p>
                        <ul className="space-y-4 text-gray-300 font-light ml-4">
                            <li><span className="text-white font-medium">Standard Lead Time:</span> Please allow 7 to 10 business days for the assembly and dispatch of corporate or bulk orders.</li>
                            <li><span className="text-white font-medium">Express Requests:</span> If you require a faster turnaround for an urgent event, please contact your account manager directly. Expedited handling fees may apply.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif text-[var(--color-brand-gold)] mb-6 border-b border-zinc-900 pb-4">3. Corporate and Bespoke Branding</h2>
                        <p className="text-gray-300 font-light leading-relaxed">
                            Orders requiring white-labeling or bespoke branding (VIP units) may require an additional 3 to 5 business days for custom printing and application. We will provide a firm delivery date once your artwork is approved.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif text-[var(--color-brand-gold)] mb-6 border-b border-zinc-900 pb-4">4. Discreet and Premium Packaging</h2>
                        <p className="text-gray-300 font-light leading-relaxed">
                            All kits are dispatched in secondary protective transit packaging to ensure that the primary Urban Reset boxes arrive in pristine, gift-ready condition. We utilize trusted courier partners (such as The Courier Guy) for all national shipments to ensure professional handling.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif text-[var(--color-brand-gold)] mb-6 border-b border-zinc-900 pb-4">5. Tracking and Receipt</h2>
                        <p className="text-gray-300 font-light leading-relaxed">
                            Once your order has been dispatched from our Sandton studio, you will receive a tracking number via email or WhatsApp. As our products often contain glass and sensitive botanicals, we require a signature upon delivery to ensure the items are received by an authorized representative.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif text-[var(--color-brand-gold)] mb-6 border-b border-zinc-900 pb-4">6. Damaged or Incomplete Shipments</h2>
                        <p className="text-gray-300 font-light leading-relaxed">
                            In the rare event that items are damaged during transit, please notify us within 24 hours of receipt. We require photographic evidence of the damage to process a priority replacement.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif text-[var(--color-brand-gold)] mb-6 border-b border-zinc-900 pb-4">7. International Inquiries</h2>
                        <p className="text-gray-300 font-light leading-relaxed">
                            Currently, The Urban Reset officially ships within the borders of South Africa. For inquiries regarding international event partnerships, please contact our team to discuss specialized logistics and customs requirements.
                        </p>
                    </section>
                </div>
            </div>
        </main>
    );
};

export default ShippingView;
