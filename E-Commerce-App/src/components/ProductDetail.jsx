import axios from "axios";
import {
  ShoppingCart,
  Heart,
  Star,
  Minus,
  Plus,
  Truck,
  ShieldCheck,
  RotateCcw,
  ChevronRight,
  CheckCircle2,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useParams } from "react-router";

const ProductDetail = () => {
  const [singleProductData, setSingleProductData] = useState({});
  const { id } = useParams();
  const getSingleProduct = async () => {
    try {
      const response = await axios.get(
        `https://fakestoreapi.com/products/${id}`,
      );
      setSingleProductData(response.data);
      console.log(response.data);
    } catch (error) {
      console.log("Detail Single api error...", error);
    }
  };
  useEffect(() => {
    getSingleProduct();
  }, []);
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Breadcrumb Navigation */}

        <div className="mb-8 flex flex-wrap items-center gap-2 text-sm text-slate-500">
          <span className="cursor-pointer hover:text-indigo-600">Home</span>

          <ChevronRight size={15} />

          <span className="cursor-pointer hover:text-indigo-600">Products</span>

          <ChevronRight size={15} />

          <span className="capitalize">{singleProductData.category}</span>

          <ChevronRight size={15} />

          <span className="font-medium text-slate-800">Product Details</span>
        </div>

        {/* Main Product Container */}

        <div className="grid grid-cols-1 gap-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:grid-cols-2 lg:gap-12 lg:p-10">
          {/* LEFT SIDE - Product Image */}

          <div className="relative flex min-h-[350px] items-center justify-center rounded-2xl border border-slate-100 bg-white p-10 lg:min-h-[500px]">
            <button
              type="button"
              className="absolute right-4 top-4 rounded-full border border-slate-200 bg-white p-3 text-slate-500 transition hover:bg-red-50 hover:text-red-500"
            >
              <Heart size={22} />
            </button>

            <img
              src={singleProductData.image}
              alt={singleProductData.title}
              className="h-[300px] w-full object-contain transition-transform duration-500 hover:scale-105 lg:h-[420px]"
            />
          </div>

          {/* RIGHT SIDE - Product Information */}

          <div className="flex flex-col justify-center">
            {/* Category */}

            <span className="mb-3 w-fit rounded-full bg-indigo-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-600">
              {singleProductData.category}
            </span>

            {/* Product Title */}

            <h1 className="text-2xl font-bold leading-tight text-slate-900 sm:text-3xl lg:text-4xl">
              {singleProductData.title}
            </h1>

            {/* Product Rating */}

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }, (_, index) => (
                  <Star
                    key={index}
                    size={19}
                    className={
                      index < Math.round(singleProductData.rating?.rate ?? 0)
                        ? "fill-amber-400 text-amber-400"
                        : "text-slate-300"
                    }
                  />
                ))}
              </div>

              <span className="font-semibold text-slate-700">
                {singleProductData.rating?.rate}
              </span>

              <span className="text-sm text-slate-500">
                ({singleProductData.rating?.count} reviews)
              </span>
            </div>

            {/* Product Price */}

            <div className="mt-6">
              <h2 className="text-4xl font-bold text-indigo-600">
                ${Number(singleProductData.price).toFixed(2)}
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Inclusive of all taxes
              </p>
            </div>

            {/* Availability */}

            <div className="mt-4 flex items-center gap-2 text-sm font-medium text-emerald-600">
              <CheckCircle2 size={18} />
              In Stock — Ready to Ship
            </div>

            <hr className="my-6 border-slate-200" />

            {/* Description */}

            <div>
              <h3 className="mb-3 text-lg font-semibold text-slate-800">
                Product Description
              </h3>

              <p className="text-sm leading-7 text-slate-600 sm:text-base">
                {singleProductData.description}
              </p>
            </div>

            {/* Quantity Selector */}

            <div className="mt-7">
              <h3 className="mb-3 text-sm font-semibold text-slate-800">
                Quantity
              </h3>

              <div className="flex w-fit items-center overflow-hidden rounded-xl border border-slate-300">
                <button
                  type="button"
                  className="p-3 text-slate-600 transition hover:bg-slate-100"
                >
                  <Minus size={18} />
                </button>

                <span className="min-w-12 border-x border-slate-200 px-5 py-3 text-center font-semibold text-slate-800">
                  1
                </span>

                <button
                  type="button"
                  className="p-3 text-slate-600 transition hover:bg-slate-100"
                >
                  <Plus size={18} />
                </button>
              </div>
            </div>

            {/* Action Buttons */}

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-4 font-semibold text-white shadow-sm transition hover:bg-indigo-700 active:scale-95"
              >
                <ShoppingCart size={21} />
                Add to Cart
              </button>

              <button
                type="button"
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-indigo-600 px-6 py-4 font-semibold text-indigo-600 transition hover:bg-indigo-50 active:scale-95"
              >
                <Zap size={20} />
                Buy Now
              </button>
            </div>

            {/* Additional Information */}

            <div className="mt-6 space-y-2 text-sm text-slate-500">
              <p>
                Product ID:
                <span className="ml-2 font-medium text-slate-700">#{id}</span>
              </p>

              <p>
                Category:
                <span className="ml-2 font-medium capitalize text-slate-700">
                  {singleProductData.category}
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Service Information Section */}

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {/* Delivery */}

          <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
              <Truck size={27} />
            </div>

            <div>
              <h3 className="font-semibold text-slate-800">Free Delivery</h3>

              <p className="mt-1 text-sm text-slate-500">On orders over $50</p>
            </div>
          </div>

          {/* Secure Payment */}

          <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
              <ShieldCheck size={27} />
            </div>

            <div>
              <h3 className="font-semibold text-slate-800">Secure Payment</h3>

              <p className="mt-1 text-sm text-slate-500">
                Safe and protected checkout
              </p>
            </div>
          </div>

          {/* Return Policy */}

          <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
              <RotateCcw size={27} />
            </div>

            <div>
              <h3 className="font-semibold text-slate-800">Easy Returns</h3>

              <p className="mt-1 text-sm text-slate-500">
                30-day return policy
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
