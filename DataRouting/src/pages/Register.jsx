import React, { useContext } from "react";
import { data, NavLink, useNavigate } from "react-router";
import { User, Mail, Lock, UserPlus } from "lucide-react";
import { useForm } from "react-hook-form";
import { Auth } from "../context/AuthContext";
import { toast } from "react-toastify";

const Register = () => {
  const navigate = useNavigate();
  const { registerUsers, setRegisterUsers, setLoggedInUser, loggedInUser } =
    useContext(Auth);
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const formSubmit = (data) => {
    const user = registerUsers.find(
      (val) => val.email === data.email && val.name === data.name,
    );
    if (!user) {
      let arr = [...registerUsers, data];
      localStorage.setItem("registerUsers", JSON.stringify(arr));
      setRegisterUsers(arr);
      localStorage.setItem("loggedInUser", JSON.stringify(data));
      setLoggedInUser(data);
      toast.success("User registered successfully.");
      navigate("/main");
    } else if (
      user.email === loggedInUser.email &&
      user.password === loggedInUser.password
    ) {
      navigate("/main");
    } else {
      toast.error("User already exist!Please Login");
    }
    reset();
  };
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      {/* Form Header */}

      <div className="mb-8">
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
          <UserPlus size={26} />
        </div>

        <h1 className="text-3xl font-bold text-slate-900">Create Account</h1>

        <p className="mt-2 text-sm text-slate-500">
          Enter your details to create your ShopHub account.
        </p>
      </div>

      {/* Register Form */}

      <form onSubmit={handleSubmit(formSubmit)} className="space-y-5">
        {/* Name Field */}

        <div>
          <label
            htmlFor="name"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Full Name
          </label>

          <div className="relative">
            <User
              size={20}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              {...register("name", {
                required: "Name is required.",
              })}
              type="text"
              id="name"
              name="name"
              placeholder="Enter your full name"
              className="w-full rounded-lg border border-slate-300 py-3 pl-11 pr-4 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
            {errors.name && (
              <p className="text-red-500">{errors.name.message}</p>
            )}
          </div>
        </div>

        {/* Email Field */}

        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Email Address
          </label>

          <div className="relative">
            <Mail
              size={20}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              {...register("email", {
                required: "Email is required.",
              })}
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              className="w-full rounded-lg border border-slate-300 py-3 pl-11 pr-4 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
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
            <Lock
              size={20}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              {...register("password", {
                required: "Password is required.",
              })}
              type="password"
              id="password"
              name="password"
              placeholder="Enter your password"
              className="w-full rounded-lg border border-slate-300 py-3 pl-11 pr-4 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
            {errors.password && (
              <p className="text-red-500">{errors.password.message}</p>
            )}
          </div>
        </div>

        {/* Register Button */}

        <button
          type="submit"
          className="w-full cursor-pointer rounded-lg bg-indigo-600 py-3 font-semibold text-white transition hover:bg-indigo-700"
        >
          Create Account
        </button>
      </form>

      {/* Login Navigation */}

      <p className="mt-6 text-center text-sm text-slate-500">
        Already have an account?{" "}
        <NavLink
          to="/login"
          className="font-semibold text-indigo-600 hover:underline"
        >
          Sign In
        </NavLink>
      </p>
    </div>
  );
};

export default Register;
