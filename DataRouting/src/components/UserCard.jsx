import React from "react";
import {
  Mail,
  Phone,
  MapPin,
  AtSign,
  Pencil,
  Trash2,
  Hash,
} from "lucide-react";

const UserCard = ({ user }) => {
  const { id, name, email, phone, username, address } = user;

  return (
    <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Top Banner */}
      <div className="relative h-24 bg-linear-to-r from-[#080F29] to-violet-700">
        {/* User ID */}
        <div className="absolute top-4 right-4 flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white">
          <Hash size={14} />
          {id}
        </div>

        {/* User Avatar */}
        <div className="absolute -bottom-10 left-1/2 flex h-20 w-20 -translate-x-1/2 items-center justify-center rounded-full border-4 border-white bg-violet-100 text-2xl font-bold uppercase text-violet-700 shadow-md">
          {name.firstname[0]}
          {name.lastname[0]}
        </div>
      </div>

      {/* User Information */}
      <div className="px-6 pt-13 pb-6">
        {/* Name and Username */}
        <div className="text-center">
          <h2 className="text-xl font-bold capitalize text-slate-800">
            {name.firstname} {name.lastname}
          </h2>

          <div className="mt-1 flex items-center justify-center gap-1 text-sm text-slate-500">
            <AtSign size={15} />
            <span>{username}</span>
          </div>
        </div>

        {/* Contact Details */}
        <div className="mt-5 space-y-4 border-t border-slate-100 pt-5">
          {/* Email */}
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-violet-50 p-2.5 text-violet-600">
              <Mail size={19} />
            </div>

            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-400">
                Email Address
              </p>

              <p className="truncate text-sm font-medium text-slate-700">
                {email}
              </p>
            </div>
          </div>

          {/* Phone */}
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
              <Phone size={19} />
            </div>

            <div>
              <p className="text-xs font-medium text-slate-400">Phone Number</p>

              <p className="text-sm font-medium text-slate-700">{phone}</p>
            </div>
          </div>

          {/* Address */}
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-600">
              <MapPin size={19} />
            </div>

            <div>
              <p className="text-xs font-medium text-slate-400">Address</p>

              <p className="text-sm font-medium capitalize text-slate-700">
                {address.number}, {address.street}, {address.city}
              </p>

              <p className="mt-0.5 text-xs text-slate-400">
                ZIP Code: {address.zipcode}
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex gap-3 border-t border-slate-100 pt-5">
          <button
            type="button"
            className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-violet-600 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-violet-700 active:scale-95"
          >
            <Pencil size={17} />
            Update
          </button>

          <button
            type="button"
            className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 py-2.5 text-sm font-semibold text-red-500 transition-all duration-300 hover:bg-red-500 hover:text-white active:scale-95"
          >
            <Trash2 size={17} />
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
