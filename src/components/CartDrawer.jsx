import React from 'react';
import { ShoppingBag, X, Minus, Plus, Trash2 } from 'lucide-react';
import { useUI } from '../context/UIContext';
import { useCart } from '../context/CartContext';

const CartDrawer = () => {
    const { isBagOpen, toggleBag, toggleModal } = useUI();
    const { cart, updateQuantity, removeItem } = useCart();

    return (
        <>
            <div
                className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity duration-300 ${isBagOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={toggleBag}
                aria-hidden={!isBagOpen}
            />
            <div
                className={`fixed top-0 right-0 h-full w-full md:w-[450px] bg-[#0a0a0a] z-50 transform transition-transform duration-300 ease-in-out border-l border-zinc-900 flex flex-col ${isBagOpen ? 'translate-x-0' : 'translate-x-full'}`}
                role="dialog"
                aria-label="Quote Request Bag"
            >
                <div className="flex items-center justify-between p-6 border-b border-zinc-900">
                    <h2 className="font-serif text-2xl tracking-wide flex items-center gap-3">
                        <ShoppingBag className="text-[var(--color-brand-gold)]" size={24} />
                        Quote Bag
                    </h2>
                    <button onClick={toggleBag} className="text-gray-400 hover:text-white transition-colors" aria-label="Close bag">
                        <X size={24} />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6">
                    {cart.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-gray-500 space-y-6">
                            <ShoppingBag size={48} className="opacity-20" />
                            <p className="font-serif italic text-xl">Your bag is empty.</p>
                            <button onClick={toggleBag} className="text-sm tracking-widest uppercase border-b border-gray-600 pb-1 hover:text-[var(--color-brand-gold)] hover:border-[var(--color-brand-gold)] transition-colors">
                                Continue Exploring
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-8">
                            {cart.map(item => (
                                <div key={item.id} className="flex gap-4 p-4 rounded-xl bg-zinc-900/30 border border-zinc-800/50">
                                    <div className="w-20 h-24 bg-zinc-900 rounded-lg flex items-center justify-center border border-zinc-800 shrink-0 overflow-hidden">
                                        <img src={item.image} alt={item.name} className="w-full h-full object-cover opacity-80" />
                                    </div>
                                    <div className="flex-1 flex flex-col justify-between py-1">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h3 className="font-serif text-xl mb-1">{item.name}</h3>
                                                <p className="text-xs text-gray-400 tracking-wider string uppercase">{item.type}</p>
                                            </div>
                                            <button onClick={() => removeItem(item.id)} className="text-gray-500 hover:text-red-400 transition-colors p-1 rounded-full stroke-2" aria-label={`Remove ${item.name} from bag`}>
                                                <Trash2 size={16} />
                                            </button>
                                        </div>

                                        <div className="flex items-center justify-between mt-4">
                                            <div className="flex items-center space-x-4 bg-black/40 rounded-full px-3 py-1.5 border border-zinc-800">
                                                <button onClick={() => updateQuantity(item.id, -1)} className="text-gray-400 hover:text-white transition-colors" aria-label={`Decrease quantity of ${item.name}`}>
                                                    <Minus size={14} />
                                                </button>
                                                <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                                                <button onClick={() => updateQuantity(item.id, 1)} className="text-gray-400 hover:text-white transition-colors" aria-label={`Increase quantity of ${item.name}`}>
                                                    <Plus size={14} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {cart.length > 0 && (
                    <div className="p-6 border-t border-zinc-900 bg-black/40">
                        <div className="flex justify-between mb-6 text-sm">
                            <span className="text-gray-400 tracking-wider">Subtotal (Units)</span>
                            <span className="font-serif text-lg">{cart.reduce((sum, item) => sum + item.quantity, 0)}</span>
                        </div>
                        <button
                            onClick={() => {
                                toggleBag();
                                toggleModal();
                            }}
                            className="w-full bg-[var(--color-brand-gold)] text-black font-semibold tracking-widest uppercase py-4 rounded-sm hover:bg-white transition-all duration-300 text-sm"
                        >
                            Request Volume Quote
                        </button>
                        <p className="text-center text-xs text-gray-500 mt-4 font-serif italic">
                            A bespoke quote will be generated based on volume and delivery requirements.
                        </p>
                    </div>
                )}
            </div>
        </>
    );
};

export default CartDrawer;
