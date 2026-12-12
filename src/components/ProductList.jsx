import { useState } from "react";
import ProductCard from "./ProductCard";
import SearchBar from "./SearchBar";

import matchaPowder from "../assets/MatchaPowder.jpg";
import bambooWhisk from "../assets/BambooWhisk.jpg";
import matchaBowl from "../assets/MatchaBowl.jpg";
import scoop from "../assets/scoop.jpg";
import frother from "../assets/HandheldFrother.jpg";
import straws from "../assets/BentGlassstraws.jpg";
import tumbler from "../assets/tumbler.jpg";
import matchaKit from "../assets/matchakit.jpg";



function ProductList({products}){
    const[searchTerm,setSearchTerm] = useState("");

    
    const productImages ={
      "1": matchaPowder,
      "2": bambooWhisk,
      "3": matchaBowl,
      "4": scoop,
      "5": frother,
      "6": straws,
      "7": tumbler,
      "8": matchaKit
    };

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
          image={productImages[product.id]}
        />
      ))}
    </div>

  </div>
);
}

export default ProductList;