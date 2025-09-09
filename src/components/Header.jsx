import React, { useState } from "react";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white/80 backdrop-blur sticky top-0 z-50 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <a href="/"><img src="/images/logo.jpg" alt="logo" className="w-12 h-12" /></a>
          <a href="/" className="text-xl font-bold text-sky-600">Shamsa</a>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 font-medium text-gray-700">
          <a href="/" className="hover:text-sky-600 transition">Home</a>
          <a href="/about" className="hover:text-sky-600 transition">About Us</a>
          <a href="/category" className="hover:text-sky-600 transition">Category</a>
        </nav>

        {/* Desktop Icons */}
        <div className="hidden md:flex items-center gap-4">
          <button aria-label="account">
            <i className="fa-solid fa-user text-2xl text-gray-700"></i>
          </button>
          <button aria-label="toggle-theme">
            <i className="fa-solid fa-moon text-2xl text-gray-700"></i>
          </button>
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-3xl text-gray-700"
          >
            <i className={isMobileMenuOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars"}></i>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white/90 backdrop-blur px-4 py-4 shadow-md">
          <nav className="flex flex-col gap-3 font-medium text-gray-700">
            <a href="/" className="hover:text-sky-600 transition">Home</a>
            <a href="/about" className="hover:text-sky-600 transition">About Us</a>
            <a href="/category" className="hover:text-sky-600 transition">Category</a>
            <div className="flex items-center gap-4 mt-2">
              <button aria-label="account">
                <i className="fa-solid fa-user text-2xl text-gray-700"></i>
              </button>
              <button aria-label="toggle-theme">
                <i className="fa-solid fa-moon text-2xl text-gray-700"></i>
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
