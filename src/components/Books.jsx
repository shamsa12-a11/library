import React from "react";

const TRENDING = [
  {id:1,title:"Don't Overthink It",author:"Anne Bogel",img:"/images/book1.jpg"},
  {id:2,title:"Mindset",author:"Carol Dweck",img:"/images/book2.jpg"},
  {id:3,title:"Jacayl",author:"Omar Mohamed",img:"/images/book3.jpg"},
  {id:4,title:"365 Days",author:"Martin Meadows",img:"/images/book4.jpg"},
  {id:5,title:"The Fact of the Body",author:"Alexandria Marzano",img:"/images/book5.jpg"},
  {id:6,title:"Dark Psychology",author:"Steven Turner",img:"/images/book1.jpg"}
];

const POPULAR = [
  {id:1,title:"Atomic Habits",author:"James Clear",img:"/images/rate1.jpg"},
  {id:2,title:"The Alchemist",author:"Paulo Coelho",img:"/images/rate2.jpg"},
  {id:3,title:"Rich Dad Poor Dad",author:"Robert Kiyosaki",img:"/images/rate3.jpg"},
  {id:4,title:"Sapiens",author:"Yuval Harari",img:"/images/rate4.jpg"},
  {id:5,title:"Ikigai",author:"Héctor García",img:"/images/rate5.jpg"},
  {id:6,title:"The Power of Now",author:"Eckhart Tolle",img:"/images/rate6.jpg"}
];

function BookGrid({books}) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-6">
      {books.map(b => (
        <article key={b.id} className="bg-white rounded-lg shadow p-4 flex flex-col">
          <img src={b.img} alt={b.title} className="w-full h-44 object-cover rounded" />
          <div className="mt-3 flex-1">
            <h3 className="font-semibold">{b.title}</h3>
            <p className="text-sm text-gray-500">{b.author}</p>
          </div>
          <div className="mt-3 flex items-center justify-between">
            <div className="text-blue-400">
              <i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i>
            </div>
            <button className="bg-sky-600 text-white px-3 py-1 rounded">Read</button>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function Books() {
  return (
    <section className="py-12">
      {/* Trending Books */}
      <div className="mb-12 mt-20">
        <h2 className="text-2xl font-bold mb-6">Trending Books</h2>
        <BookGrid books={TRENDING} />
      </div>

      {/* Popular Books  */}
      <div className="mb-12 mt-20">
        <h2 className="text-2xl font-bold mb-6">Popular Books</h2>
        <BookGrid books={POPULAR} />
      </div>
    </section>
  );
}
