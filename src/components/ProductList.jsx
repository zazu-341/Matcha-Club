import { useState } from "react";
import ProductCard from "./ProductCard";
import SearchBar from "./SearchBar";



function ProductList({products}){
    const[searchTerm,setSearchTerm] = useState("");

    const filteredProducts = products.filter((product)=>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
);

return (
  <div className="product-list">

    <SearchBar
      searchTerm={searchTerm}
      setSearchTerm={setSearchTerm}
    />

    <div className="products">
      {filteredProducts.map((product) => (
        <ProductCard
          key={product.id}
          name={product.name}
          description={product.description}
          price={product.price}
        />
      ))}
    </div>
#
  </div>
);
}

export default ProductList;