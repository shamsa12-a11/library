import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-white/80 backdrop-blur sticky top-0 z-50 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <a href="/">
            <img src="/images/logo.jpg" alt="logo" className="w-12 h-12" />
          </a>
          <a href="/" className="text-xl font-bold text-sky-600">Shamsa</a>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-6 font-medium text-gray-700">
        <a href="/" className="hover:text-sky-600 transition">Home</a>
          <a href="/about" className="hover:text-sky-600 transition">About Us</a>
          <a href="/category" className="hover:text-sky-600 transition">Category</a>
        </nav>

        {/* Search (desktop only) */}
        <div className="flex-1 max-w-md mx-4 hidden md:flex items-center bg-gray-100 rounded-md px-3">
          <input
            className="bg-transparent outline-none flex-1 py-2"
            placeholder="Find books here..."
          />
          <button className="px-3 py-2 rounded">
            <i className="bx bx-search"></i>
          </button>
        </div>

        {/* Icons */}
        <div className="flex items-center gap-4 text-2xl text-gray-700">
          <button aria-label="account"><i className="bx bx-user"></i></button>
          <button aria-label="toggle-theme"><i className="bx bx-moon"></i></button>
        </div>
      </div>
    </header>
  );
}
