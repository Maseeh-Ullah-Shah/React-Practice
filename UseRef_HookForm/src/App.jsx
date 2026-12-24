import React, { useRef, useState } from "react";

const App = () => {
  const [product, setProduct] = useState();
  // const nameRef = useRef();
  // const priceRef = useRef();
  // const catRef = useRef();
  // const imageRef = useRef();
  const formRef = useRef({});
  const handleClick = (e) => {
    e.preventDefault();
    // console.log(nameRef.current.value);
    // console.log(priceRef.current.value);
    // console.log(catRef.current.value);
    // console.log(imageRef.current.value);
    // console.log(formRef.current.productName.value);
    // console.log(formRef.current.price.value);
    // console.log(formRef.current.category.value);
    // console.log(formRef.current.image.value);
    let obj = {
      productName: formRef.current.productName.value,
      price: formRef.current.price.value,
      category: formRef.current.category.value,
      image: formRef.current.image.value,
    };
    setProduct(obj);
  };
  console.log(product);
  return (
    <div className="h-screen bg-gray-300 p-4">
      <h1>Use Ref in React...</h1>
      <form
        onSubmit={handleClick}
        className="flex flex-col gap-3 bg-white w-[60%] p-3 rounded-xl "
      >
        <input
          // ref={(e)=>{nameRef.current = e}}
          ref={(e) => (formRef.current.productName = e)}
          className="rounded-xl border border-black p-2 bg-gray-200"
          type="text"
          placeholder="Product Name"
        />
        <input
          // ref={(e)=>{priceRef.current = e}}
          ref={(e) => (formRef.current.price = e)}
          className="rounded-xl border border-black p-2 bg-gray-200"
          type="number"
          placeholder="Price"
        />
        <span className="text-sm">Select a category</span>
        <select
          // ref={(e)=>{catRef.current = e}}
          ref={(e) => (formRef.current.category = e)}
          className="border boder-black p-2 rounded-xl bg-gray-200 "
        >
          <option value="MENS">Men</option>
          <option value="WOMENS">Women</option>
          <option value="OTHERS">Others</option>
        </select>
        <input
          ref={(e) => (formRef.current.image = e)}
          // ref={(e)=>{imageRef.current = e}}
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

export default App;
