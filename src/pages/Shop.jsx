import ProductList from "../components/ProductList";

function Shop({products}){
    return(
        <main className="shop-page">
            <h1>Our Matcha Collection</h1>
            <p>Find your new favourite matcha essentials.</p>

            <ProductList products={products}/>
        </main>

    );
}
export default Shop;