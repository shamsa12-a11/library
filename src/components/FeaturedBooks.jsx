import React from "react";

const FEATURED = [
  {id:1,title:'The Productive Muslim',author:'Mohamed Faris',img:'/images/feature1.jpg',reviews:159},
  {id:2,title:'The Happiness Equation',author:'Neil Pasricha',img:'/images/feature2.jpg',reviews:109}
];

export default function FeaturedBooks(){
  return (
    <section id="featured" className="py-12">
      <h2 className="text-2xl font-bold mb-4 ">Featured Book</h2>
      <div className="grid md:grid-cols-2 gap-6 px-5">
        {FEATURED.map(f=> (
          <div key={f.id} className="bg-white rounded-lg shadow p-4 flex gap-4 w-fit items-center">
            <img src={f.img} alt="" className="w-32 h-44 object-fit rounded" />
            <div>
              <div className="flex items-center gap-3">
                <button className="bg-gray-100 px-2 py-1 rounded">Islamic</button>
                <div className="text-yellow-400"><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i></div>
                <span className="text-sm text-gray-500">{f.reviews} Reviews</span>
              </div>
              <h3 className="text-xl font-semibold mt-2">{f.title}</h3>
              <p className="text-sm text-gray-600">{f.author}</p>
              <div className="mt-3 flex gap-2">
                <button className="bg-sky-600 text-white px-3 py-1 rounded">Read</button>
                <button className="border px-3 py-1 rounded">Save</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
