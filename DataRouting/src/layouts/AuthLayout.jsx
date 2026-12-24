import React from "react";
import { Outlet, NavLink } from "react-router";
import { ShoppingBag, ShieldCheck, ArrowLeft } from "lucide-react";

const AuthLayout = () => {
  return (
    <div className="grid min-h-screen bg-slate-50 lg:grid-cols-2">
      {/* LEFT SIDE - Branding Section */}

      <div className="hidden flex-col justify-between bg-slate-900 p-12 lg:flex">
        {/* Logo */}

        <NavLink to="/" className="flex w-fit items-center gap-3">
          <div className="rounded-xl bg-indigo-600 p-3 text-white">
            <ShoppingBag size={28} />
          </div>

          <h1 className="text-3xl font-bold text-white">
            Shop<span className="text-indigo-400">Hub</span>
          </h1>
        </NavLink>

        {/* Main Content */}

        <div className="max-w-lg">
          <span className="rounded-full bg-indigo-500/10 px-4 py-2 text-sm font-medium text-indigo-300">
            Welcome to ShopHub
          </span>

          <h2 className="mt-6 text-5xl font-bold leading-tight text-white">
            Your shopping journey
            <span className="block text-indigo-400">starts here.</span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            Discover quality products and enjoy a seamless online shopping
            experience.
          </p>

          <div className="mt-8 space-y-5">
            <div className="flex items-center gap-3 text-slate-300">
              <ShieldCheck className="text-indigo-400" size={24} />
              <span>Secure shopping experience</span>
            </div>

            <div className="flex items-center gap-3 text-slate-300">
              <ShoppingBag className="text-indigo-400" size={24} />
              <span>Discover amazing products</span>
            </div>
          </div>
        </div>

        {/* Copyright */}

        <p className="text-sm text-slate-500">
          © 2026 ShopHub. All rights reserved.
        </p>
      </div>

      {/* RIGHT SIDE - Authentication Section */}

      <div className="flex min-h-screen flex-col justify-center px-5 py-10 sm:px-12 lg:px-16">
        <div className="mx-auto w-full max-w-md">
          {/* Back to Home */}

          <NavLink
            to="/main"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-indigo-600"
          >
            <ArrowLeft size={18} />
            Back to Home
          </NavLink>

          {/* Login or Register Page */}

          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
