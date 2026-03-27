"use client";

import React, { useState } from "react";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-strong">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-coffee-700 flex items-center justify-center">
            <svg
              className="w-4 h-4 text-cream-100"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M2,21V19H20V21H2M20,8V5H18V8H20M20,3A2,2 0 0,1 22,5V8A2,2 0 0,1 20,10H18V13A4,4 0 0,1 14,17H8A4,4 0 0,1 4,13V3H20M16,5H6V13A2,2 0 0,0 8,15H14A2,2 0 0,0 16,13V5Z" />
            </svg>
          </div>
          <span className="font-serif text-xl font-bold text-coffee-900">
            Flavored
          </span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#home"
            className="text-coffee-800 hover:text-coffee-600 transition-colors text-sm font-medium"
          >
            Home
          </a>
          <a
            href="#menu"
            className="text-coffee-800 hover:text-coffee-600 transition-colors text-sm font-medium"
          >
            Coffee Menu
          </a>
          <a
            href="#about"
            className="text-coffee-800 hover:text-coffee-600 transition-colors text-sm font-medium"
          >
            About Us
          </a>
          <a
            href="#contact"
            className="text-coffee-800 hover:text-coffee-600 transition-colors text-sm font-medium"
          >
            Contact us
          </a>
          <a
            href="#menu"
            className="bg-coffee-800 text-cream-50 px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-coffee-700 transition-all duration-300 hover:shadow-lg hover:shadow-coffee-800/25"
          >
            Coffee Shop
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-coffee-800 p-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden glass-strong border-t border-white/20 animate-fade-in-up">
          <div className="px-6 py-4 flex flex-col gap-4">
            <a href="#home" className="text-coffee-800 hover:text-coffee-600 text-sm font-medium" onClick={() => setIsOpen(false)}>Home</a>
            <a href="#menu" className="text-coffee-800 hover:text-coffee-600 text-sm font-medium" onClick={() => setIsOpen(false)}>Coffee Menu</a>
            <a href="#about" className="text-coffee-800 hover:text-coffee-600 text-sm font-medium" onClick={() => setIsOpen(false)}>About Us</a>
            <a href="#contact" className="text-coffee-800 hover:text-coffee-600 text-sm font-medium" onClick={() => setIsOpen(false)}>Contact us</a>
            <a href="#menu" className="bg-coffee-800 text-cream-50 px-5 py-2.5 rounded-full text-sm font-semibold text-center" onClick={() => setIsOpen(false)}>Coffee Shop</a>
          </div>
        </div>
      )}
    </nav>
  );
}
