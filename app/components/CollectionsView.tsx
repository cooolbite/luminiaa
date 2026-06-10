"use client";

import React, { useState } from 'react';
import { Product, CartItem } from '../types';
import { collectionsProducts } from '../data';

interface CollectionsViewProps {
  onNavigate: (view: 'home' | 'collections' | 'configure' | 'bag') => void;
  onAddToBag: (item: CartItem) => void;
}

export default function CollectionsView({ onNavigate, onAddToBag }: CollectionsViewProps) {
  const [showToast, setShowToast] = useState<string | null>(null);

  const handleBuyClick = (product: Product) => {
    // If it's a primary camera, go to the configure page to customize it!
    if (product.id.includes('lumina-one') || product.id.includes('classic')) {
      onNavigate('configure');
    } else {
      // Otherwise, add directly to bag!
      const cartItem: CartItem = {
        id: product.id + '-' + Date.now(),
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1,
        options: product.category === 'Lenses' ? { mount: 'L-Mount' } : undefined
      };
      onAddToBag(cartItem);
      
      // Show elegant toast confirmation
      setShowToast(product.name);
      setTimeout(() => {
        setShowToast(null);
      }, 3500);
    }
  };

  return (
    <div className="bg-surface text-on-surface">
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-24 right-6 z-[120] bg-[#1a1c1c] text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 border border-hairline/20 animate-fade-in-up">
          <span className="material-symbols-outlined text-[#2997ff]">shopping_bag</span>
          <div>
            <p className="font-semibold text-sm">Added to Bag</p>
            <p className="text-xs text-ink-muted">{showToast} has been added.</p>
          </div>
          <button 
            onClick={() => onNavigate('bag')}
            className="ml-4 text-xs font-semibold uppercase tracking-wider text-[#2997ff] hover:underline cursor-pointer"
          >
            View Bag
          </button>
        </div>
      )}

      {/* Main Container */}
      <main className="max-w-[1440px] mx-auto px-6 py-12 md:py-20">
        <header className="mb-16 max-w-[800px] animate-fade-in">
          <span className="text-[11px] uppercase tracking-widest text-primary font-bold mb-3 block">Strictly Engineered</span>
          <h2 className="font-sans text-4xl md:text-5xl font-semibold tracking-tight text-[#1a1c1c] mb-4">
            Refined Precision.
          </h2>
          <p className="font-sans text-lg md:text-xl text-on-surface-variant leading-relaxed font-light">
            The Series One collection represents the pinnacle of optical engineering and minimalist design. Our products are crafted to frame your creative digital medium.
          </p>
        </header>

        {/* Product Grid: 4 columns desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {collectionsProducts.map((product) => (
            <div 
              key={product.id}
              className="bg-surface-pearl border border-hairline rounded-xl overflow-hidden group hover:bg-white transition-all duration-300 flex flex-col justify-between"
            >
              <div className="aspect-square flex items-center justify-center p-8 relative bg-[#fcfcfc] border-b border-hairline/20 overflow-hidden">
                <img
                  alt={product.name}
                  className="object-contain w-full h-[180px] product-shadow transform group-hover:scale-105 transition-transform duration-500"
                  src={product.image}
                />
              </div>
              <div className="p-6 flex flex-col justify-between flex-grow">
                <div>
                  <h3 className="font-sans text-lg font-semibold tracking-tight text-[#1a1c1c] mb-1">
                    {product.name}
                  </h3>
                  <p className="text-sm text-ink-muted mb-4 font-light">
                    {product.description || "Lumina core ecosystem selection."}
                  </p>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <span className="font-mono text-sm font-semibold text-[#1a1c1c]">
                    From ${product.price.toLocaleString()}
                  </span>
                  <button
                    onClick={() => handleBuyClick(product)}
                    className="text-primary hover:text-primary-focus font-semibold text-sm hover:underline inline-flex items-center gap-1 active-scale transition-transform cursor-pointer"
                  >
                    Buy 
                    <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Content Alternating Rhythm Section */}
      <section className="bg-[#000000] text-white py-20 md:py-28 overflow-hidden border-t border-hairline/10">
        <div className="max-w-[1440px] mx-auto px-6 flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 max-w-[620px]">
            <span className="text-[11px] uppercase tracking-widest text-[#2997ff] font-bold mb-3 block">Engineering Perfection</span>
            <h2 className="font-sans text-4xl md:text-5xl font-semibold tracking-tight mb-6">
              A New Standard in Optical Clarity.
            </h2>
            <p className="font-sans text-lg text-ink-muted mb-8 leading-relaxed font-light">
              Every Lumina lens is hand-calibrated to ensure edge-to-edge sharpness and zero chromatic aberration. Experience the world as it was meant to be seen, captured with state-of-the-art precision.
            </p>
            <button 
              onClick={() => onNavigate('configure')}
              className="bg-white text-black px-8 py-3.5 rounded-full font-semibold hover:bg-surface-bright active-scale transition-all hover:bg-opacity-95 cursor-pointer"
            >
              Explore the Studio
            </button>
          </div>
          <div className="flex-1 w-full max-w-[680px]">
            <div className="rounded-xl overflow-hidden shadow-2xl border border-white/10 group">
              <img
                alt="Studio Environment"
                className="w-full h-auto object-cover transform group-hover:scale-[1.02] transition-transform duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCanPFPJ7842dfSjOPduDSizeNtVMXQDsWSo7nmWyjAipEuvGZowGAwPCnVJnG17AI97uZmSYeiwJaGqnfXRmx-hUjY8OcoO32K48xl76KAy3i_HUS2zyhDD3ePDAp8nBqcG8jmjejHBXc77ztvSpY34Y5fkLKLuKxAFHa8cz4ww76GyN-rUIGRkx3zU4Pbbn0r7_zu6mYHK1QDxfD-Z7ff4rJFVjo5hAszWIpKb8BZtn5dOJW_gRaUSCogmBHK-x7Ja4WAl_w5Gg"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
