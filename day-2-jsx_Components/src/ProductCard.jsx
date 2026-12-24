const ProductCard = ({ product}) => {
  const {name,category,price,description,isAvailable} = product
  return (
    <div>
      <h3>{category}</h3>
      <h1>{name}</h1>
      <p>{description}</p>
      <h2>${price}</h2>
      {isAvailable? <p>In Stock</p> : <p>Out of Stock</p>}
      <button disabled = {!isAvailable} >
        {isAvailable? "Add to Cart" : "Unavailable"}
      </button>
    </div>
  );
};

export default ProductCard;
