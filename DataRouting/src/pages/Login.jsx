import React, { useContext } from "react";
import { Mail, LockKeyhole, LogIn, ShoppingBag } from "lucide-react";
import { data, NavLink, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { Auth } from "../context/AuthContext";
import { toast } from "react-toastify";

const Login = () => {
  const navigate = useNavigate();

  const { loggedInUser, setLoggedInUser, registerUsers } = useContext(Auth);
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const formSubmit = (data) => {
    const user = registerUsers.find(
      (val) => val.email === data.email && val.password === data.password,
    );
    if (
      data.email === loggedInUser.email &&
      data.password === loggedInUser.password
    ) {
      localStorage.setItem("loggedInUser", JSON.stringify(data));
      setLoggedInUser(data);
      toast.success("User logged in successfully...");
      navigate("/main");
    } else if (user) {
      localStorage.setItem("loggedInUser", JSON.stringify(data));
      setLoggedInUser(data);
      toast.success("User logged in successfully...");
      navigate("/main"); 
    } else {
      toast.error("Invalid Email or Password");
    }
    reset();
  };
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-lg">
        {/* Login Header */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-600 text-white">
            <ShoppingBag size={28} />
          </div>

          <h1 className="text-3xl font-bold text-slate-900">Welcome Back</h1>

          <p className="mt-2 text-sm text-slate-500">
            Sign in to continue to ShopHub
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit(formSubmit)} className="space-y-5">
          {/* Email Field */}
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Email Address
            </label>

            <div className="relative">
              <Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

              <input
                {...register("email", {
                  required: "Email is required.",
                })}
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                autoComplete="email"
                className="w-full rounded-lg border border-slate-300 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
              {errors.email && (
                <p className="text-red-500">{errors.email.message}</p>
              )}
            </div>
          </div>

          {/* Password Field */}
          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Password
            </label>

            <div className="relative">
              <LockKeyhole className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

              <input
                {...register("password", {
                  required: "Password is required.",
                })}
                type="password"
                id="password"
                name="password"
                placeholder="Enter your password"
                autoComplete="current-password"
                className="w-full rounded-lg border border-slate-300 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
              {errors.password && (
                <p className="text-red-500">{errors.password.message}</p>
              )}
            </div>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-indigo-600 py-3 font-semibold text-white transition-colors hover:bg-indigo-700"
          >
            <LogIn size={19} />
            Sign In
          </button>
        </form>

        {/* Register Link */}
        <div className="mt-7 border-t border-slate-200 pt-6 text-center">
          <p className="text-sm text-slate-500">
            Don't have an account?{" "}
            <NavLink
              to="/register"
              className="font-semibold text-indigo-600 hover:text-indigo-800 hover:underline"
            >
              Register here
            </NavLink>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
