import React from "react";
import Navbar from "./components/Navbar";
import UserCard from "./components/UserCard";
import { useState } from "react";
import CreateUserForm from "./components/CreateUserForm";
import { useForm } from "react-hook-form";
import { useId } from "react";
const App = () => {
  const [userId, setUserId] = useState(null);
  const {
    register,
    reset,
    formState: { errors },
    handleSubmit,
  } = useForm({
    defaultValues: { id: "", name: "", email: "", contact: "", image: "" },
  });
  const [users, setUsers] = useState(()=>{
    return JSON.parse(localStorage.getItem("users"))  || [];
  });
  const [toggle, setToggle] = useState(false);
  //onSubmit
  const formData = (data) => {
    console.log("mein form data mein ho", userId);
    if (userId !== null) {
      let updateUser = users.map((user)=>user.id === userId ? {...user,...data}:user);
      localStorage.setItem("users",JSON.stringify(updateUser));
      setUsers(updateUser);
      setUserId(null);
    } else {
      let newUsers = [...users,data];
      localStorage.setItem("users",JSON.stringify(newUsers));
      setUsers(newUsers);
    }

    setToggle((prev) => !prev);
    reset({ id: "", name: "", email: "", contact: "", image: "" });
  };
  //To delete a user.
  const deleteUser = (userId) => {
    let deleteUser = users.filter((user)=>user.id !== Number(userId));
    setUsers(deleteUser);
  };

  const updateUser = (id) => {
    setUserId(Number(id));
    const foundUser = users.find((user) => user.id === Number(id));
    if (!foundUser) return;
    setToggle((prev) => !prev);
    reset({
      id: foundUser.id,
      name: foundUser.name,
      email: foundUser.email,
      contact: foundUser.contact,
      image: foundUser.image,
    });
  };
  return (
    <div className="min-h-screen bg-gray-600 p-2">
      <Navbar setToggle={setToggle} />
      {toggle ? (
        <div className="flex flex-wrap gap-3 p-2">
          {users?.map((user) => {
            return (
              <UserCard
                user={user}
                key={user.id}
                deleteUser={deleteUser}
                updateUser={updateUser}
              />
            );
          })}
        </div>
      ) : (
        <div>
          <CreateUserForm
            setToggle={setToggle}
            setUsers={setUsers}
            register={register}
            reset={reset}
            formData={formData}
            handleSubmit={handleSubmit}
            errors={errors}
          />
        </div>
      )}
    </div>
  );
};

export default App;
