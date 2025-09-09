
import React from "react";

const TEST = [
  {id:1,name:'John Doe',role:'Book Lover',text:'Great selection and fast delivery, highly recommend this bookstore!', rating:5, img:'/images/profile1.jpg'},
  {id:2,name:'Jasmine Smith',role:'Reader',text:'Lovely collection, very easy to navigate and use.', rating:4, img:'/images/profile2.jpg'},
  {id:3,name:'Carlie Brown',role:'Student',text:'Found everything I needed for school in no time.', rating:5, img:'/images/profile4.jpg'}
];

export default function Testimonials(){
  return (
    <section id="testimonials" className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-2">What Our Readers Say</h2>
        <p className="text-gray-500 mb-10">Testimonials from real readers</p>

        <div className="grid md:grid-cols-3 gap-8">
          {TEST.map(t=> (
            <div key={t.id} className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:scale-105 transition-transform duration-300">
              
              {/* Rating */}
              <div className="text-blue-400 mb-3">
                {Array.from({length: t.rating}).map((_, i) => (
                  <i key={i} className="fa-solid fa-star"></i>
                ))}
              </div>

              {/* Testimonial text (short jef-jef) */}
              <p className="text-gray-700 mb-4 line-clamp-3">{t.text}</p>

              {/* User info */}
              <div className="flex items-center gap-4">
                <img src={t.img} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-sky-500" />
                <div>
                  <h4 className="font-semibold">{t.name}</h4>
                  <p className="text-sm text-gray-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
