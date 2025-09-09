// src/pages/CategoryPage.jsx
import React from "react";
import { motion } from "framer-motion";
import Header from "./Header";

// Qeybaha + sawirada
const CATEGORIES = [
  { name: "economy", img: "/images/category1.jpg" },
  { name: "Non-Fiction", img: "/images/category2.jpg" },
  { name: "Self-Help", img: "/images/category3.jpg" },
  { name: "Science", img: "/images/category4.jpg" },
  { name: "economic", img: "/images/category5.jpg" },
  { name: "bussness", img: "/images/category6.jpg" },
  { name: "Fantasy", img: "/images/category7.jpg" },
  { name: "Biography", img: "/images/category3.jpg" },
  { name: "self growth", img: "/images/book2.jpg" },
  { name: "love", img: "/images/book6.jpg" },
  { name: "cyco", img: "/images/book7.jpg" },
  { name: "sucess", img: "/images/book8.jpg" },
];

export default function CategoryPage() {
  return (
    <div>
      <Header />
      <section className="py-10 bg-gray-50 min-h-screen">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">Book Categories</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {CATEGORIES.map((cat, idx) => (
              <motion.div
                key={idx}
                className="bg-white rounded-xl shadow-lg cursor-pointer overflow-hidden hover:shadow-2xl"
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, type: "spring", stiffness: 120 }}
              >
                {/* Sawirka qeybta */}
                <img
                  src={cat.img}
                  alt={cat.name}
                  className="w-full h-40 object-cover"
                />
                {/* Magaca qeybta */}
                <div className="p-4 text-center">
                  <span className="text-lg font-medium">{cat.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
