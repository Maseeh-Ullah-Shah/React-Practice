import ProductList from "./ProductList";

const App = () => {
  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      description: "Best Headphone for singing Music ",
      category: "Electronics",
      price: 49.99,
      isAvailable: true,
    },
    {
      id: 2,
      name: "Mechanical Keyboard",
      description: "Best Keyboard for fast typing",
      price: 79.99,
      category: "Accessories",
      isAvailable: false,
    },
    {
      id: 3,
      name: "Gaming Mouse",
      description: "Mouse which is best for Gaming.",
      category: "Electronics",
      price: 29.99,
      isAvailable: true,
    },
  ];

  return (
    <>
      <ProductList products={products} />
    </>
  );
};

export default App;
