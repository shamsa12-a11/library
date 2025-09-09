import React from "react";
export default function Footer(){
  return (
    <footer className="bg-white text-black mt-12">
      <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-4 gap-6">
        <div>
          <img src="/images/logo.jpg" alt="logo" className="w-14 h-14 mb-2" />
          <h4 className="font-bold text-3xl">shamsa</h4>
          <p className="text-sm text-gray-400">Discover, read and enjoy books.</p>
        </div>
        <div>
          <h5 className="font-semibold mb-2">Quick Links</h5>
          <nav className="flex flex-col gap-1 text-sm text-gray-400">
            <a href="#home">Home</a>
            <a href="#books">Books</a>
            <a href="#testimonials">Testimonials</a>
          </nav>
        </div>
        <div>
          <h5 className="font-semibold mb-2">Customer area</h5>
          <nav className="flex flex-col gap-1 text-sm text-gray-400">
            <a href="#">My Accounts</a>
            <a href="#">Orders</a>
            <a href="#">FAQ</a>
          </nav>
        </div>
        <div>
          <h5 className="font-semibold mb-2">Don't miss</h5>
          <p className="text-sm text-gray-400 mb-2">Subscribe for newest books</p>
          <div className="flex gap-2">
            <input className="border rounded px-3 py-2 flex-1" placeholder="Email" />
            <button className="bg-sky-600 text-white px-3 py-2 rounded">Subscribe</button>
          </div>
        </div>
      </div>
      <div className="text-center text-sm text-gray-500 py-4 border-t border-gray-700">© 2025 Dhoobale Library. All rights reserved.</div>
    </footer>
  );
}
