import { useState } from "react";

function EditProductForm({product, onUpdate}){
    
    const[name, setName] = useState(product.name);
    const[description, setDescription] = useState(product.description);
    const[price, setPrice] = useState(product.price.replace('$',""));

const handleSubmit =async(event) =>{
    event.preventDefault();

    const updatedProduct ={
        ...product,
        name,
        description,
        price: `$${price}`
    };

    try{
        const response = await fetch(
            `http://localhost:6001/products/${product.id}`,
            {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(updatedProduct)
            }
        );

        const savedProduct = await response.json();

        onUpdate(savedProduct);

    } catch (error) {
        console.error('Error updating product:', error);
    }
};

    return(
        <form onSubmit={handleSubmit}>
            <h3>Edit {product.name}</h3>

            <input
            type="text"
            value={name}
            onChange={(event)=> setName(event.target.value)}
            />

            <input
            type="text"
            value={description}
            onChange={(event)=> setDescription(event.target.value)}
            />

            <input
            type="number"
            value={price}
            onChange={(event)=> setPrice(event.target.value)}
            />

            <button type="submit">Save Changes</button>
        </form>
    );
}

export default EditProductForm;