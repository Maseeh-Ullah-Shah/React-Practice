import React, { useContext } from 'react'
import Navbar from './components/Navbar'
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import axios from 'axios';
import { useEffect } from 'react';
import { MyStore } from './context/MyContext';
import AppRoutes from './routes/AppRoutes';

const App = () => {
  const {setProductsData,productsData,isCartOpen,cartItems} = useContext(MyStore);
const getAllProducts = async () => {
  try {
    const response = await axios.get("https://fakestoreapi.com/products");
    setProductsData(response.data)
    console.log(response.data);
  } catch (error) {
    console.log("Error occur while fetching the product from an api.",error)
  }
}
useEffect(()=>{
  getAllProducts();
},[])
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      <Navbar />
      <AppRoutes />

    </div>
  )
}

export default App
