import React from "react";

function About() {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">
      <div className="max-w-3xl text-center">
        <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-600">
          Who We Are
        </span>

        <h1 className="mt-6 text-4xl font-bold text-slate-900 md:text-6xl">
          About <span className="text-indigo-600">ShopHub</span>
        </h1>

        <p className="mt-5 text-lg leading-8 text-slate-500">
          ShopHub is your destination for quality products, affordable prices,
          and a seamless online shopping experience.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-indigo-600">Our Mission</h2>
            <p className="mt-3 text-sm leading-6 text-slate-500">
              Making online shopping simple and accessible.
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-indigo-600">Our Vision</h2>
            <p className="mt-3 text-sm leading-6 text-slate-500">
              Creating a better shopping experience for everyone.
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-indigo-600">Our Values</h2>
            <p className="mt-3 text-sm leading-6 text-slate-500">
              Quality, trust, and customer satisfaction.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
