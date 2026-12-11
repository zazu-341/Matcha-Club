import {useState} from 'react';

function ProductForm({products, setProducts}){

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');

    const handleSubmit = async(event) =>{
    event.preventDefault();

    const newProduct ={
    name,
    description,
    price: `$${price}`
  };

    try {
        const response=await fetch('http://localhost:6001/products', {
      method:'POST',
      headers:{
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(newProduct)
    });

        const savedProduct =await response.json();

        setProducts(currentProducts => [...currentProducts, savedProduct]);

        setName('');
        setDescription('');
        setPrice('');

        }  catch (error) {
        console.error('errror adding product:', error);
  }
};

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add a New Product</h2>

      <input
        type="text"
        placeholder="Product name"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />

      <input
        type="text"
        placeholder="Product description"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      />

      <input
        type="number"
        placeholder="Product price"
        value={price}
        onChange={(event) => setPrice(event.target.value)}
      />
      <button type="submit">Add Product</button>
    </form>
  );
}

export default ProductForm;