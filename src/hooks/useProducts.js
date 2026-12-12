import { useState, useEffect } from 'react';

function useProducts(){
  const [products, setProducts] = useState([]);

  useEffect(() =>{
    fetch('https://matchaclup-api.onrender.com/products')
      .then(response =>response.json())
      .then(data =>setProducts(data))
      .catch(error => console.error('Error fetching products:', error));
  }, []);

  return {products, setProducts};
}

export default useProducts;