import React from 'react'
import ShoppingCart from './ShoppingCart';

const App = () => {
    const product = {
    id: 1,
    name: "Wireless Headphones",
    price: 50,
  };
  return (
   <ShoppingCart product = {product} />
  )
}

export default App
