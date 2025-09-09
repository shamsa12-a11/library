import React from "react";
export default function Newsletter(){
  return (
    <section className="py-12">
      <div className="bg-white rounded-lg shadow p-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold">Subscribe our Newsletter</h3>
          <p className="text-sm text-gray-500">Get newest book updates</p>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <input className="border rounded px-3 py-2 flex-1" placeholder="Type your email here" />
          <button className="bg-sky-600 text-white px-4 py-2 rounded">Subscribe</button>
        </div>
      </div>
    </section>
  );
}
