import React from "react";
import { ShoppingCart, Star, Search, SlidersHorizontal } from "lucide-react";

const Product = () => {
  const products = [
    {
      id: 1,
      title: "Wireless Headphones",
      category: "Electronics",
      price: 49.99,
      rating: 4.5,
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    },
    {
      id: 2,
      title: "Smart Watch",
      category: "Accessories",
      price: 89.99,
      rating: 4.8,
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    },
    {
      id: 3,
      title: "Running Shoes",
      category: "Fashion",
      price: 59.99,
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    },
    {
      id: 4,
      title: "Travel Backpack",
      category: "Accessories",
      price: 39.99,
      rating: 4.3,
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
    },
    {
      id: 5,
      title: "Mechanical Keyboard",
      category: "Electronics",
      price: 79.99,
      rating: 4.7,
      image:
        "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500",
    },
    {
      id: 6,
      title: "Digital Camera",
      category: "Electronics",
      price: 299.99,
      rating: 4.9,
      image:
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500",
    },
  ];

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
          Showing {products.length} products
        </p>

        {/* Products Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <div
              key={product.id}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              {/* Product Image */}
              <div className="relative h-60 overflow-hidden bg-slate-100">
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm">
                  {product.category}
                </span>
              </div>

              {/* Product Information */}
              <div className="p-5">
                <h2 className="text-lg font-bold text-slate-800">
                  {product.title}
                </h2>

                <div className="mt-2 flex items-center gap-1">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />

                  <span className="text-sm font-medium text-slate-600">
                    {product.rating}
                  </span>
                </div>

                <div className="mt-5 flex items-center justify-between">
                  <h3 className="text-2xl font-bold text-indigo-600">
                    ${product.price}
                  </h3>

                  <button className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-700">
                    <ShoppingCart size={17} />
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Product;
