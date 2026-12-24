import React from "react";
import { useForm } from "react-hook-form";

const ProductForm = () => {
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm();
  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-5">
          {/* LEFT COLUMN */}
          <div className="space-y-5 lg:col-span-3">
            {/* GENERAL INFORMATION */}
            <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="mb-5 text-base font-semibold text-gray-800">
                General Information
              </h2>

              {/* Product Name */}
              <div className="mb-4">
                <label className="mb-1.5 block text-sm text-gray-500">
                  Product Name
                </label>

                <input
                  {...register("productName", {
                    required: "Product Name is required.",
                    minLength: {
                      value: 3,
                      message:
                        "Product Name must be at least minimum 3 characters.",
                    },
                  })}
                  type="text"
                  defaultValue="Xiaomi Watch 2 Pro"
                  placeholder="Enter product name"
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-indigo-400"
                />
                {errors.productName && (
                  <p className="text-red-500">{errors.productName.message}</p>
                )}
              </div>

              {/* Description */}
              <div>
                <label className="mb-1.5 block text-sm text-gray-500">
                  Description
                </label>

                <textarea
                  placeholder="Enter description"
                  {...register("description", {
                    required: "Description is required.",
                    minLength: {
                      value: 10,
                      message: "Minimum 10 characters are required.",
                    },
                  })}
                  rows="4"
                  defaultValue="Xiaomi Watch 2 Pro supports 19 professional fitness modes such as for basketball, tennis, swimming, and HIIT, and also for nearly 100 additional fitness modes. Accurately monitor and analyze important data, such as heart rate, average pace, and calories burned, for more efficient exercise. Waterproof 5 ATM* Suitable for swimming."
                  className="w-full resize-none rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm leading-relaxed text-gray-700 outline-none focus:border-indigo-400"
                />
              </div>
              {errors.description && (
                <p className="text-red-500">{errors.description.message}</p>
              )}
            </section>

            {/* PRICING */}
            <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="mb-5 text-base font-semibold text-gray-800">
                Pricing
              </h2>

              {/* Base Price */}
              <div className="mb-4">
                <label className="mb-1.5 block text-sm text-gray-500">
                  Base Price
                </label>

                <div className="flex items-center rounded-lg border border-gray-200 bg-gray-50 px-3">
                  <span className="text-sm text-gray-400">$</span>

                  <input
                    {...register("price", {
                      required: "Price is required.",
                      min: {
                        value: 1,
                        message: "Minimum value is 1",
                      },
                    })}
                    type="number"
                    defaultValue="118.89"
                    placeholder="Enter price"
                    className="w-full bg-transparent px-2 py-2.5 text-sm text-gray-700 outline-none"
                  />
                </div>
                {errors.price && (
                  <p className="text-red-500">{errors.price.message}</p>
                )}
              </div>

              {/* Discount */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm text-gray-500">
                    Discount Percentage (%)
                  </label>

                  <input
                    {...register("discount", {
                      min: {
                        value: 0,
                        message: "Minimum value is 0",
                      },
                      max: {
                        value: 100,
                        message: "Maxiimum value not be greater than 100",
                      },
                    })}
                    type="number"
                    defaultValue="25"
                    placeholder="Enter discount"
                    className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm outline-none focus:border-indigo-400"
                  />
                  {errors.discount && (
                    <p className="text-red-500">{errors.discount.message}</p>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-sm text-gray-500">
                    Discount Type
                  </label>

                  <div className="relative">
                    <select
                      defaultValue=""
                      className="w-full appearance-none rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-gray-500 outline-none focus:border-indigo-400"
                    >
                      <option value="" disabled>
                        Select a discount type
                      </option>
                      <option>Percentage</option>
                      <option>Fixed Amount</option>
                    </select>

                    <span className="pointer-events-none absolute right-3 top-3 text-xs text-gray-400">
                      ▼
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* INVENTORY */}
            <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="mb-5 text-base font-semibold text-gray-800">
                Inventory
              </h2>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 block text-sm text-gray-600">
                    SKU
                  </label>

                  <input
                    type="text"
                    defaultValue="113902"
                    placeholder="Enter SKU"
                    className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm outline-none focus:border-indigo-400"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm text-gray-600">
                    Barcode
                  </label>

                  <input
                    {...register("barcode", {
                      required: "Barcode is required.",
                      pattern: {
                        value: /^[0-9]+$/,
                        message: "Barcode is required.",
                      },
                    })}
                    type="text"
                    defaultValue="0924289012"
                    placeholder="Enter barcode"
                    className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm outline-none focus:border-indigo-400"
                  />
                  {errors.barcode && (
                    <p className="text-red-500">{errors.barcode.message}</p>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-sm text-gray-600">
                    Quantity
                  </label>

                  <input
                    {...register("quantity", {
                      min: {
                        value: 1,
                        message: "Minimum value must be at least 1",
                      },
                    })}
                    type="number"
                    placeholder="Type product quantity"
                    className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm outline-none focus:border-indigo-400"
                  />
                  {errors.quantity && (
                    <p className="text-red-500">{errors.quantity.message}</p>
                  )}
                </div>
              </div>
            </section>

            {/* VARIATION */}
            <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="mb-5 text-base font-semibold text-gray-800">
                Variation
              </h2>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm text-gray-500">
                    Variation Type
                  </label>

                  <select
                    defaultValue=""
                    className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm outline-none"
                  >
                    <option value="" disabled>
                      Select variation type
                    </option>
                    <option>Color</option>
                    <option>Size</option>
                    <option>Material</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm text-gray-500">
                    SKU Variation
                  </label>

                  <input
                    {...register("sku", {
                      required: "Minimum 5 characters are required.",
                    })}
                    type="text"
                    placeholder="Enter SKU variation"
                    className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm outline-none focus:border-indigo-400"
                  />
                  {errors.sku && (
                    <p className="text-red-500">{errors.sku.message}</p>
                  )}
                </div>
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-5 lg:col-span-2">
            {/* PRODUCT MEDIA */}
            <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="mb-5 text-base font-semibold text-gray-800">
                Product Media
              </h2>

              <label className="mb-2 block text-sm text-gray-500">
                Photo Product
              </label>

              <div className="rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 p-4">
                <div className="grid grid-cols-3 gap-3">
                  <div className="flex aspect-square items-center justify-center overflow-hidden rounded-lg bg-white p-2">
                    <img
                      src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300"
                      alt="Product watch"
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <div className="flex aspect-square items-center justify-center overflow-hidden rounded-lg bg-white p-2">
                    <img
                      src="https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=300"
                      alt="Smart watch"
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <div className="flex aspect-square items-center justify-center overflow-hidden rounded-lg bg-white p-2">
                    <img
                      src="https://images.unsplash.com/photo-1544117519-31a4b719223d?w=300"
                      alt="Smart watch on wrist"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                <div className="mt-3 flex justify-center">
                  <button
                    type="button"
                    className="rounded-lg border border-indigo-500 px-4 py-2 text-xs font-medium text-indigo-600 transition hover:bg-indigo-50"
                  >
                    Add More Image
                  </button>
                </div>
              </div>
            </section>

            {/* CATEGORY */}
            <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="mb-5 text-base font-semibold text-gray-800">
                Category
              </h2>

              {/* Product Category */}
              <div className="mb-4">
                <label className="mb-1.5 block text-sm text-gray-500">
                  Product Category
                </label>

                <select
                  {...register("category", {
                    required: "Select at least one category.",
                  })}
                  defaultValue="Electronics"
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-indigo-400"
                >
                  <option>Electronics</option>
                  <option>Clothing</option>
                  <option>Books</option>
                  <option>Furniture</option>
                  <option>Accessories</option>
                </select>
                {errors.category && (
                  <p className="text-red-500">{errors.category.message}</p>
                )}
              </div>

              {/* Product Tags */}
              <div>
                <label className="mb-1.5 block text-sm text-gray-500">
                  Product Tags
                </label>

                <select
                  defaultValue="Internet Of Things"
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-indigo-400"
                >
                  <option>Clothing</option>
                  <option>Toys</option>
                  <option>Internet Of Things</option>
                  <option>Books & Stationaries</option>
                  <option>Art Supplies</option>
                </select>
              </div>

              {/* Static Tags Dropdown Preview */}
              <div className="mt-4 rounded-xl border border-gray-200 bg-white p-4 shadow-lg">
                <h3 className="mb-4 text-sm font-semibold text-gray-800">
                  Product Tags
                </h3>

                <div className="space-y-3">
                  {[
                    "Clothing",
                    "Toys",
                    "Internet Of Things",
                    "Books & Stationaries",
                    "Art Supplies",
                  ].map((tag, index) => (
                    <label
                      key={tag}
                      className="flex items-center gap-2 text-sm text-gray-500"
                    >
                      <input
                        {...register("productTag", {
                          required: "Select at least one tag.",
                        })}
                        type="radio"
                        name="productTag"
                        defaultChecked={index === 2}
                        className="h-4 w-4 accent-indigo-600"
                      />
                      {errors.productTag && (
                        <p className="text-red-500">
                          {errors.productTag.message}
                        </p>
                      )}
                      {tag}
                    </label>
                  ))}
                </div>

                <div className="mt-5 flex justify-end">
                  <button
                    type="button"
                    className="cursor-pointer rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700"
                  >
                    Select Tags
                  </button>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductForm;
