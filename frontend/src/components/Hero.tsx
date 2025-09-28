import React from "react";
import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" className="flex flex-col items-center justify-center min-h-screen pt-32 pb-16 bg-gradient-to-b from-black via-gray-900 to-black relative">
      <div className="relative w-40 h-40 mb-6 rounded-full overflow-hidden border-4 border-green-400 shadow-xl">
        <Image src="/profile.jpg" alt="Profile" fill className="object-cover" />
      </div>
      <h1 className="text-4xl md:text-5xl font-bold text-green-400 mb-2 text-center">Hi, I'm <span className="text-green-300">Your Name</span></h1>
      <p className="text-lg md:text-2xl text-green-200 text-center max-w-xl mb-4">A passionate developer building unique, interactive, and AI-powered web experiences.</p>
      <a href="#projects" className="mt-4 px-6 py-2 bg-green-500 text-black font-bold rounded shadow hover:bg-green-400 transition">View Projects ↓</a>
    </section>
  );
}
