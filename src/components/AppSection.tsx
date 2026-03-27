import React from "react";
import Image from "next/image";

export default function AppSection() {
  return (
    <section className="py-24 px-6 relative overflow-hidden" id="app">
      {/* Background blur */}
      <div className="absolute inset-0 bg-gradient-to-br from-coffee-100/60 via-cream-200/40 to-coffee-200/60" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Phone Mockups */}
          <div className="relative flex-1 flex justify-center">
            <div className="relative w-[280px] h-[500px] md:w-[320px] md:h-[560px]">
              {/* Main Phone */}
              <div className="absolute inset-0 glass-strong rounded-[40px] shadow-2xl shadow-coffee-400/20 overflow-hidden border-4 border-white/40">
                <Image
                  src="/Cappuccinoo.png"
                  alt="Flavored Coffee App"
                  fill
                  className="object-cover"
                  sizes="320px"
                />
              </div>
              {/* Decorative floating elements */}
              <div className="absolute -top-4 -right-8 w-16 h-16 rounded-full bg-coffee-300/30 animate-float" />
              <div className="absolute -bottom-6 -left-6 w-20 h-20 rounded-full bg-cream-300/40 animate-float" style={{ animationDelay: "2s" }} />
            </div>
          </div>

          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-coffee-900 mb-6 leading-tight">
              App is Available
            </h2>
            <p className="text-coffee-600 text-base leading-relaxed mb-8 max-w-lg">
              Lorem ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry&apos;s standard dummy text
              ever since the 1500s, when an unknown printer took a galley of
              type and scrambled it to make a type specimen book.
            </p>
            {/* App Store Buttons */}
            <div className="flex items-center gap-4 justify-center lg:justify-start">
              <button className="bg-coffee-900 text-cream-50 px-6 py-3 rounded-xl flex items-center gap-3 hover:bg-coffee-800 transition-all duration-300 hover:shadow-lg hover:shadow-coffee-900/30 group">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                </svg>
                <div className="text-left">
                  <span className="text-[10px] opacity-70 block">Download on the</span>
                  <span className="text-sm font-semibold">App Store</span>
                </div>
              </button>
              <button className="bg-coffee-900 text-cream-50 px-6 py-3 rounded-xl flex items-center gap-3 hover:bg-coffee-800 transition-all duration-300 hover:shadow-lg hover:shadow-coffee-900/30 group">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.61 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                </svg>
                <div className="text-left">
                  <span className="text-[10px] opacity-70 block">Get it on</span>
                  <span className="text-sm font-semibold">Google Play</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
