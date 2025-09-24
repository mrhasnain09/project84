"use client";

import React from "react";
import Link from "next/link";

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 to-green-200">
      {/* Header */}
      <header className="w-full bg-blue-900 text-white py-4 px-8 flex justify-between items-center shadow-md">
        <h1 className="text-2xl font-bold">Travel Explorer</h1>
        <nav className="space-x-4">
          <Link href="/">
            <button className="px-4 py-2 bg-white text-blue-900 font-semibold rounded-full shadow hover:bg-gray-200 transition">
              Home
            </button>
          </Link>
          <Link href="/about">
            <button className="px-4 py-2 bg-white text-blue-900 font-semibold rounded-full shadow hover:bg-gray-200 transition">
              About
            </button>
          </Link>
        </nav>
      </header>

      {/* About Content */}
      <main className="flex flex-col items-center justify-center text-center px-6 py-16 space-y-6">
        <h2 className="text-4xl font-extrabold text-blue-900 drop-shadow-lg">
          About Travel Explorer
        </h2>
        <p className="text-lg text-gray-800 max-w-2xl">
          Travel Explorer is your trusted partner for discovering the most
          beautiful destinations around the globe. We aim to provide unique
          travel experiences that bring joy, adventure, and unforgettable
          memories. Whether you love beaches, mountains, or cities, we’ve got
          something special for you.
        </p>

        <div className="mt-6">
          <img
            src="about-travel.jpg"
            alt="About Travel"
            className="rounded-2xl shadow-xl w-[500px]"
          />
        </div>
      </main>
    </div>
  );
};

export default AboutPage;
