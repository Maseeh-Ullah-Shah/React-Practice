import React, { useState } from "react";

const Register = ({ setToggle,setUsers,users }) => {
  const [formData, setFormData] = useState({
    name:"",
    email:"",
    password:""
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    setUsers([...users,formData])
    console.log(users);
    setFormData({
      name:"",
      email:"",
      password:""
    })
  };
  return (
    <div className="flex flex-col  bg-white p-4 w-80 rounded-xl gap-6">
      <h1 className="text-black text-xl">Register</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <input
          onChange={handleChange}
          name="name"
          value={formData.name}
          className="border p-2 rounded-xl"
          type="text"
          placeholder="Name"
        />
        <input
          onChange={handleChange}
          name="email"
          value={formData.email}
          className="border p-2 rounded-xl"
          type="text"
          placeholder="Email"
        />
        <input
          onChange={handleChange}
          name="password"
          value={formData.password}
          className="border p-2 rounded-xl"
          type="password"
          placeholder="Password"
        />
        <button
          type="submit"
          className="bg-blue-700 rounded-xl p-2 text-white cursor-pointer hover:bg-blue-800"
        >
          Register
        </button>
      </form>
      <p>
        Already have an account ?{" "}
        <span
          onClick={() => setToggle((prev) => !prev)}
          className="text-blue-700 cursor-pointer"
        >
          Login here
        </span>
      </p>
    </div>
  );
};

export default Register;
