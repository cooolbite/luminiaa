"use client";

import React, { useState } from 'react';
import { CartItem } from '../types';

interface BagViewProps {
  cart: CartItem[];
  onNavigate: (view: 'home' | 'collections' | 'configure' | 'bag') => void;
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export default function BagView({ cart, onNavigate, onUpdateQuantity, onRemoveItem, onClearCart }: BagViewProps) {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);
  const [orderSerial] = useState(() => `LM-${Math.floor(100000 + Math.random() * 900000)}`);

  // Calculate Subtotal
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 0 ? 0 : 0; // Free Shipping
  const tax = subtotal * 0.07; // 7% VAT
  const total = subtotal + tax;

  // Estimated delivery date (4 days from today)
  const getDeliveryDate = () => {
    const d = new Date();
    d.setDate(d.getDate() + 4);
    return d.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' });
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCheckingOut(true);
    
    // Simulate premium authorization
    setTimeout(() => {
      setIsCheckingOut(false);
      setCheckoutComplete(true);
    }, 1800);
  };

  const handleCloseSuccess = () => {
    setCheckoutComplete(false);
    onClearCart();
    onNavigate('home');
  };

  return (
    <div className="bg-surface text-on-surface min-h-[90vh] py-12 md:py-20">
      <div className="max-w-[1200px] mx-auto px-6">
        
        <h2 className="font-sans text-3xl md:text-4xl font-semibold tracking-tight text-[#1a1c1c] mb-12">
          Your Bag
        </h2>

        {cart.length === 0 ? (
          <div className="bg-white border border-hairline rounded-2xl p-12 text-center max-w-[600px] mx-auto product-shadow">
            <span className="material-symbols-outlined text-[64px] text-ink-muted mb-4 block">shopping_bag</span>
            <h3 className="font-sans text-xl font-semibold text-[#1a1c1c] mb-2">Your Bag is Empty</h3>
            <p className="text-sm text-ink-muted mb-8 font-light">
              Explore the Series One collection to configure your customized instrument setup.
            </p>
            <button
              onClick={() => onNavigate('collections')}
              className="bg-[#004e9f] hover:bg-primary-focus text-white px-8 py-3 rounded-full font-semibold transition-all cursor-pointer active-scale"
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Bag Items list - Left Column */}
            <div className="lg:col-span-8 space-y-6">
              {cart.map((item) => (
                <div 
                  key={item.id}
                  className="bg-white border border-hairline rounded-2xl p-6 md:p-8 flex flex-col sm:flex-row items-center gap-6 md:gap-8 justify-between relative transition-all duration-300 hover:shadow-md animate-fade-in"
                >
                  {/* Cancel/Remove trigger absolute corner */}
                  <button 
                    onClick={() => onRemoveItem(item.id)}
                    className="absolute top-4 right-4 text-ink-muted hover:text-error transition-colors p-1 rounded-full hover:bg-surface-pearl cursor-pointer"
                    title="Remove item"
                  >
                    <span className="material-symbols-outlined text-[20px]">close</span>
                  </button>

                  <div className="flex items-center gap-6 flex-1 w-full">
                    {/* Aspect Frame container */}
                    <div className="h-24 w-24 rounded-xl bg-surface-pearl border border-hairline/60 flex items-center justify-center p-3 flex-shrink-0">
                      <img 
                        alt={item.name} 
                        className="object-contain max-h-full max-w-full product-shadow"
                        src={item.image} 
                      />
                    </div>

                    <div className="flex-1">
                      <h4 className="font-sans text-lg font-semibold text-[#1a1c1c]">{item.name}</h4>
                      
                      {/* Configuration sub-pills tags */}
                      {item.options && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {item.options.finish && (
                            <span className="bg-surface-pearl text-on-surface text-[10px] px-2.5 py-1 rounded-md border border-hairline font-medium uppercase tracking-wider">
                              Finish: {item.options.finish}
                            </span>
                          )}
                          {item.options.storage && (
                            <span className="bg-surface-pearl text-on-surface text-[10px] px-2.5 py-1 rounded-md border border-hairline font-medium uppercase tracking-wider">
                              Storage: {item.options.storage}
                            </span>
                          )}
                          {item.options.care && (
                            <span className="bg-[#ffdad6] text-[#ba1a1a] text-[10px] px-2.5 py-1 rounded-md border border-[#ffdad6] font-medium uppercase tracking-wider">
                              {item.options.care}
                            </span>
                          )}
                          {item.options.mount && (
                            <span className="bg-surface-pearl text-on-surface text-[10px] px-2.5 py-1 rounded-md border border-hairline font-medium uppercase tracking-wider">
                              Mount: {item.options.mount}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Pricing and state counters */}
                  <div className="flex items-center justify-between sm:justify-end gap-8 w-full sm:w-auto pt-4 sm:pt-0 border-t sm:border-t-0 border-hairline/50">
                    {/* Multiplier Quantity */}
                    <div className="flex items-center border border-hairline rounded-full bg-surface-pearl">
                      <button 
                        onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                        className="px-3.5 py-1.5 text-gray-400 hover:text-black font-semibold transition-colors cursor-pointer"
                      >
                        -
                      </button>
                      <span className="px-3 text-xs font-mono font-semibold text-[#1a1c1c] w-6 text-center select-none">
                        {item.quantity}
                      </span>
                      <button 
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="px-3.5 py-1.5 text-gray-400 hover:text-black font-semibold transition-colors cursor-pointer"
                      >
                        +
                      </button>
                    </div>

                    {/* Cost summary parameters */}
                    <div className="text-right min-w-[100px]">
                      <p className="font-mono text-base font-semibold text-[#1a1c1c]">
                        ${(item.price * item.quantity).toLocaleString()}.00
                      </p>
                      {item.quantity > 1 && (
                        <p className="text-[10px] text-ink-muted mt-0.5">
                          ${item.price.toLocaleString()} each
                        </p>
                      )}
                    </div>
                  </div>

                </div>
              ))}
            </div>

            {/* Check Out summary card - Right Column */}
            <div className="lg:col-span-4 bg-white border border-hairline p-8 rounded-2xl product-shadow">
              <h3 className="font-sans text-xl font-semibold text-[#1a1c1c] mb-6">Summary</h3>
              
              <div className="space-y-4 pb-6 border-b border-hairline">
                <div className="flex justify-between text-sm">
                  <span className="text-ink-muted font-light">Subtotal</span>
                  <span className="font-mono text-on-surface font-semibold">${subtotal.toLocaleString()}.00</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-ink-muted font-light">Shipping</span>
                  <span className="text-green-600 font-medium">Free</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-ink-muted font-light">VAT (7%)</span>
                  <span className="font-mono text-on-surface font-semibold">${tax.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
              </div>

              <div className="flex justify-between items-baseline pt-6 mb-8">
                <span className="font-sans text-lg font-semibold text-[#1a1c1c]">Total Est.</span>
                <span className="font-sans text-2xl font-semibold text-[#18181b] tracking-tight">
                  ${total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>

              {/* Secure Delivery Notification */}
              <div className="bg-surface-pearl rounded-xl p-4 mb-8 flex gap-3 text-xs text-ink-muted border border-hairline/50 leading-relaxed font-light">
                <span className="material-symbols-outlined text-[18px] text-[#2997ff]">local_shipping</span>
                <div>
                  <p className="font-semibold text-on-surface">Integrated Express Delivery</p>
                  <p>Arrives by <span className="font-semibold text-on-surface">{getDeliveryDate()}</span>. Deliveries require signatures upon receiver inspection.</p>
                </div>
              </div>

              {/* Form submit block */}
              <form onSubmit={handleCheckoutSubmit}>
                <button
                  type="submit"
                  disabled={isCheckingOut}
                  className="w-full bg-[#004e9f] hover:bg-primary-focus disabled:bg-gray-400 text-white font-semibold py-4 rounded-full transition-all cursor-pointer select-none active-scale flex items-center justify-center gap-2"
                >
                  {isCheckingOut ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Authentical check sequence...
                    </>
                  ) : (
                    'Check Out'
                  )}
                </button>
              </form>
            </div>

          </div>
        )}

      </div>

      {/* Success Modal Overlay Dialog */}
      {checkoutComplete && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white rounded-2xl w-full max-w-[620px] p-8 md:p-10 shadow-2xl relative transform scale-100 transition-all border border-hairline animate-scale-up">
            
            <div className="text-center pb-6 border-b border-hairline">
              <div className="h-16 w-16 bg-primary-fixed/50 rounded-full flex items-center justify-center mx-auto mb-4 text-[#004e9f]">
                <span className="material-symbols-outlined text-[36px]">check_circle</span>
              </div>
              <h3 className="font-sans text-2xl md:text-3xl font-semibold text-[#1a1c1c] tracking-tight">
                Order Placed Successfully!
              </h3>
              <p className="text-sm text-green-600 font-semibold mt-1">
                การสั่งซื้อของคุณเสร็จสมบูรณ์แล้ว
              </p>
              <p className="text-xs text-ink-muted mt-2 font-mono">
                Order Reference: {orderSerial}
              </p>
            </div>

            {/* Receipt Summary parameters */}
            <div className="py-6 space-y-4 text-sm">
              <h4 className="font-semibold text-xs uppercase tracking-widest text-ink-muted">Transaction Receipt Summary</h4>
              
              <div className="max-h-[160px] overflow-y-auto space-y-3 pr-2 scrollbar-thin">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between items-start text-xs">
                    <div>
                      <p className="font-semibold text-on-surface">{item.name} <span className="text-ink-muted ml-1">x{item.quantity}</span></p>
                      {item.options && (
                        <p className="text-[10px] text-ink-muted mt-0.5">
                          {Object.values(item.options).filter(Boolean).join(', ')}
                        </p>
                      )}
                    </div>
                    <span className="font-mono text-on-surface-variant">${(item.price * item.quantity).toLocaleString()}.00</span>
                  </div>
                ))}
              </div>

              <div className="bg-surface-pearl rounded-xl p-4 space-y-2 border border-hairline/60 text-xs">
                <div className="flex justify-between font-semibold">
                  <span className="text-on-surface">Subtotal</span>
                  <span className="font-mono">${subtotal.toLocaleString()}.00</span>
                </div>
                <div className="flex justify-between text-green-600 font-semibold">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <div className="flex justify-between font-semibold border-t border-hairline pt-2 mt-2 text-sm text-on-surface">
                  <span>Total Charges Paid</span>
                  <span className="font-mono">${total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
              </div>

              {/* Delivery notice */}
              <div className="text-xs text-ink-muted leading-relaxed font-light text-center pt-2">
                We've sent a detailed order receipt and shipping tracking links to your registered email address. Estimated courier arrival is <span className="font-semibold text-on-surface">{getDeliveryDate()}</span>.
              </div>
            </div>

            {/* Back Home trigger button */}
            <div className="pt-4">
              <button
                onClick={handleCloseSuccess}
                className="w-full bg-[#1a1c1c] hover:bg-black text-white font-semibold py-3.5 rounded-full text-sm active-scale transition-all cursor-pointer"
              >
                Back to LUMINA Home
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
