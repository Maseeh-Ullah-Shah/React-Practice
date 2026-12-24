import React, { useContext } from "react";
import {
  ShoppingCart,
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Truck,
  LockKeyhole,
} from "lucide-react";
import { MyStore } from "../context/MyContext";

const Cart = () => {
  const { cartItems, setCartItems } = useContext(MyStore);
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3">
            <ShoppingCart size={32} className="text-indigo-600" />

            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Shopping Cart
            </h1>
          </div>

          <p className="mt-2 text-sm text-slate-500">
            Review your items before proceeding to checkout.
          </p>
        </div>

        {/* Main Cart Layout */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
          {/* LEFT SIDE - CART ITEMS */}
          <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm lg:col-span-2">
            {/* Cart Header */}
            <div className="flex items-center justify-between border-b border-slate-200 p-5">
              <h2 className="text-lg font-semibold text-slate-800">
                Cart Items ({cartItems.length})
              </h2>

              <button
                onClick={() => setCartItems([])}
                type="button"
                className="flex cursor-pointer items-center gap-2 text-sm font-medium text-red-500 hover:text-red-700"
              >
                <Trash2 size={16} />
                Clear Cart
              </button>
            </div>

            {/* Cart Products */}
            <div className="divide-y divide-slate-200 ">
              {cartItems.map((product) => (
                <div
                  key={product.id}
                  className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center"
                >
                  {/* Product Image */}
                  <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-lg border border-slate-100 bg-slate-50 p-2">
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  {/* Product Information */}
                  <div className="min-w-0 flex-1">
                    <h3 className="text-base font-semibold text-slate-800">
                      {product.title}
                    </h3>

                    <p className="mt-1 text-sm capitalize text-slate-500">
                      {product.category}
                      {product.brand && ` · ${product.brand}`}
                    </p>

                    <p className="mt-2 text-xs font-medium text-emerald-600">
                      {product.availabilityStatus}
                    </p>

                    {/* Quantity and Remove */}
                    <div className="mt-4 flex items-center gap-4">
                      {/* Quantity Controls */}
                      <div className="flex items-center overflow-hidden rounded-lg border border-slate-200">
                        <button
                          onClick={() => {
                            setCartItems((prev) => {
                              return prev.map((val) =>
                                val.id === product.id
                                  ? {
                                      ...product,
                                      quantity: product.quantity - 1,
                                    }
                                  : val,
                              );
                            });
                            console.log(product.quantity);
                          }}
                          type="button"
                          aria-label="Decrease quantity"
                          className="cursor-pointer p-2.5 text-slate-600 transition hover:bg-slate-100"
                        >
                          <Minus size={16} />
                        </button>

                        <span className="min-w-10 border-x border-slate-200 px-3 py-2 text-center text-sm font-semibold text-slate-800">
                          {product.quantity ?? 1}
                        </span>

                        <button
                          onClick={() => {
                            setCartItems((prev) => {
                              return prev.map((val) =>
                                val.id === product.id
                                  ? {
                                      ...product,
                                      quantity: product.quantity + 1,
                                    }
                                  : val,
                              );
                            });
                            console.log(product.quantity);
                          }}
                          type="button"
                          aria-label="Increase quantity"
                          className="cursor-pointer p-2.5 text-slate-600 transition hover:bg-slate-100"
                        >
                          <Plus size={16} />
                        </button>
                      </div>

                      {/* Remove Button */}
                      <button
                        type="button"
                        className="flex cursor-pointer items-center gap-1.5 text-sm text-red-500 transition hover:text-red-700"
                      >
                        <Trash2 size={16} />
                        Remove
                      </button>
                    </div>
                  </div>

                  {/* Product Price */}
                  <div className="sm:text-right">
                    <p className="text-xl font-bold text-slate-900">
                      ${product.price.toFixed(2)}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Price per item
                    </p>

                    <span className="mt-2 inline-block rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600">
                      {product.discountPercentage}% OFF
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Continue Shopping */}
            <div className="border-t border-slate-200 p-5">
              <button
                type="button"
                className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-800"
              >
                <ArrowLeft size={18} />
                Continue Shopping
              </button>
            </div>
          </section>

          {/* RIGHT SIDE - ORDER SUMMARY */}
          <aside className="space-y-5 lg:sticky lg:top-6">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold text-slate-900">
                Order Summary
              </h2>

              {/* Price Details */}
              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">Subtotal</span>
                  <span className="font-semibold text-slate-800">$0.00</span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">Shipping</span>
                  <span className="font-semibold text-emerald-600">Free</span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">Discount</span>
                  <span className="font-semibold text-slate-800">-$0.00</span>
                </div>
              </div>

              {/* Total Amount */}
              <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-5">
                <span className="font-semibold text-slate-800">
                  Total Amount
                </span>

                <span className="text-2xl font-bold text-slate-900">$0.00</span>
              </div>

              {/* Checkout Button */}
              <button
                type="button"
                className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
              >
                <LockKeyhole size={17} />
                Proceed to Checkout
                <ArrowRight size={17} />
              </button>

              <p className="mt-4 text-center text-xs text-slate-400">
                Secure and encrypted checkout
              </p>
            </div>

            {/* Shopping Benefits */}
            <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <Truck size={23} className="text-indigo-600" />

                <div>
                  <h4 className="text-sm font-semibold text-slate-800">
                    Free Shipping
                  </h4>
                  <p className="text-xs text-slate-500">
                    Delivery at your doorstep
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <ShieldCheck size={23} className="text-indigo-600" />

                <div>
                  <h4 className="text-sm font-semibold text-slate-800">
                    Secure Payment
                  </h4>
                  <p className="text-xs text-slate-500">
                    Your payment information is protected
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <ShoppingBag size={23} className="text-indigo-600" />

                <div>
                  <h4 className="text-sm font-semibold text-slate-800">
                    Quality Products
                  </h4>
                  <p className="text-xs text-slate-500">Shop with confidence</p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Cart;
