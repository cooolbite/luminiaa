"use client";

import React, { useState } from 'react';
import { ViewType, CartItem, Product, User } from './types';
import { initialCart, collectionsProducts } from './data';
import HomeView from './components/HomeView';
import CollectionsView from './components/CollectionsView';
import ConfigureView from './components/ConfigureView';
import BagView from './components/BagView';
import AdminView from './components/AdminView';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [cart, setCart] = useState<CartItem[]>(initialCart);

  // Stateful catalogs lifted for real-time CRUD propagation
  const [products, setProducts] = useState<Product[]>(collectionsProducts);
  const [users, setUsers] = useState<User[]>([
    { id: 'usr-1', name: 'Master Admin', email: 'admin@lumina.io', role: 'Admin', status: 'Active', dateAdded: '2026-01-15' },
    { id: 'usr-2', name: 'Christopher Nolan', email: 'nolan@imax.com', role: 'Editor', status: 'Active', dateAdded: '2026-03-22' },
    { id: 'usr-3', name: 'Jane Doe', email: 'jane@gmail.com', role: 'Customer', status: 'Active', dateAdded: '2026-05-10' },
    { id: 'usr-4', name: 'John Smith', email: 'john@yahoo.com', role: 'Customer', status: 'Suspended', dateAdded: '2026-06-01' },
  ]);

  // States for interactive overlay drawers (Specs, Design, Studio, Archive)
  const [activeModal, setActiveModal] = useState<'specs' | 'design' | 'studio' | 'archive' | null>(null);

  // Product state actions
  const handleAddProduct = (newProduct: Omit<Product, 'id'>) => {
    setProducts((prev) => [
      {
        ...newProduct,
        id: `custom-prod-${Date.now()}`
      },
      ...prev
    ]);
  };

  const handleEditProduct = (updatedProduct: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p)));
  };

  const handleDeleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  // User state actions
  const handleAddUser = (newUser: Omit<User, 'id' | 'dateAdded'>) => {
    setUsers((prev) => [
      {
        ...newUser,
        id: `user-id-${Date.now()}`,
        dateAdded: new Date().toISOString().split('T')[0]
      },
      ...prev
    ]);
  };

  const handleEditUser = (updatedUser: User) => {
    setUsers((prev) => prev.map((u) => (u.id === updatedUser.id ? updatedUser : u)));
  };

  const handleDeleteUser = (id: string) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  const handleToggleUserStatus = (id: string) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, status: u.status === 'Active' ? 'Suspended' : 'Active' } : u))
    );
  };

  // Cart helper actions
  const handleAddToBag = (item: CartItem) => {
    setCart((prevCart) => {
      // Check if item with matching name and options already exists
      const existingIdx = prevCart.findIndex(
        (c) => 
          c.name === item.name && 
          JSON.stringify(c.options) === JSON.stringify(item.options)
      );

      if (existingIdx > -1) {
        const updated = [...prevCart];
        updated[existingIdx].quantity += item.quantity;
        return updated;
      }
      return [item, ...prevCart];
    });
  };

  const handleUpdateQuantity = (id: string, quantity: number) => {
    setCart((prevCart) =>
      prevCart.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const handleRemoveItem = (id: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Sum of total items in shopping bag
  const totalCartQty = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Safe navigation scroll helper
  const navigateTo = (view: ViewType) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-surface-background text-on-surface font-sans selection:bg-primary-fixed selection:text-[#001b3e] flex flex-col justify-between">
      
      {/* 1. MAIN HEADER NAVIGATION BAR */}
      <nav id="lumina-main-nav" className="sticky top-0 z-[100] bg-[#1a1c1c] text-white border-b border-[#2d2d2f]/70 py-3.5 px-6 md:px-12 backdrop-blur-md bg-opacity-95">
        <div className="max-w-[1440px] mx-auto flex justify-between items-center">
          
          {/* Logo */}
          <button 
            onClick={() => navigateTo('home')}
            className="font-sans text-xl md:text-2xl font-black tracking-[0.25em] md:tracking-[0.35em] text-white hover:text-primary-on-dark transition-colors cursor-pointer capitalize flex items-center gap-1.5 focus:outline-none"
          >
            LUMINA
            <span className="h-1.5 w-1.5 rounded-full bg-[#2997ff] block"></span>
          </button>

          {/* Nav Links links */}
          <div className="hidden md:flex items-center space-x-10 text-xs font-semibold uppercase tracking-widest text-ink-muted">
            <button 
              onClick={() => navigateTo('collections')}
              className={`hover:text-white transition-colors cursor-pointer ${currentView === 'collections' ? 'text-white underline' : 'text-gray-400'}`}
            >
              Collections
            </button>
            <button 
              onClick={() => navigateTo('admin')}
              className={`hover:text-white transition-colors cursor-pointer ${currentView === 'admin' ? 'text-red-400 font-bold underline' : 'text-gray-400'}`}
            >
              Admin Panel
            </button>
            <button 
              onClick={() => setActiveModal('studio')}
              className="hover:text-white transition-colors cursor-pointer text-gray-400"
            >
              Exhibitions
            </button>
            <button 
              onClick={() => setActiveModal('studio')}
              className="hover:text-white transition-colors cursor-pointer text-gray-400"
            >
              Studio
            </button>
            <button 
              onClick={() => setActiveModal('archive')}
              className="hover:text-white transition-colors cursor-pointer text-gray-400"
            >
              Archive
            </button>
          </div>

          {/* Right hand action widgets */}
          <div className="flex items-center gap-4 md:gap-6">
            
            {/* Shopping Bag Icon with responsive badge */}
            <button 
              onClick={() => navigateTo('bag')}
              className="relative p-2.5 rounded-full hover:bg-neutral-800 transition-colors flex items-center justify-center cursor-pointer text-white focus:outline-none"
              title="View Shopping Bag"
            >
              <span className="material-symbols-outlined text-[23px]">shopping_bag</span>
              {totalCartQty > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#2997ff] text-white text-[10px] font-mono font-bold h-5 w-5 rounded-full flex items-center justify-center shadow-lg border border-[#1a1c1c] animate-pulse">
                  {totalCartQty}
                </span>
              )}
            </button>

            {/* Quick action button */}
            <button 
              onClick={() => navigateTo('configure')}
              className="bg-[#004e9f] hover:bg-primary-focus text-white px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer hover:shadow-lg focus:outline-none active-scale"
            >
              Shop Now
            </button>

          </div>
        </div>
      </nav>

      {/* 2. SECONDARY SUB-NAVSTICKY HEADLINE BAR */}
      {(currentView === 'home' || currentView === 'collections' || currentView === 'configure') && (
        <header id="lumina-sub-nav" className="sticky top-[56px] z-[90] bg-[#ffffff]/85 text-black border-b border-hairline py-3 px-6 md:px-12 backdrop-blur-md">
          <div className="max-w-[1440px] mx-auto flex justify-between items-center gap-4">
            
            {/* Title series identifier */}
            <div className="flex items-center gap-3">
              <span className="font-sans text-sm md:text-base font-semibold tracking-tight text-[#1a1c1c]">
                Series One Collection
              </span>
              <span className="hidden sm:inline bg-neutral-100 text-[10px] text-zinc-500 px-2 py-0.5 rounded border border-neutral-200 uppercase font-mono font-bold">
                Ecosystem
              </span>
            </div>

            {/* Sub Nav Links */}
            <div className="flex items-center space-x-4 md:space-x-8 text-[11px] md:text-xs font-semibold text-zinc-500">
              <button 
                onClick={() => navigateTo('home')}
                className={`hover:text-black transition-colors cursor-pointer ${currentView === 'home' ? 'text-black font-bold' : ''}`}
              >
                Overview
              </button>
              <button 
                onClick={() => setActiveModal('specs')}
                className="hover:text-black transition-colors cursor-pointer"
              >
                Specs
              </button>
              <button 
                onClick={() => setActiveModal('design')}
                className="hover:text-black transition-colors cursor-pointer"
              >
                Design
              </button>
              <button 
                onClick={() => navigateTo('configure')}
                className={`hover:text-black transition-colors cursor-pointer ${currentView === 'configure' ? 'text-black font-bold' : ''}`}
              >
                Configure
              </button>
              
              {/* Secondary CTA buy bubble */}
              <button
                onClick={() => navigateTo('configure')}
                className="bg-[#1a1c1c] text-white hover:bg-black px-4 py-1.5 rounded-full text-[10px] uppercase tracking-wider font-bold transition-all cursor-pointer active-scale"
              >
                Buy
              </button>
            </div>

          </div>
        </header>
      )}

      {/* 3. DYNAMIC MAIN PORT PANEL */}
      <main className="flex-grow">
        {currentView === 'home' && (
          <HomeView onNavigate={navigateTo} />
        )}
        {currentView === 'collections' && (
          <CollectionsView onNavigate={navigateTo} onAddToBag={handleAddToBag} products={products} />
        )}
        {currentView === 'configure' && (
          <ConfigureView onNavigate={navigateTo} onAddToBag={handleAddToBag} />
        )}
        {currentView === 'bag' && (
          <BagView 
            cart={cart}
            onNavigate={navigateTo}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
          />
        )}
        {currentView === 'admin' && (
          <AdminView
            products={products}
            users={users}
            onAddProduct={handleAddProduct}
            onEditProduct={handleEditProduct}
            onDeleteProduct={handleDeleteProduct}
            onAddUser={handleAddUser}
            onEditUser={handleEditUser}
            onDeleteUser={handleDeleteUser}
            onToggleUserStatus={handleToggleUserStatus}
          />
        )}
      </main>

      {/* 4. MAIN CORPORATE MINIMAL FOOTER */}
      <footer id="lumina-footer" className="bg-[#1a1c1c] text-white border-t border-white/10 py-16 px-6 md:px-12 mt-12">
        <div className="max-w-[1440px] mx-auto">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-white/10 text-xs">
            
            <div className="space-y-4">
              <div className="font-sans text-lg font-black tracking-widest text-[#2997ff] uppercase">LUMINA</div>
              <p className="text-ink-muted leading-relaxed font-light">
                Crafting exceptional imaging setups and cinematic glass to redefine human creative workflows. Handcrafted and calibrated and prepared.
              </p>
            </div>

            <div className="space-y-3">
              <h5 className="font-semibold uppercase tracking-widest text-white">Ecosystem</h5>
              <ul className="space-y-2 text-ink-muted">
                <li><button onClick={() => navigateTo('configure')} className="hover:text-white hover:underline transition-all">Lumina Series One</button></li>
                <li><button onClick={() => navigateTo('collections')} className="hover:text-white hover:underline transition-all">Precision f/1.2 prime series</button></li>
                <li><button onClick={() => navigateTo('collections')} className="hover:text-white hover:underline transition-all">Carbon Air Stand setups</button></li>
                <li><button onClick={() => navigateTo('collections')} className="hover:text-white hover:underline transition-all">Smart flash units</button></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h5 className="font-semibold uppercase tracking-widest text-white">Craft & Specs</h5>
              <ul className="space-y-2 text-ink-muted">
                <li><button onClick={() => setActiveModal('specs')} className="hover:text-white hover:underline transition-all">Optic calibrate methods</button></li>
                <li><button onClick={() => setActiveModal('design')} className="hover:text-white hover:underline transition-all">Titanium black forging</button></li>
                <li><button onClick={() => setActiveModal('studio')} className="hover:text-white hover:underline transition-all">Nomad Studio sequence</button></li>
                <li><button onClick={() => setActiveModal('archive')} className="hover:text-white hover:underline transition-all">Historic digital registry</button></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h5 className="font-semibold uppercase tracking-widest text-white font-mono">THAI LOCALIZATION</h5>
              <p className="text-ink-muted font-light leading-relaxed">
                ออกแบบมาเพื่อคุณภาพระดับพรีเมียม สัมผัสความแม่นยำของกล้องและเลนส์ซีรีย์มืออาชีพ LUMINA
              </p>
              <div className="text-[#2997ff] text-xs font-semibold flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">local_shipping</span>
                จัดส่งด่วนฟรี ทุกคำสั่งซื้อ
              </div>
            </div>

          </div>

          <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] text-ink-muted">
            <p>© 2026 LUMINA Technologies, Inc. All rights reserved.</p>
            <div className="flex space-x-6">
              <a href="#privacy" className="hover:text-white underline">Privacy Policy</a>
              <a href="#terms" className="hover:text-white underline">Terms of Purchase</a>
              <a href="#design" className="hover:text-white underline">Aesthetic Specifications</a>
            </div>
          </div>

        </div>
      </footer>

      {/* 5. INTERACTIVE COMPREHENSIVE FLOATING MODAL SLIDEOVERS */}
      
      {/* 5.1 PRECISE CAMERA SPECS MODAL */}
      {activeModal === 'specs' && (
        <div className="fixed inset-0 z-[160] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white text-black rounded-2xl w-full max-w-[700px] p-8 max-h-[85vh] overflow-y-auto shadow-2xl relative border border-hairline animate-scale-up">
            <button 
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-black transition-colors p-2 rounded-full hover:bg-zinc-100 cursor-pointer focus:outline-none"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            
            <div className="pr-4">
              <span className="text-[11px] uppercase tracking-widest text-[#004e9f] font-bold mb-1 block">Engineering Specs</span>
              <h3 className="font-sans text-2xl md:text-3xl font-semibold tracking-tight text-[#1a1c1c] mb-6">
                Technical Blueprint Specs
              </h3>

              <div className="space-y-6">
                <div className="border border-hairline rounded-xl overflow-hidden text-xs">
                  <div className="grid grid-cols-2 bg-zinc-50 p-3 border-b border-hairline font-semibold text-[#1a1c1c]">
                    <span>Attribute</span>
                    <span>Specifications Value</span>
                  </div>
                  <div className="divide-y divide-hairline">
                    <div className="grid grid-cols-2 p-3 font-light">
                      <span className="font-medium">Sensor Architecture</span>
                      <span className="font-mono text-zinc-600">62.5 Megapixel Full-Frame Back-Illuminated CMOS</span>
                    </div>
                    <div className="grid grid-cols-2 p-3 font-light">
                      <span className="font-medium">Active ISO Boundaries</span>
                      <span className="font-mono text-zinc-600">ISO 64 – 51,200 (Extendable down to 32)</span>
                    </div>
                    <div className="grid grid-cols-2 p-3 font-light">
                      <span className="font-medium">Autofocus Logic</span>
                      <span className="font-mono text-zinc-600">Cognitive AI Tracking with 759 contrast-points</span>
                    </div>
                    <div className="grid grid-cols-2 p-3 font-light">
                      <span className="font-medium">Shutter Endurance</span>
                      <span className="font-mono text-zinc-600">1/16,000s Mechanical | 1/32,000s Cinematic Electronic</span>
                    </div>
                    <div className="grid grid-cols-2 p-3 font-light">
                      <span className="font-medium">Cinematic Bitrate</span>
                      <span className="font-mono text-zinc-600">8K Recording up to 60fps on RAW 10-bit color buffers</span>
                    </div>
                    <div className="grid grid-cols-2 p-3 font-light">
                      <span className="font-medium">Physical Matrix Chassis</span>
                      <span className="font-mono text-zinc-600">Monolithic Magnesium alloy, weathershield gaskets</span>
                    </div>
                  </div>
                </div>

                <div className="bg-primary-fixed/30 rounded-xl p-4 border border-outline-variant text-[11px] leading-relaxed text-on-primary-fixed-variant">
                  <strong>*Note on precision:</strong> Every Series One optical housing has undergone continuous verification against absolute zero aberration margins inside our optical laboratories.
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-hairline flex justify-end">
                <button 
                  onClick={() => {
                    setActiveModal(null);
                    navigateTo('configure');
                  }}
                  className="bg-[#004e9f] hover:bg-primary-focus text-white font-semibold px-6 py-2.5 rounded-full text-xs uppercase tracking-wider cursor-pointer active-scale"
                >
                  Configure Series One
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5.2 MATERIAL AND CRAFT DESIGN MODAL */}
      {activeModal === 'design' && (
        <div className="fixed inset-0 z-[160] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-[#1c1c1e] text-white rounded-2xl w-full max-w-[650px] p-8 max-h-[85vh] overflow-y-auto shadow-2xl relative border border-white/10 animate-scale-up">
            <button 
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors p-2 rounded-full hover:bg-zinc-800 cursor-pointer focus:outline-none"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            
            <div className="pr-2">
              <span className="text-[11px] uppercase tracking-widest text-[#2997ff] font-bold mb-1 block">Aesthetic Forging</span>
              <h3 className="font-sans text-2xl md:text-3xl font-semibold tracking-tight mb-4">
                Titanium and Leather Forge
              </h3>
              
              <p className="text-sm text-on-tertiary-container leading-relaxed mb-6 font-light">
                Our materials are formulated, not just sourced. The Series One chassis uses high-strength monolithic cold-forged Titanium Grade 5 structures, enveloped by hand-calibrated full-grain water-treated leather wraps.
              </p>

              <div className="grid grid-cols-2 gap-4 text-xs font-light">
                <div className="border border-white/10 p-4 rounded-xl bg-neutral-900">
                  <p className="font-semibold text-white uppercase text-[10px] tracking-wider mb-2">Grade 5 Monolithic Titanium</p>
                  <p className="text-zinc-400">Extreme thermal resistance and structural shock mitigation, resulting in high rigidity under critical production fields.</p>
                </div>
                <div className="border border-white/10 p-4 rounded-xl bg-neutral-900">
                  <p className="font-semibold text-white uppercase text-[10px] tracking-wider mb-2">Aero-Seal Weather Defense</p>
                  <p className="text-zinc-400">Integrated micro-porous perimeter gaskets that repel dust sand and high humidity environments seamlessly.</p>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-white/10 flex justify-end">
                <button 
                  onClick={() => setActiveModal(null)}
                  className="bg-white text-zinc-950 font-semibold px-6 py-2.5 rounded-full text-xs uppercase tracking-wider cursor-pointer active-scale"
                >
                  Close Design spec
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5.3 DIGITAL NOMAD STUDIO LOCATIONS MODAL */}
      {activeModal === 'studio' && (
        <div className="fixed inset-0 z-[160] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white text-black rounded-2xl w-full max-w-[750px] p-8 max-h-[85vh] overflow-y-auto shadow-2xl relative border border-hairline animate-scale-up">
            <button 
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-black transition-colors p-2 rounded-full hover:bg-zinc-100 cursor-pointer focus:outline-none"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            
            <div>
              <span className="text-[11px] uppercase tracking-widest text-[#004e9f] font-bold mb-1 block">Global Network</span>
              <h3 className="font-sans text-2xl md:text-3xl font-semibold tracking-tight text-[#1a1c1c] mb-6">
                LUMINA Global Studios & Exhibitions
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-zinc-500 font-light">
                <div className="p-4 rounded-xl bg-zinc-50 border border-hairline">
                  <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-500 mr-2"></span>
                  <span className="font-semibold text-[#1a1c1c] text-sm block mt-1 mb-2">Tokyo Ginza Studio</span>
                  <p className="mb-2">5-Chome Ginza, Chuo-ku, Tokyo, Japan</p>
                  <p className="font-mono text-[10px]">Open • Closes 20:00 JST</p>
                </div>

                <div className="p-4 rounded-xl bg-zinc-50 border border-hairline">
                  <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-500 mr-2"></span>
                  <span className="font-semibold text-[#1a1c1c] text-sm block mt-1 mb-2">Copenhagen Studio</span>
                  <p className="mb-2">Strøget, Copenhagen K, Denmark</p>
                  <p className="font-mono text-[10px]">Open • Closes 18:00 CET</p>
                </div>

                <div className="p-4 rounded-xl bg-zinc-50 border border-hairline">
                  <span className="inline-block h-2.5 w-2.5 rounded-full bg-amber-500 mr-2"></span>
                  <span className="font-semibold text-[#1a1c1c] text-sm block mt-1 mb-2">New York Soho Hub</span>
                  <p className="mb-2">Greene Street, Manhattan, NY, USA</p>
                  <p className="font-mono text-[10px]">Exhibition Underway • Opens 10:00 EST</p>
                </div>
              </div>

              <div className="bg-[#f0f1f1] rounded-xl p-4 mt-6 text-xs text-neutral-600 leading-relaxed font-light flex items-center gap-3">
                <span className="material-symbols-outlined text-[#004e9f]">info</span>
                <p>
                  Exhibition prints captured strictly with Lumina Series One platforms are showcased monthly. Contact local studios to arrange custom optical testing setups.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5.4 ECOSYSTEM DIGITAL ARCHIVES MODAL */}
      {activeModal === 'archive' && (
        <div className="fixed inset-0 z-[160] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white text-black rounded-2xl w-full max-w-[620px] p-8 max-h-[85vh] overflow-y-auto shadow-2xl relative border border-hairline animate-scale-up">
            <button 
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-black transition-colors p-2 rounded-full hover:bg-zinc-100 cursor-pointer focus:outline-none"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            
            <div>
              <span className="text-[11px] uppercase tracking-widest text-[#004e9f] font-bold mb-1 block">Digital Vault</span>
              <h3 className="font-sans text-2xl md:text-3xl font-semibold tracking-tight text-[#1a1c1c] mb-4">
                Historic Firmware & Archives
              </h3>
              
              <p className="text-sm text-zinc-500 mb-6 leading-relaxed font-light">
                Access verified cinematic lookup tables (LUTs), historical product development diagrams, and calibration logs for older legacy architectural cameras.
              </p>

              <div className="space-y-3">
                <a href="#firmware" className="flex justify-between items-center bg-zinc-50 hover:bg-zinc-100 transition-colors p-4 rounded-xl border border-hairline text-xs font-medium">
                  <span className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#004e9f]">download</span>
                    Series One Firmware Package v1.82 (RAW HDR Enhancements)
                  </span>
                  <span className="font-mono text-zinc-400">1.8 GB</span>
                </a>

                <a href="#luts" className="flex justify-between items-center bg-zinc-50 hover:bg-zinc-100 transition-colors p-4 rounded-xl border border-hairline text-xs font-medium">
                  <span className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#004e9f]">download</span>
                    Lumina Color Calibration Lookup LUT Profiles (Rec.2020)
                  </span>
                  <span className="font-mono text-zinc-400">220 MB</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
