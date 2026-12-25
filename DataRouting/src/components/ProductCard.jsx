import React from "react";
import { Star, ShoppingCart, Heart } from "lucide-react";

const ProductCard = ({ product }) => {
  const { id, title, image, category, description, price, rating } = product;

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Product Image Section */}
      <div className="relative flex h-60 items-center justify-center bg-slate-50 p-8">
        {/* Category Badge */}
        <span className="absolute left-3 top-3 rounded-full bg-slate-200 px-3 py-1 text-xs font-medium capitalize text-slate-700">
          {category}
        </span>

        {/* Wishlist Button */}
        <button
          type="button"
          aria-label="Add to wishlist"
          className="absolute right-3 top-3 rounded-full bg-white p-2 text-slate-500 shadow-sm transition hover:text-red-500"
        >
          <Heart size={18} />
        </button>

        {/* Product Image */}
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="h-full w-full object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Product Information */}
      <div className="flex flex-1 flex-col p-5">
        {/* Product ID */}
        <span className="mb-2 text-xs font-medium text-slate-400">
          Product #{id}
        </span>

        {/* Product Title */}
        <h2 className="line-clamp-2 min-h-12 text-base font-semibold leading-6 text-slate-800">
          {title}
        </h2>

        {/* Product Rating */}
        <div className="mt-3 flex flex-wrap items-center gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              size={15}
              className={
                star <= Math.round(rating.rate)
                  ? "fill-amber-400 text-amber-400"
                  : "text-slate-300"
              }
            />
          ))}

          <span className="ml-1 text-sm font-semibold text-slate-700">
            {rating.rate}
          </span>

          <span className="text-xs text-slate-500">
            ({rating.count} reviews)
          </span>
        </div>

        {/* Product Description */}
        <p className="mb-5 mt-3 line-clamp-2 text-sm leading-6 text-slate-500">
          {description}
        </p>

        {/* Price and Cart Button */}
        <div className="mt-auto border-t border-slate-100 pt-4">
          <p className="text-xs font-medium text-slate-500">Price</p>

          <h3 className="mt-1 text-2xl font-bold text-emerald-600">
            ${price.toFixed(2)}
          </h3>

          <button
            type="button"
            className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-700 active:scale-95"
          >
            <ShoppingCart size={18} />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
