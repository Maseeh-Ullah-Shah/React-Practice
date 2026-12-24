import React from "react";
import {useForm} from "react-hook-form"

const CreateAccount = () => {
const {register,reset,handleSubmit,formState:{errors}} = useForm();
const formSubmit = (data)=>{
  console.log("data",data)
}
  return (
    <div className="min-h-screen bg-black p-3 sm:p-5">
      <div className="min-h-[calc(100vh-24px)] sm:min-h-[calc(100vh-40px)] rounded-[28px] bg-slate-100 px-4 py-8 sm:px-8">
        {/* Main Container */}
        <div className="mx-auto max-w-4xl rounded-3xl bg-white px-5 py-8 shadow-lg sm:px-10 sm:py-10">
          {/* Page Heading */}
          <div className="mb-7 text-center">
            <h1 className="text-2xl font-bold text-gray-800 sm:text-3xl">
              Create Your Account
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Sign up to get started with our platform
            </p>
          </div>

          <hr className="mb-7 border-gray-200" />

          {/* Form Card */}
          <div className="rounded-2xl bg-gray-50 p-5 sm:p-7">
            {/* Form Heading */}
            <div className="mb-5 border-b border-gray-200 pb-4">
              <h2 className="text-xl font-bold text-gray-800">
                Create Your Account
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Fill out the form below to create your new account
              </p>
            </div>

            {/* Form */}
            <form
            onSubmit={handleSubmit(formSubmit)}
            className="space-y-5">
              {/* First Name & Last Name */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-semibold text-gray-700">
                    First Name
                  </label>

                  <p className="mb-2 text-xs text-gray-400">
                    Enter your first name
                  </p>

                  <input
                  {...register("name",{
                    required:"First name is required."
                  })}
                    type="text"
                    placeholder="Enter first name"
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                  {errors.name && <p className="text-red-500">{errors.name.message}</p>}
                  <p className="mt-1.5 text-xs text-gray-500">
                    Your first name as it appears on documents
                  </p>
                </div>

                <div>
                  <label className="mb-1 block text-sm font-semibold text-gray-700">
                    Last Name
                  </label>

                  <p className="mb-2 text-xs text-gray-400">
                    Enter your last name
                  </p>

                  <input
                  {...register("lastName")}
                    type="text"
                    placeholder="Enter last name"
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />

                  <p className="mt-1.5 text-xs text-gray-500">
                    Your last name as it appears on documents
                  </p>
                </div>
              </div>

              {/* Email Address */}
              <div>
                <label className="mb-1 block text-sm font-semibold text-gray-700">
                  Email Address
                </label>

                <p className="mb-2 text-xs text-gray-400">
                  Provide a valid email address
                </p>

                <input
                {...register("email",{
                  required:"Email is required.",
                  pattern:{
                    value:/^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message:"Please enter a valid email address."
                  }
                })}
                  type="email"
                  placeholder="example@email.com"
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
                {errors.email && <p className="text-red-500">{errors.email.message}</p>}
                <p className="mt-1.5 text-xs text-gray-500">
                  Your email will be used to send you important notifications
                  via email
                </p>
              </div>

              {/* Password */}
              <div>
                <label className="mb-1 block text-sm font-semibold text-gray-700">
                  Create Password
                </label>

                <p className="mb-2 text-xs text-gray-400">
                  Choose a secure password
                </p>

                <input
                {...register("password",{
                  required:"Password is required.",
                  minLength:{
                    value:8,
                    message:"Password must be at least 8 characters."
                  },
                  pattern:{
                    value:/^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).+$/,
                    message:"Password must contain at least one uppercase letter and one special character",
                  }
                })}
                  type="password"
                  placeholder="Enter password"
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
                  {errors.password && <p className="text-red-500">{errors.password.message}</p>}
                <p className="mt-1.5 text-xs text-gray-500">
                  Password must be at least 8 characters for security
                </p>
              </div>

              <hr className="border-gray-200" />

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full rounded-lg bg-blue-600 px-5 py-3 text-sm font-bold text-white transition duration-200 hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200"
              >
                Create Account
              </button>

              <p className="text-center text-xs text-gray-500">
                Click the button above to create your account and complete
                registration
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateAccount;
