function ProductCard({name, description, price}){
  return (
    <div className="product-card">
      <div className="product-image">Product image</div>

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