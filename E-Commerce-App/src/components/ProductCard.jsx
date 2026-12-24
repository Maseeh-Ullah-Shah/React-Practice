import React, { useContext } from "react";
import { Ban, ShoppingCart, Star } from "lucide-react";
import { MyStore } from "../context/MyContext";
import { useNavigate } from "react-router";

const ProductCard = ({ product, isInCart }) => {
  console.log(isInCart)
  const navigate = useNavigate();
  console.log(isInCart?.quantity);
  const { title, price, description, category, image, rating } = product;
  const { setCartItems } = useContext(MyStore);
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Product Image Section */}
      <div
      onClick={()=>navigate(`/product/${product.id}`)}
      className="relative overflow-hidden bg-slate-50 p-6">
        {/* Product Category */}
        <span className="absolute left-3 top-3 z-10 rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold capitalize text-indigo-700">
          {category}
        </span>

        {/* Product Image */}
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="h-56 w-full object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Product Information */}
      <div className="flex flex-1 flex-col p-2">
        {/* Product Title */}
        <h2
          title={title}
          className="line-clamp-2 min-h-14 text-lg font-semibold leading-7 text-slate-800"
        >
          {title}
        </h2>

        {/* Product Rating */}
        <div className="mt-3 flex items-center gap-1">
          <Star size={18} className="fill-amber-400 text-amber-400" />

          <span className="text-sm font-semibold text-slate-700">
            {rating?.rate ?? "N/A"}
          </span>

          <span className="text-xs text-slate-500">
            ({rating?.count ?? 0} ratings)
          </span>
        </div>

        {/* Product Description */}
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-500">
          {description}
        </p>

        {/* Product Price and Cart Button */}
        <div className="mt-auto pt-1">
          <div className="border-t border-slate-200 pt-4">
            <p className="text-xs font-medium text-slate-500">Price</p>

            <h3 className=" text-2xl font-bold text-slate-900">
              ${price.toFixed(2)}
            </h3>
          </div>

          {/* Add to Cart Button */}
          <button
            disabled={isInCart?.quantity >= 1}
            onClick={() =>
              setCartItems((prev) => {
                return [...prev, { ...product, quantity: 1 }];
              })
            }
            type="button"
            className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-indigo-700 active:bg-indigo-800  disabled:bg-emerald-600
        disabled:cursor-not-allowed disabled:border  "
          >
            {isInCart?.quantity >= 1 ? <Ban size={18} /> : <ShoppingCart size={18} />}
            {isInCart?.quantity >= 1? "Added to Cart" : "Add to Cart"}
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
