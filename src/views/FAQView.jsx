import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQItem = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border-b border-zinc-900">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center py-6 text-left group focus:outline-none"
                aria-expanded={isOpen}
            >
                <h3 className="text-xl font-serif text-[var(--color-brand-gold)] group-hover:italic transition-all pr-8">
                    {question}
                </h3>
                <ChevronDown
                    className={`text-gray-500 transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`}
                    size={20}
                />
            </button>
            <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-96 opacity-100 mb-8' : 'max-h-0 opacity-0'
                    }`}
            >
                <p className="text-gray-300 font-light leading-relaxed pr-12">
                    {answer}
                </p>
            </div>
        </div>
    );
};

const FAQView = () => {
    const faqs = [
        {
            question: "1. What exactly is The Urban Reset?",
            answer: "The Urban Reset is a premium wellness brand that provides structured, sensory recovery rituals. We have moved away from the concept of a reactive \"hangover cure\" and toward a proactive, intentional 30-minute ritual. Our kits are designed to restore your energy and recalibrate your senses after high-output events or travel."
        },
        {
            question: "2. How does the 30-minute ritual work?",
            answer: "Each kit includes a physical guide called The Anchor. This card leads you through a specific sequence involving hydration, a warming tea ritual, sensory activation with scented towels, and a period of visual stillness using our blackout masks. We provide a QR code to a curated Afro-ambient audio playlist to ensure your environment supports your recovery."
        },
        {
            question: "3. What is the difference between The Essential and The VIP collections?",
            answer: "The Essential Collection is designed for high-volume gifting and includes all the core components of the ritual. The VIP Collection is our bespoke offering, elevated with premium glass-bottled hydration, artisan booster shots, and luxury sensory items like weighted eye pillows. The VIP units also allow for full corporate white-labeling."
        },
        {
            question: "4. Can the kits be customized for allergies or dietary needs?",
            answer: "Yes. We understand that your guests or team members may have specific requirements. We can easily swap out the standard savory biltong for high-quality pescatarian or plant-based snacks. Furthermore, we can provide paracetamol-free versions of our kits for guests with specific sensitivities or medical preferences. Please specify these needs during your quote request."
        },
        {
            question: "5. Why is there no pricing listed on the website?",
            answer: "Because we specialize in volume-based event and corporate partnerships, our pricing is tiered. The cost per unit decreases as your order volume increases. By requesting a quote, we can provide you with the most accurate and competitive pricing for your specific headcount."
        },
        {
            question: "6. What is the Minimum Order Quantity (MOQ)?",
            answer: "To maintain our premium assembly standards and lean operational model, we generally require a minimum order of 10 units for The Essential Collection and 5 units for The VIP Collection."
        },
        {
            question: "7. How long does delivery take?",
            answer: "We utilize a batch fulfillment model to ensure every kit is assembled with care. Our standard lead time is 7 to 10 business days from the moment your deposit is confirmed. If you require a faster turnaround for an urgent corporate seminar or event, please let us know in your inquiry."
        },
        {
            question: "8. Where are you based and do you ship nationally?",
            answer: "Our studio is based in Sandton, Johannesburg. We offer complimentary local delivery for tiered volumes and provide reliable national door-to-door shipping via our trusted courier partners to any location in South Africa."
        },
        {
            question: "9. Do you offer custom branding for weddings or corporate events?",
            answer: "Absolutely. For orders of 50 units or more, we can integrate your corporate logo, wedding monogram, or event-specific messaging onto our packaging. A flat setup fee of R500 applies to bespoke branding requests."
        },
        {
            question: "10. How do I start a partnership with The Urban Reset?",
            answer: "The best way to begin is by using our \"Request a Quote\" tool on the homepage. Alternatively, if you are a frequent buyer or a professional event coordinator, you can apply for a Corporate B2B Account to access streamlined ordering and priority fulfillment."
        }
    ];

    return (
        <main className="pt-0 min-h-screen pb-32">
            {/* Hero Section */}
            <div className="relative w-full h-[50vh] xl:h-[60vh] overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2800&q=80"
                    alt="Minimalist wellness environment"
                    className="w-full h-full object-cover opacity-40 grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent"></div>
                <div className="absolute inset-0 bg-[#0a0a0a] mix-blend-overlay opacity-50"></div>
                <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 max-w-4xl mx-auto flex">
                    <h1 className="text-5xl md:text-7xl font-serif text-[var(--color-brand-gold)] mb-0 translate-y-1/2">FAQ.</h1>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="px-6 max-w-4xl mx-auto pt-24 mt-12">
                <div className="mb-16">
                    <p className="text-gray-400 text-lg font-light leading-relaxed">
                        Frequently Asked Questions about our rituals, partnerships, and fulfillment processes. If you require further clarification, our team is always available to assist.
                    </p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <FAQItem key={index} question={faq.question} answer={faq.answer} />
                    ))}
                </div>
            </div>
        </main>
    );
};

export default FAQView;
