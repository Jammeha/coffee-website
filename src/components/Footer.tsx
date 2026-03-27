import React from "react";

export default function Footer() {
  return (
    <footer className="bg-coffee-950 text-cream-100 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-coffee-500 flex items-center justify-center">
                <svg className="w-4 h-4 text-cream-100" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M2,21V19H20V21H2M20,8V5H18V8H20M20,3A2,2 0 0,1 22,5V8A2,2 0 0,1 20,10H18V13A4,4 0 0,1 14,17H8A4,4 0 0,1 4,13V3H20M16,5H6V13A2,2 0 0,0 8,15H14A2,2 0 0,0 16,13V5Z" />
                </svg>
              </div>
              <span className="font-serif text-xl font-bold">Flavored</span>
            </div>
            <p className="text-cream-300/70 text-sm leading-relaxed">
              Wake up to something special.
            </p>
          </div>

          {/* Our Services */}
          <div>
            <h4 className="font-semibold text-sm mb-4 text-cream-200">Our Services</h4>
            <ul className="space-y-2.5">
              <li><a href="#" className="text-cream-300/70 text-sm hover:text-cream-100 transition-colors">Pricing</a></li>
              <li><a href="#" className="text-cream-300/70 text-sm hover:text-cream-100 transition-colors">Tracking</a></li>
              <li><a href="#" className="text-cream-300/70 text-sm hover:text-cream-100 transition-colors">Report a Bug</a></li>
              <li><a href="#" className="text-cream-300/70 text-sm hover:text-cream-100 transition-colors">Terms of Services</a></li>
            </ul>
          </div>

          {/* Our Company */}
          <div>
            <h4 className="font-semibold text-sm mb-4 text-cream-200">Our Company</h4>
            <ul className="space-y-2.5">
              <li><a href="#" className="text-cream-300/70 text-sm hover:text-cream-100 transition-colors">About</a></li>
              <li><a href="#" className="text-cream-300/70 text-sm hover:text-cream-100 transition-colors">Tracking</a></li>
              <li><a href="#" className="text-cream-300/70 text-sm hover:text-cream-100 transition-colors">Report a Bug</a></li>
              <li><a href="#" className="text-cream-300/70 text-sm hover:text-cream-100 transition-colors">Terms of Services</a></li>
            </ul>
          </div>

          {/* Address */}
          <div>
            <h4 className="font-semibold text-sm mb-4 text-cream-200">Address</h4>
            <ul className="space-y-2.5">
              <li className="text-cream-300/70 text-sm">Lorem Ipsum is</li>
              <li className="text-cream-300/70 text-sm">simply dummy</li>
              <li className="text-cream-300/70 text-sm">text of the</li>
              <li className="text-cream-300/70 text-sm">printing and</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-cream-300/10 pt-6">
          <p className="text-cream-300/50 text-xs text-center">
            &copy; {new Date().getFullYear()} Flavored Coffee. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
