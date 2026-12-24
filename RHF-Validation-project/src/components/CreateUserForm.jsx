import {
  User,
  Mail,
  Phone,
  Hash,
  ImagePlus,
  X,
  UserPlus,
  ImagePlusIcon,
} from "lucide-react";
import { useForm } from "react-hook-form";

const CreateUserForm = ({
  setToggle,
  setUsers,
  register,
  reset,
  errors,
  handleSubmit,
  formData
}) => {
  return (
    <div className="min-h-screen bg-slate-100 p-4 sm:p-8">
      <div className="mx-auto max-w-3xl">
        {/* Form Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-800">Create New User</h1>
          <p className="mt-1 text-sm text-slate-500">
            Add a new user to your UserHub dashboard.
          </p>
        </div>

        {/* Form Card */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
          {/* Card Header */}
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-5">
            <h2 className="text-lg font-semibold text-slate-800">
              User Information
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Enter the user's details below.
            </p>
          </div>

          {/* Actual Form */}
          <form onSubmit={handleSubmit(formData)}>
            {/* Form Body */}
            <div className="space-y-5 p-6">
              {/* User ID */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  User ID
                </label>
                <div className="relative">
                  <Hash
                    className="absolute left-3 top-3 text-slate-400"
                    size={19}
                  />
                  <input
                    {...register("id", {
                      required: "Id is required.",
                      valueAsNumber: true,
                    })}
                    type="text"
                    placeholder="Enter user ID"
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  />
                  {errors.id && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.id.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Full Name */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Full Name
                </label>
                <div className="relative">
                  <User
                    className="absolute left-3 top-3 text-slate-400"
                    size={19}
                  />
                  <input
                    {...register("name", {
                      required: "Name is required.",
                    })}
                    type="text"
                    placeholder="Enter full name"
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>
                {errors.name && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.name.message}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Email Address
                </label>
                <div className="relative">
                  <Mail
                    className="absolute left-3 top-3 text-slate-400"
                    size={19}
                  />
                  <input
                    {...register("email", {
                      required: "Email is required.",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Please enter a valid email address.",
                      },
                    })}
                    type="email"
                    placeholder="example@email.com"
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>
                {errors.email && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Contact */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Contact Number
                </label>
                <div className="relative">
                  <Phone
                    className="absolute left-3 top-3 text-slate-400"
                    size={19}
                  />
                  <input
                    {...register("contact", {
                      required: "Phone number is required.",
                      pattern: {
                        value: /^(?:\+92|0)\s*3[0-9]{2}[\s-]?[0-9]{7}$/,
                        message: "Enter a valid Pakistani mobile number",
                      },
                    })}
                    type="tel"
                    placeholder="03001234567"
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>
                {errors.number && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.number.message}
                  </p>
                )}
              </div>

              {/* Profile Image */}
              {/* <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Profile Image
                </label>

                <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-6 py-8 transition hover:border-blue-400 hover:bg-blue-50/50">
                  <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-blue-100">
                    <ImagePlus size={27} className="text-blue-600" />
                  </div>

                  <p className="text-sm font-semibold text-slate-700">
                    Upload Profile Image
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    PNG, JPG or WEBP (Max 5MB)
                  </p>

                  <input
                    {...register("image", {
                      required: "Image is required.",
                      validate: {
                        fileSize: (files) =>
                          files[0]?.size <= 5 * 1024 * 1024 ||
                          "Image must be 5MB or smaller.",
                        fileType: (files) =>
                          ["image/jpeg", "image/png", "image/webp"].includes(
                            files[0]?.type,
                          ) || "Only JPG, PNG or WEBP images are allowed.",
                      },
                    })}
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    className="mt-4 w-full max-w-xs cursor-pointer text-xs text-slate-500 file:mr-3 file:rounded-lg file:border-0 file:bg-blue-600 file:px-4 file:py-2 file:font-semibold file:text-white hover:file:bg-blue-700"
                  />

                  {errors.image && (
                    <p className="mt-2 text-sm text-red-500">
                      {errors.image.message}
                    </p>
                  )}
                </div>
              </div> */}
              <div className="relative">
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Image URL
                </label>
                <ImagePlusIcon
                  size={27}
                  className="absolute left-1 top-10 text-slate-400"
                />
                <input
                  {...register("image", {
                    required: "Image is required.",
                  })}
                  type="url"
                  placeholder="Enter Image URL..."
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />
                {errors.image && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.image.message}
                  </p>
                )}
              </div>
            </div>

            {/* Form Footer */}
            <div className="flex flex-col-reverse gap-3 border-t border-slate-200 bg-slate-50 px-6 py-5 sm:flex-row sm:justify-end">
              <button
                onClick={() => setToggle((prev) => !prev)}
                type="button"
                className="cursor-pointer flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
              >
                <X size={17} />
                Cancel
              </button>

              <button
                type="submit"
                className="flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700"
              >
                <UserPlus size={17} />
                Create User
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateUserForm;
