import { useEffect, useState } from "react";
import { axiosInstance } from "../config/axiosInstance"

export const useProducts = ()=>{
  const [isLoading, setIsLoading] = useState(true)
  const [products, setProducts] = useState([])
  //To fetch products from fakestore api
  const getAllProducts = async () => {
    try {
      const response = await axiosInstance.get("/products");
      setProducts(response.data);
      setIsLoading(false);
    } catch (error) {
      console.log("Error occur while fetching products from API",error)
    }
  }
  //To control the extra calling in every rendering of above function.
  useEffect(()=>{
    getAllProducts();
  },[])

  return {
    products,setIsLoading,setProducts,isLoading
  }
}
