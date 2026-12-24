import React from "react";

const Home = () => {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">
      <div className="max-w-2xl text-center">
        <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-600">
          Welcome to ShopHub
        </span>

        <h1 className="mt-6 text-4xl font-bold text-slate-900 md:text-6xl">
          Discover Your
          <span className="block text-indigo-600">Favorite Products</span>
        </h1>

        <p className="mt-5 text-lg leading-8 text-slate-500">
          Explore our collection of quality products at affordable prices. Your
          shopping journey starts here.
        </p>

        <button className="mt-8 rounded-xl bg-indigo-600 px-8 py-3 font-semibold text-white transition hover:bg-indigo-700">
          Explore Products
        </button>
      </div>
    </div>
  );
};

export default Home;
