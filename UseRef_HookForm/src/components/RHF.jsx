import React from "react";
import { useForm } from "react-hook-form";

const RHF = () => {
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const formData = (data)=>{
    console.log(data);
  }
  return (
    <div className="h-screen bg-gray-300 p-4">
      <h1>React Hook Form</h1>
      <form
      onSubmit={handleSubmit(formData)}
      className="flex flex-col gap-3 bg-white w-[60%] p-3 rounded-xl ">
        <input
        {...register("productName")}
          className="rounded-xl border border-black p-2 bg-gray-200"
          type="text"
          placeholder="Product Name"
        />
        <input
        {...register("price")}
          className="rounded-xl border border-black p-2 bg-gray-200"
          type="number"
          placeholder="Price"
        />

        <input
        {...register("category")}
          className="rounded-xl border border-black p-2 bg-gray-200"
          type="text"
          placeholder="Category"
        />
        <input
        {...register("image")}
          className="rounded-xl border border-black p-2 bg-gray-200"
          type="file"
          accept="image/*"
          placeholder="Image"
        />
        <button className="bg-green-500 rounded-lg p-2 text-white cursor-pointer hover:bg-green-600">
          CREATE
        </button>
      </form>
    </div>
  );
};

export default RHF;
