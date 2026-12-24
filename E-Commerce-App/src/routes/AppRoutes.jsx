import React from "react";
import { Route, Routes } from "react-router";
import Home from "../components/Home";
import CartPage from "../pages/CartPage";
import Products from "../pages/products";
import ProductDetail from "../components/ProductDetail";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/product/:id" element = {<ProductDetail />} />
      <Route path="/product" element={<Products />} />
    </Routes>
  );
};

export default AppRoutes;
