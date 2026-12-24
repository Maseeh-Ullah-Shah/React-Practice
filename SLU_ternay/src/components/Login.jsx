import React from "react";

const Login = ({setToggle}) => {
  
  return (
    <div className="flex flex-col  bg-white p-4 w-80 rounded-xl gap-6">
      <h1 className="text-black text-xl">Login</h1>
      <form  className="flex flex-col gap-6">
        <input
          className="border p-2 rounded-xl"
          type="text"
          placeholder="Email"
        />
        <input
          className="border p-2 rounded-xl"
          type="text"
          placeholder="Password"
        />
        <button
         type="submit" className="bg-blue-700 rounded-xl p-2 text-white cursor-pointer hover:bg-blue-800">
          Login
        </button>
      </form>
      <p>
        Didn't have an account ?{" "}
        <span
        onClick={()=>setToggle((prev)=>!prev)}
        className="text-blue-700 cursor-pointer">Register here</span>
      </p>
    </div>
  );
};

export default Login;
