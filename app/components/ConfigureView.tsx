"use client";

import React, { useState, useRef } from 'react';
import { CartItem } from '../types';

interface ConfigureViewProps {
  onNavigate: (view: 'home' | 'collections' | 'configure' | 'bag') => void;
  onAddToBag: (item: CartItem) => void;
}

export default function ConfigureView({ onNavigate, onAddToBag }: ConfigureViewProps) {
  // Configurator Options
  const [selectedFinish, setSelectedFinish] = useState<'Titanium Black' | 'Arctic Silver' | 'Solar Gold'>('Titanium Black');
  const [selectedStorage, setSelectedStorage] = useState<'256GB' | '512GB' | '1TB'>('256GB');
  const [selectedCare, setSelectedCare] = useState<'2 Years' | 'None'>('None');

  // Mouse tilt effect reference
  const containerRef = useRef<HTMLDivElement>(null);
  const [tiltStyle, setTiltStyle] = useState<React.CSSProperties>({});

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left; // x position within element
    const y = e.clientY - rect.top;  // y position within element
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Tilt angle calculations (max 12 degrees)
    const rotateY = ((x - centerX) / centerX) * 12;
    const rotateX = -((y - centerY) / centerY) * 12;

    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`,
      transition: 'transform 0.1s ease-out'
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      transition: 'transform 0.5s ease-out'
    });
  };

  // Base price is $1,299 (from configure screen illustration)
  const basePrice = 1299;
  
  // Storage additional pricing: 512GB is +$200, 1TB is +$500
  const storageAddition = selectedStorage === '512GB' ? 200 : selectedStorage === '1TB' ? 500 : 0;
  
  // Care+ additional pricing: 2 Years is +$199
  const careAddition = selectedCare === '2 Years' ? 199 : 0;

  const totalCost = basePrice + storageAddition + careAddition;
  const monthlyCost = (totalCost / 12).toFixed(2);

  // Filter effect mapping based on selected finish
  const getFilterClass = () => {
    switch (selectedFinish) {
      case 'Arctic Silver':
        return 'brightness-125 contrast-90 saturate-50';
      case 'Solar Gold':
        return 'sepia saturate-150 hue-rotate-[15deg] brightness-105';
      case 'Titanium Black':
      default:
        return 'brightness-100 contrast-100';
    }
  };

  const handleAddToBag = () => {
    const itemToAdd: CartItem = {
      id: `lumina-series-one-custom-${Date.now()}`,
      name: `Lumina Series One (Custom)`,
      price: totalCost,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBpHMdnaMngu_9tARw-8MSZjPQOXRAvPm_FzVzVfLzVw1dii1RaXYOcPsOOPB5V5wVrYiNomr6WRJvV59AEAzW9j-SKgYopvItFicooZHNOoONhPl_tcxSvMvttKoBrzLYi7091VFOOtzomLWU476LYR_RADrAwFS-I3r6TVEpdXXscoUUEDDHPxEvPstskzy_G8hHb73ApB5oGk3ORKkfx3f2M4Vxyd-zMbMHdaJji8dGsg0vaoHALUVvoLkOfl7YUER3T-Wggy7_A',
      options: {
        finish: selectedFinish,
        storage: selectedStorage,
        care: selectedCare === '2 Years' ? 'Lumina Care+ 2 Years' : 'Standard Warranty'
      },
      quantity: 1
    };

    onAddToBag(itemToAdd);
    onNavigate('bag');
  };

  return (
    <div className="bg-surface text-on-surface min-h-[90vh] pb-32">
      {/* Configure Main Workspace */}
      <div className="max-w-[1440px] mx-auto px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Interactive Left Column Showcase: Camera Angle viewport */}
          <div className="lg:col-span-7 flex flex-col items-center">
            <div 
              ref={containerRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={tiltStyle}
              className="w-full aspect-video md:aspect-[4/3] bg-white border border-hairline rounded-2xl flex items-center justify-center p-8 md:p-16 relative overflow-hidden product-shadow cursor-grab select-none"
            >
              <div className="absolute top-4 left-6 text-xs text-ink-muted flex items-center gap-2">
                <span className="animate-ping rounded-full h-2 w-2 bg-[#2997ff]"></span>
                <span>Interactive 360° perspective | Move mouse to rotate camera</span>
              </div>

              {/* Status Spec bullet */}
              <div className="absolute top-4 right-6 bg-[#272729] text-white text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-full select-none">
                {selectedFinish}
              </div>

              <img
                alt="Lumina Series One Customizer View"
                className={`w-full max-w-[500px] h-auto object-contain select-none pointer-events-none transition-all duration-300 ${getFilterClass()}`}
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBpHMdnaMngu_9tARw-8MSZjPQOXRAvPm_FzVzVfLzVw1dii1RaXYOcPsOOPB5V5wVrYiNomr6WRJvV59AEAzW9j-SKgYopvItFicooZHNOoONhPl_tcxSvMvttKoBrzLYi7091VFOOtzomLWU476LYR_RADrAwFS-I3r6TVEpdXXscoUUEDDHPxEvPstskzy_G8hHb73ApB5oGk3ORKkfx3f2M4Vxyd-zMbMHdaJji8dGsg0vaoHALUVvoLkOfl7YUER3T-Wggy7_A"
              />
            </div>
            
            <p className="mt-4 text-xs text-ink-muted text-center leading-relaxed">
              *Disclaimer: Shown configuration is a mock prototype render. Optical characteristics remain unmodified between aesthetic varieties.
            </p>
          </div>

          {/* Configuration Parameters Panel Right Column */}
          <div className="lg:col-span-5 flex flex-col space-y-10">
            <div>
              <span className="text-[11px] uppercase tracking-widest text-[#004e9f] font-bold mb-2 block">Configure</span>
              <h2 className="font-sans text-3xl md:text-4xl font-semibold tracking-tight text-[#1a1c1c] mb-2">
                Lumina Series One
              </h2>
              <p className="text-sm text-ink-muted font-light">
                Choose custom attributes to fit your production workspace sequence.
              </p>
            </div>

            {/* Option Segment: Finish */}
            <div>
              <h3 className="font-semibold text-xs uppercase tracking-widest text-ink-muted mb-4 flex items-center justify-between">
                <span>1. Choose Finish</span>
                <span className="text-on-surface font-sans capitalize font-semibold normal-case tracking-normal">{selectedFinish}</span>
              </h3>
              <div className="grid grid-cols-3 gap-3">
                <button
                  onClick={() => setSelectedFinish('Titanium Black')}
                  className={`border p-4 rounded-xl text-left transition-all ${
                    selectedFinish === 'Titanium Black'
                      ? 'border-[#004e9f] bg-primary-fixed/30 ring-1 ring-[#004e9f]'
                      : 'border-hairline hover:bg-surface-pearl hover:border-outline'
                  }`}
                >
                  <div className="h-5 w-5 rounded-full bg-[#1c1c1e] border border-hairline mb-2 shadow-inner"></div>
                  <p className="font-semibold text-xs">Titanium Black</p>
                  <p className="text-[10px] text-ink-muted mt-0.5">Standard</p>
                </button>

                <button
                  onClick={() => setSelectedFinish('Arctic Silver')}
                  className={`border p-4 rounded-xl text-left transition-all ${
                    selectedFinish === 'Arctic Silver'
                      ? 'border-[#004e9f] bg-[#004e9f]/5 ring-1 ring-[#004e9f]'
                      : 'border-hairline hover:bg-surface-pearl hover:border-outline'
                  }`}
                >
                  <div className="h-5 w-5 rounded-full bg-[#e3e3e3] border border-hairline mb-2 shadow-inner"></div>
                  <p className="font-semibold text-xs">Arctic Silver</p>
                  <p className="text-[10px] text-ink-muted mt-0.5">Professional</p>
                </button>

                <button
                  onClick={() => setSelectedFinish('Solar Gold')}
                  className={`border p-4 rounded-xl text-left transition-all ${
                    selectedFinish === 'Solar Gold'
                      ? 'border-[#004e9f] bg-[#004e9f]/5 ring-1 ring-[#004e9f]'
                      : 'border-hairline hover:bg-surface-pearl hover:border-outline'
                  }`}
                >
                  <div className="h-5 w-5 rounded-full bg-[#eacc90] border border-hairline mb-2 shadow-inner"></div>
                  <p className="font-semibold text-xs">Solar Gold</p>
                  <p className="text-[10px] text-ink-muted mt-0.5">Specialized Edition</p>
                </button>
              </div>
            </div>

            {/* Option Segment: Storage capacity */}
            <div>
              <h3 className="font-semibold text-xs uppercase tracking-widest text-ink-muted mb-4 flex items-center justify-between">
                <span>2. Memory Capacity</span>
                <span className="text-[#1a1c1c] font-semibold">{selectedStorage}</span>
              </h3>
              <div className="space-y-3">
                <button
                  onClick={() => setSelectedStorage('256GB')}
                  className={`w-full border p-4 rounded-xl text-left flex justify-between items-center transition-all ${
                    selectedStorage === '256GB'
                      ? 'border-[#004e9f] bg-[#004e9f]/5 ring-1 ring-[#004e9f]'
                      : 'border-hairline hover:bg-surface-pearl hover:border-outline'
                  }`}
                >
                  <div>
                    <p className="font-semibold text-sm">256GB Cinematic Storage</p>
                    <p className="text-xs text-ink-muted mt-0.5">Recommended for high fidelity photography.</p>
                  </div>
                  <span className="font-mono text-xs font-semibold text-ink-muted">Included</span>
                </button>

                <button
                  onClick={() => setSelectedStorage('512GB')}
                  className={`w-full border p-4 rounded-xl text-left flex justify-between items-center transition-all ${
                    selectedStorage === '512GB'
                      ? 'border-[#004e9f] bg-[#004e9f]/5 ring-1 ring-[#004e9f]'
                      : 'border-hairline hover:bg-surface-pearl hover:border-outline'
                  }`}
                >
                  <div>
                    <p className="font-semibold text-sm">512GB Cinematic Storage</p>
                    <p className="text-xs text-ink-muted mt-0.5">Engineered for 8K video capture buffers.</p>
                  </div>
                  <span className="font-mono text-xs font-semibold text-primary">+$200.00</span>
                </button>

                <button
                  onClick={() => setSelectedStorage('1TB')}
                  className={`w-full border p-4 rounded-xl text-left flex justify-between items-center transition-all ${
                    selectedStorage === '1TB'
                      ? 'border-[#004e9f] bg-[#004e9f]/5 ring-1 ring-[#004e9f]'
                      : 'border-hairline hover:bg-surface-pearl hover:border-outline'
                  }`}
                >
                  <div>
                    <p className="font-semibold text-sm">1TB Cinematic Storage</p>
                    <p className="text-xs text-ink-muted mt-0.5">Maximum endurance for heavy workflows.</p>
                  </div>
                  <span className="font-mono text-xs font-semibold text-primary">+$500.00</span>
                </button>
              </div>
            </div>

            {/* Option Segment: Lumina Care+ */}
            <div>
              <h3 className="font-semibold text-xs uppercase tracking-widest text-ink-muted mb-4 flex items-center justify-between">
                <span>3. Lumina Care+ Coverage</span>
                <span className="text-[#1a1c1c] font-semibold">{selectedCare === '2 Years' ? 'Protected' : 'None'}</span>
              </h3>
              <div className="space-y-3">
                <button
                  onClick={() => setSelectedCare('2 Years')}
                  className={`w-full border p-4 rounded-xl text-left flex justify-between items-center transition-all ${
                    selectedCare === '2 Years'
                      ? 'border-[#004e9f] bg-[#004e9f]/5 ring-1 ring-[#004e9f]'
                      : 'border-hairline hover:bg-surface-pearl hover:border-outline'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-[#ba1a1a] mt-0.5">security</span>
                    <div>
                      <p className="font-semibold text-sm">2 Years Integrated Protection</p>
                      <p className="text-xs text-ink-muted mt-0.5">Covers accidental drops, lens degradation and sensor service.</p>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-semibold text-primary">+$199.00</span>
                </button>

                <button
                  onClick={() => setSelectedCare('None')}
                  className={`w-full border p-4 rounded-xl text-left flex justify-between items-center transition-all ${
                    selectedCare === 'None'
                      ? 'border-[#004e9f] bg-[#004e9f]/5 ring-1 ring-[#004e9f]'
                      : 'border-hairline hover:bg-surface-pearl hover:border-outline'
                  }`}
                >
                  <div className="flex items-start gap-4 pl-1">
                    <div className="h-5 w-5 flex items-center justify-center">
                      <span className="text-gray-400 text-sm">●</span>
                    </div>
                    <div>
                      <p className="font-semibold text-sm">No Coverage Addition</p>
                      <p className="text-xs text-ink-muted mt-0.5">Includes standard 1-year material defect warranty.</p>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-semibold text-ink-muted">Included</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Floating Persistant Bottom Sticky Configurator Bar */}
      <footer className="fixed bottom-0 left-0 right-0 z-[110] bg-white border-t border-hairline py-4 px-6 md:px-12 flex justify-between items-center shadow-xl backdrop-blur-md bg-opacity-95">
        <div className="max-w-[1440px] w-full mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Summary and estimated price parameters */}
          <div>
            <div className="flex items-baseline gap-2.5">
              <span className="font-sans text-2xl font-semibold tracking-tight text-[#1a1c1c]">
                Total Est. ${totalCost.toLocaleString()}.00
              </span>
              <span className="text-xs text-ink-muted">
                or ${monthlyCost}/mo. for 12 mos.*
              </span>
            </div>
            <p className="text-xs text-ink-muted mt-0.5 font-light">
              Lumina Series One — <span className="text-on-surface font-semibold">{selectedFinish}</span>, {selectedStorage} Storage{selectedCare === '2 Years' ? ', 2 Years Protection' : ''}
            </p>
          </div>

          {/* Action pills buttons */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => onNavigate('collections')}
              className="px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider text-ink-muted hover:bg-surface-bright active-scale transition-all border border-hairline cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={handleAddToBag}
              className="bg-[#004e9f] hover:bg-primary-focus text-white px-8 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider active-scale transition-all cursor-pointer inline-flex items-center gap-2"
            >
              Add to Bag
              <span className="material-symbols-outlined text-[16px]">shopping_bag</span>
            </button>
          </div>

        </div>
      </footer>
    </div>
  );
}
