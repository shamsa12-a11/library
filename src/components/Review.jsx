import React from "react";

export default function Review() {
  const stats = [
    { label: 'Stores Around the World', value: '268', icon: 'fa-solid fa-store' },
    { label: 'Happy Readers', value: '25,634', icon: 'fa-solid fa-smile' },
    { label: 'Book Collections', value: '68k+', icon: 'fa-solid fa-book-open' }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map(s => (
          <div
            key={s.label}
            className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:scale-105 transition-transform duration-300"
          >
            {/* Font Awesome Icon */}
            <div className="text-4xl text-sky-500 mb-3">
              <i className={s.icon}></i>
            </div>

            {/* Value */}
            <h3 className="text-3xl font-bold mb-1">{s.value}</h3>

            {/* Label */}
            <p className="text-gray-500">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
