"use client";
import React from "react";

const HomePage = () => {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 px-6">
      {/* Hero Section */}
      <section className="text-center max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          Welcome to the World of Bikes
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Bikes are not just a mode of transport, they are a passion. 
          From speed to adventure, bikes bring freedom to every journey.
        </p>
        <button className="mt-6 px-6 py-3 bg-red-600 text-white rounded-lg shadow hover:bg-red-700 transition">
          Explore More
        </button>
      </section>

      {/* Categories Section */}
      <section className="mt-16 grid gap-8 sm:grid-cols-2 md:grid-cols-3 max-w-6xl w-full">
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <h3 className="text-xl font-semibold text-gray-800">Sports Bikes</h3>
          <p className="mt-2 text-gray-600">
            High-performance bikes built for speed, thrill, and adventure on the roads.
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <h3 className="text-xl font-semibold text-gray-800">Cruiser Bikes</h3>
          <p className="mt-2 text-gray-600">
            Comfortable and stylish bikes designed for long-distance rides.
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <h3 className="text-xl font-semibold text-gray-800">Off-Road Bikes</h3>
          <p className="mt-2 text-gray-600">
            Perfect for dirt trails, mountains, and adventurous terrains.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-20 text-gray-500 text-sm text-center">
        © {new Date().getFullYear()} Bikes World. All rights reserved.
      </footer>
    </main>
  );
};

export default HomePage;