import React, { useContext } from "react";
import axios from "axios";
import { ShoppingBag, ShoppingCart, LogIn, LogOut } from "lucide-react";
import { useEffect } from "react";
import { useState } from "react";
import { MyStore } from "../context/MyContext";
import { NavLink } from "react-router";

const Navbar = () => {
  const {setIsCartOpen,cartItems} = useContext(MyStore)
  return (
    <nav className="bg-slate-900 text-white shadow-lg">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        {/* Logo */}
        <div className="flex cursor-pointer items-center gap-2">
          <ShoppingBag className="h-8 w-8 text-indigo-400" />

          <h1 className="text-2xl font-bold tracking-tight">
            Shop<span className="text-indigo-400">Hub</span>
          </h1>
        </div>

        {/* Navigation Links */}
        <nav className="flex items-center gap-6">
          <NavLink to={"/"}>Home</NavLink>
          <NavLink to={"/product"}>Product</NavLink>
          <NavLink to={"/cart"}>Cart</NavLink>

        </nav>
        {/* <ul className="order-last flex w-full items-center justify-center gap-8 text-sm font-medium md:order-0 md:w-auto">
          <li

          className="cursor-pointer text-indigo-400">Home</li>

          <li
          onClick={()=>setIsCartOpen((false))}
          className="cursor-pointer text-slate-300 transition-colors hover:text-indigo-400">
            Products
          </li>

          <li
          onClick={()=>setIsCartOpen((true))}
          className="cursor-pointer text-slate-300 transition-colors hover:text-indigo-400">

            Cart
          </li>
        </ul> */}

        {/* Cart and Authentication Buttons */}
        <div className="flex items-center gap-4">
          {/* Shopping Cart */}
          <button
            type="button"
            aria-label="Shopping cart"
            className="relative cursor-pointer p-2 transition-colors hover:text-indigo-400"
          >
            <ShoppingCart className="h-6 w-6" />

            {/* Cart Items Count */}
            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-indigo-500 text-xs font-semibold text-white">
              {cartItems.length}
            </span>
          </button>

          {/* Vertical Divider */}
          <div className="hidden h-8 w-px bg-slate-700 sm:block"></div>

          {/* Login Button */}
          <button
            type="button"
            className="flex cursor-pointer items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium transition-colors hover:bg-indigo-700"
          >
            <LogIn size={17} />
            Login
          </button>

          {/* Logout Button */}
          <button
            type="button"
            className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-600 px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:border-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <LogOut size={17} />
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
