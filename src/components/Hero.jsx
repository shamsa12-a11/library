import React from "react";
export default function Hero() {
  return (
    <section className="relative w-full h-[60vh] md:h-screen overflow-hidden">
  <video
    className="absolute top-0 left-0 w-full h-full object-cover"
    src="/videos/home-video.mp4"
    autoPlay
    loop
    muted
    playsInline
  />
  <div className="absolute inset-0 bg-black/50"></div>
  <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4 md:px-6">
    <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold mb-3">Welcome to Shamsa Library</h1>
    <p className="max-w-xl text-xs sm:text-sm md:text-lg mb-6">
      Explore a world of knowledge — thousands of books, magazines and audiobooks.
    </p>
    <div className="flex flex-col sm:flex-row gap-3">
      <h1 className="bg-sky-600 hover:bg-sky-700 px-5 py-3 rounded-md font-medium text-sm sm:text-base">Find Books</h1>
      <a className="bg-white/20 hover:bg-white/30 px-5 py-3 rounded-md text-sm sm:text-base" href="#featured">Featured</a>
    </div>
  </div>
</section>

  );
}
