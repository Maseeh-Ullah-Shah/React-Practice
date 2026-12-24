import React from "react";
import { Mail, Phone, Trash2, Pencil } from "lucide-react";

const UserCard = ({ user, deleteUser, updateUser }) => {
  return (
    <div className="group w-full max-w-sm overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Top Section */}
      <div className="h-20 bg-gradient-to-r from-blue-700 to-indigo-500"></div>

      {/* Profile Image */}
      <div className="-mt-5 flex justify-center">
        <img
          src={user.image}
          alt={user.name}
          className="h-24 w-24 rounded-full border-4 border-white object-cover shadow-md"
        />
      </div>

      {/* User Information */}
      <div className="px-5 pb-5 pt-3 text-center">
        <h2 className="text-xl font-bold text-slate-800">{user.name}</h2>

        <p className="mt-1 text-xs font-medium uppercase tracking-wider text-blue-600">
          User Account
        </p>

        {/* Email */}
        <div className="mt-5 flex items-center gap-3 rounded-lg bg-slate-50 p-3 text-left">
          <Mail size={18} className="shrink-0 text-blue-600" />
          <p className="truncate text-sm text-slate-600">{user.email}</p>
        </div>

        {/* Contact */}
        <div className="mt-2 flex items-center gap-3 rounded-lg bg-slate-50 p-3 text-left">
          <Phone size={18} className="shrink-0 text-blue-600" />
          <p className="text-sm text-slate-600">{user.contact}</p>
        </div>

        {/* Action Buttons */}
        <div className="mt-5 grid grid-cols-2 gap-3">
          <button
            onClick={() => deleteUser(user.id)}
            type="button"
            className="cursor-pointer flex items-center justify-center gap-2 rounded-lg bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-600 hover:text-white"
          >
            <Trash2 size={16} />
            Delete
          </button>

          <button
            onClick={() => updateUser(user.id)}
            type="button"
            className="cursor-pointer flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <Pencil size={16} />
            Update
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
