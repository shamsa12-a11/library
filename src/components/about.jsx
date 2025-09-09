import React from "react";
import Header from "./Header";

export default function AboutPage() {
  return (
    <div>
      <Header />
      <section className="py-16 bg-gray-100">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
      
          <div className="flex justify-center">
            <img
              src="/images/new2.jpg" 
              alt="Library"
              className="rounded-xl shadow-lg w-full max-w-md object-cover"
            />
          </div>

        
          <div>
            <h2 className="text-3xl font-bold mb-4">About Us</h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Welcome to <span className="font-semibold">Shamsa Library</span>!  
              We are passionate about books and knowledge. Our mission is to
              provide readers with an extensive collection of books in various
              categories, from fiction to non-fiction, science, romance, and
              much more. Join our community and explore the world of literature.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Discover, read, and enjoy your favorite books with us. Whether you
              are a student, a professional, or a casual reader, Shamsa Library
              has something for everyone.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
