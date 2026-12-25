import React, { useEffect, useState } from "react";
import axios from "axios";
import { Users } from "lucide-react";
import UserCard from "../components/UserCard";

const User = () => {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true)
  const getUsers = async () => {
    const response = await axios.get("https://fakestoreapi.com/users");
    console.log(response.data);
    setIsLoading(false);
    setUsers(response.data);
  };
  useEffect(() => {
    getUsers();
  }, []);
if(isLoading) return <h1 className="text-4xl">Loading users...</h1>
  return (
    <div className="w-full">
      {/* Page Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-800">
            User Management
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            View and manage all registered users.
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-violet-100 bg-violet-50 px-5 py-3">
          <Users size={22} className="text-violet-600" />

          <span className="font-semibold text-violet-700">
            {users.length} Users
          </span>
        </div>
      </div>

      {/* User Cards */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {users.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
};

export default User;
