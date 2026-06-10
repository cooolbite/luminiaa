"use client";

import React from 'react';

interface HomeViewProps {
  onNavigate: (view: 'home' | 'collections' | 'configure' | 'bag') => void;
}

export default function HomeView({ onNavigate }: HomeViewProps) {
  return (
    <div className="bg-surface-background text-on-surface antialiased overflow-x-hidden">
      {/* Hero: Series One (White/Parchment Surface) */}
      <section className="relative min-h-[85vh] flex flex-col items-center justify-center text-center bg-[#fafafc] pt-24 pb-16 px-6 transition-all duration-700">
        <div className="z-10 max-w-[980px] mx-auto">
          <span className="text-[12px] uppercase tracking-widest text-primary font-bold mb-3 block">Featured Release</span>
          <h2 className="font-sans text-5xl md:text-7xl font-semibold tracking-tighter text-[#1d1d1f] mb-3 select-none">
            Series One
          </h2>
          <p className="font-sans text-lg md:text-2xl text-on-surface-variant font-light max-w-[600px] mx-auto mb-8 leading-snug">
            The definitive instrument for the digital medium.
          </p>
          <div className="flex space-x-8 justify-center">
            <button
              onClick={() => onNavigate('collections')}
              className="text-primary-focus font-semibold hover:underline flex items-center group cursor-pointer transition-all active-scale"
            >
              Learn more 
              <span className="material-symbols-outlined text-[18px] ml-1 group-hover:translate-x-1 transition-transform">
                chevron_right
              </span>
            </button>
            <button
              onClick={() => onNavigate('configure')}
              className="text-primary-focus font-semibold hover:underline flex items-center group cursor-pointer transition-all active-scale"
            >
              Buy 
              <span className="material-symbols-outlined text-[18px] ml-1 group-hover:translate-x-1 transition-transform">
                chevron_right
              </span>
            </button>
          </div>
        </div>
        <div className="mt-12 max-w-[1000px] w-full px-4 flex justify-center transform hover:scale-[1.01] transition-transform duration-500">
          <img
            alt="Lumina Series One Camera"
            className="w-full h-auto object-cover product-shadow rounded-xl bg-white"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBpHMdnaMngu_9tARw-8MSZjPQOXRAvPm_FzVzVfLzVw1dii1RaXYOcPsOOPB5V5wVrYiNomr6WRJvV59AEAzW9j-SKgYopvItFicooZHNOoONhPl_tcxSvMvttKoBrzLYi7091VFOOtzomLWU476LYR_RADrAwFS-I3r6TVEpdXXscoUUEDDHPxEvPstskzy_G8hHb73ApB5oGk3ORKkfx3f2M4Vxyd-zMbMHdaJji8dGsg0vaoHALUVvoLkOfl7YUER3T-Wggy7_A"
          />
        </div>
      </section>

      {/* Product Tile: Lumina Lens Z (Near-Black Surface) */}
      <section className="relative min-h-[85vh] flex flex-col items-center justify-center text-center bg-[#1c1c1e] text-white py-20 px-6 overflow-hidden">
        <div className="z-10 max-w-[980px] mx-auto mb-12">
          <h2 className="font-sans text-4xl md:text-6xl font-semibold tracking-tighter mb-3">
            Lumina Lens Z
          </h2>
          <p className="font-sans text-lg md:text-xl text-on-tertiary-container mb-8">
            Zero chromatic aberration. Pure clarity.
          </p>
          <div className="flex space-x-4 justify-center">
            <button
              onClick={() => onNavigate('collections')}
              className="bg-primary-container hover:bg-opacity-90 text-white px-8 py-3 rounded-full font-semibold active-scale transition-all hover:bg-primary-focus cursor-pointer"
            >
              Learn more
            </button>
            <button
              onClick={() => onNavigate('configure')}
              className="border border-white/20 hover:bg-white/10 text-white px-8 py-3 rounded-full font-semibold active-scale transition-all cursor-pointer"
            >
              Buy
            </button>
          </div>
        </div>
        <div className="w-full max-w-[650px] px-4 flex justify-center">
          <img
            alt="Lumina Lens Z"
            className="w-full h-auto object-cover product-shadow rounded-full aspect-square border-4 border-white/10 transform hover:rotate-3 transition-transform duration-700"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDzMwDulrKHzR-lIG2BJ7yTfnKQj469fmjyU-eP-qFSMpZrZ_S_mUBzF0nCz8Qr1mCtx2tSnaoQUeG6wEonh76goowlQvMgpzT9yC4b0jbotE1nIgDyjgxRnalqtiwuRNJ90-6Eq7hhKj2H0QUZF3mthcBAVfaPttHszwVhWyalsh3RV5JXMo2xU8HxHdAIS-64bvPdnc-iG3jU3TFNC0uPB_rxKV6Ty60g8h7wa7HBcKOmfN8UXerdZy_Idf6ANC7hjp_-pHKc2g"
          />
        </div>
      </section>

      {/* Product Tile: Air Studio (Parchment Surface) */}
      <section className="relative min-h-[85vh] flex flex-col items-center justify-center text-center bg-surface-pearl py-20 px-6 overflow-hidden">
        <div className="z-10 max-w-[980px] mx-auto mb-12">
          <h2 className="font-sans text-4xl md:text-6xl font-semibold tracking-tighter mb-3">
            Air Studio
          </h2>
          <p className="font-sans text-lg md:text-xl text-on-surface-variant mb-8 font-light">
            The workspace, reimagined for the nomad.
          </p>
          <div className="flex space-x-4 justify-center">
            <button
              onClick={() => onNavigate('collections')}
              className="bg-[#004e9f] hover:bg-primary-focus text-white px-8 py-3 rounded-full font-semibold active-scale transition-all cursor-pointer"
            >
              Learn more
            </button>
            <button
              onClick={() => onNavigate('configure')}
              className="border border-outline-variant hover:bg-surface-container text-on-surface px-8 py-3 rounded-full font-semibold active-scale transition-all cursor-pointer bg-white"
            >
              Buy
            </button>
          </div>
        </div>
        <div className="w-full max-w-[850px] px-4 flex justify-center">
          <img
            alt="Air Studio Workspace"
            className="w-full h-auto object-cover product-shadow rounded-xl"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAW2Xjg7i5EVRUpMCBBOKI5irDbxVmpfZEvskv_zyJLsVrTRnGTTOr1ktdu0AQMFyA3xsCwKZKzu7Yuxbl2JTN89bHoM6MqoQ5LcPNtkzh9n13bR9mCBe7PqrrCaVixQUs0AKn6AqTNT8v5S7J3z2IAcQXX9Ktz_MxoWs7lpFxdSNZX0YpZ-A7j-X7fiLVC3pP_5p4WnR0Z2ykbpdWap7V-drGpxyaIHc4u1SQybGTzxnFc4rBImCyHNulZnn2tdDqIhwHRJzPs-g"
          />
        </div>
      </section>

      {/* Bento Grid: Ecosystem Accessories */}
      <section className="bg-white py-24 border-t border-hairline">
        <div className="max-w-[1200px] mx-auto px-6">
          <span className="text-[11px] uppercase tracking-widest text-[#004e9f] font-bold mb-3 block text-center">Ecosystem Accessories</span>
          <h2 className="font-sans text-3xl md:text-4xl text-center font-semibold tracking-tight text-[#1a1c1c] mb-12">
            Engineered Complementarity
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Accessory 1 */}
            <div className="bg-surface-pearl rounded-2xl overflow-hidden flex flex-col items-center justify-between p-8 md:p-12 text-center border border-hairline/80 group hover:border-outline/40 transition-all duration-300">
              <div>
                <h3 className="font-sans text-2xl md:text-3xl font-semibold tracking-tight text-[#1a1c1c] mb-1">Smart Flash X</h3>
                <p className="text-sm text-ink-muted mb-8">Light that thinks for you.</p>
              </div>
              <div className="my-6 max-h-[220px] flex items-center justify-center transform group-hover:scale-105 transition-transform duration-500">
                <img
                  alt="Smart Flash X"
                  className="max-h-[190px] w-auto object-contain product-shadow"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBaNiERNYqjk6_d7EEWUtYBBHOZzv0lIues_s8hDkBlODHeBWNYOWDPkbtaugsiGEmGHtNCj-6sen69NaTH0R3d0NjsWAQuzfxDFg4MUIgMSd86fyzcLWJFwBELg11IhqLfbllRXU7T8hi5esS0PcUij4oNxXYr9j6Nr4Kuo_4AG8jBZH93S2I8w-wjVt-4L798CRavw-wRer0woFQfJKEvcJ-8HZV-eEyoQPVuGbvCL9AW6FzhVP4EZr8qhZ-hcB9Z7YuNHxCRjQ"
                />
              </div>
              <button
                onClick={() => onNavigate('collections')}
                className="text-primary font-semibold hover:underline block mt-4 cursor-pointer"
              >
                Learn more
              </button>
            </div>

            {/* Accessory 2 */}
            <div className="bg-[#272729] rounded-2xl overflow-hidden flex flex-col items-center justify-between p-8 md:p-12 text-center text-white border border-transparent group hover:border-[#454749]/50 transition-all duration-300">
              <div>
                <h3 className="font-sans text-2xl md:text-3xl font-semibold tracking-tight mb-1">Pro Strap</h3>
                <p className="text-sm text-on-tertiary-container mb-8">Hand-stitched resilience.</p>
              </div>
              <div className="my-6 max-h-[220px] flex items-center justify-center transform group-hover:scale-105 transition-transform duration-500">
                <img
                  alt="Pro Strap"
                  className="max-h-[190px] w-auto object-contain product-shadow rounded-md"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAyiDN65K7WfuZo2FQCw-ipA1sLMudDpQ6NS5yqaTg6aUbUYz5JA2rsJ5s1harxJr6mx3ekXs4jZPf0rTWILR90Bs4N2ttYRLO9eTZorEG2n1l7DFgXjeN4lcsttRFTxjYoUmemPG86ne54OuAY0vfYK7_p_45OshM20uTcmwrCgVr9RnzUI5uGihsSLMx-0hPDUarCRm4bsQvezLarpTImu8miEijCGFC2qDje_GiEutCKswacremsOIyvFKKmNsAQkYuTXoHmLw"
                />
              </div>
              <button
                onClick={() => onNavigate('collections')}
                className="text-[#2997ff] font-semibold hover:underline block mt-4 cursor-pointer"
              >
                Learn more
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
