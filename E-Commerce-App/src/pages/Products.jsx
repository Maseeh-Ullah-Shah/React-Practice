import React, { useContext, useEffect } from "react";
import { MyStore } from "../context/MyContext";
import ProductCard from "../components/ProductCard";
import axios from "axios";

const Products = () => {
  const { setProductsData, productsData, isCartOpen, cartItems } =
    useContext(MyStore);
  const getAllProducts = async () => {
    try {
      const response = await axios.get("https://fakestoreapi.com/products");
      setProductsData(response.data);
      console.log(response.data);
    } catch (error) {
      console.log("Error occur while fetching the product from an api.", error);
    }
  };
  useEffect(() => {
    getAllProducts();
  }, []);
  return (
    <div className="grid grid-cols-1 gap-4 p-4 md:grid-cols-2 lg:grid-cols-3">
      {productsData?.map((product) => {
        let isInCart = cartItems.find((val)=>val.id === product.id)
        return <ProductCard key={product.id} product={product} isInCart={isInCart} />
      }

      )}
    </div>
  );
};

export default Products;
