function ProductCard({name, description, price, image}){
  return (
    <div className="product-card">
      <div className="product-image">
        <img src={image} alt={name}/>
      </div>

      <div className="product-info">
        <h3>{name}</h3>
        <p>{description}</p>
        <p className="product-price">{price}</p>

        <button>View Product</button>
      </div>
    </div>
  );
}

export default ProductCard;