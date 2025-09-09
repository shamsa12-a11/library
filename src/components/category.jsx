import React from "react";
import { motion } from "framer-motion";
import Header from "./Header";

const CATEGORIES = [
  { name: "Economy", img: "/images/category1.jpg" },
  { name: "Non-Fiction", img: "/images/category2.jpg" },
  { name: "Self-Help", img: "/images/category3.jpg" },
  { name: "Science", img: "/images/category4.jpg" },
  { name: "Business", img: "/images/category5.jpg" },
  { name: "Fantasy", img: "/images/category6.jpg" },
  { name: "Biography", img: "/images/category7.jpg" },
  { name: "Self Growth", img: "/images/category3.jpg" },
  { name: "Love", img: "/images/book6.jpg" },
  { name: "Psycho", img: "/images/book7.jpg" },
  { name: "Success", img: "/images/book8.jpg" },
];

export default function CategoryPage() {
  return (
    <div>
      <Header />
      <section className="py-10 bg-gray-50 min-h-screen">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">Book Categories</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {CATEGORIES.map((cat, idx) => (
              <motion.div
                key={idx}
                className="bg-white rounded-xl shadow-lg cursor-pointer overflow-hidden hover:shadow-2xl"
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, type: "spring", stiffness: 120 }}
              >
                <img src={cat.img} alt={cat.name} className="w-full h-32 sm:h-40 md:h-44 object-cover" />
                <div className="p-3 sm:p-4 text-center">
                  <span className="text-sm sm:text-base md:text-lg font-medium">{cat.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
