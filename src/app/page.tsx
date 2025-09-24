"use client";

import React from "react";
import Link from "next/link";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-green-100 to-blue-200">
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

      {/* Content */}
      <main className="flex flex-col items-center justify-center text-center px-6 py-16 space-y-6">
        <h2 className="text-4xl font-extrabold text-blue-900 drop-shadow-lg">
          Explore the World with Us
        </h2>
        <p className="text-lg text-gray-800 max-w-2xl">
          Discover amazing destinations, plan your perfect trip, and enjoy 
          unforgettable adventures with Travel Explorer.
        </p>

        <div className="mt-6">
          <img
            src="travel.jpg"
            alt="Travel Destination"
            className="rounded-2xl shadow-xl w-[500px]"
          />
        </div>
      </main>
    </div>
  );
};

export default HomePage;
