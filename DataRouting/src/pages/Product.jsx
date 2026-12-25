import React, { useEffect, useState } from "react";
import { ShoppingCart, Star, Search, SlidersHorizontal } from "lucide-react";
import axios from "axios";
import ProductCard from "../components/ProductCard";

const Product = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [productsData, setProductsData] = useState([]);
  const getAllPoducts = async () => {
    try {
      const response = await axios.get("https://fakestoreapi.com/products");
      setProductsData(response.data);
      setIsLoading(false)
      console.log(response.data);
    } catch (error) {
      console.log("Error in api while getting all products", error);
    }
  };
  useEffect(() => {
    getAllPoducts();
  }, []);
  if(isLoading) return <h1 className="text-4xl">Products Loading...</h1>
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-8">
          <span className="text-sm font-semibold uppercase tracking-widest text-indigo-600">
            Our Collection
          </span>

          <h1 className="mt-2 text-4xl font-bold text-slate-900">
            Explore Products
          </h1>

          <p className="mt-2 text-slate-500">
            Discover quality products at prices you'll love.
          </p>
        </div>

        {/* Search and Filter Section */}
        <div className="mb-8 flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3 top-3 h-5 w-5 text-slate-400" />

            <input
              type="text"
              placeholder="Search products..."
              className="w-full rounded-lg border border-slate-200 py-3 pl-10 pr-4 outline-none focus:border-indigo-500"
            />
          </div>

          <div className="flex items-center gap-3">
            <SlidersHorizontal className="h-5 w-5 text-slate-500" />

            <select className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600 outline-none">
              <option>All Categories</option>
              <option>Electronics</option>
              <option>Accessories</option>
              <option>Fashion</option>
            </select>
          </div>
        </div>

        {/* Product Count */}
        <p className="mb-5 text-sm text-slate-500">
          Showing {productsData.length} products
        </p>

        {/* Products Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {productsData.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Product;
