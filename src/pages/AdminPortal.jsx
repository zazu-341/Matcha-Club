import ProductForm from "../components/ProductForm";
import EditProductForm from '../components/EditProductForm';

function AdminPortal({products, setProducts}){
    return(
        <main className="admin-page">
            <h1>Matcha Club Admin</h1>
            <p>Manage you products and store inventorry here.</p>

            <ProductForm
                products={products}
                setProducts={setProducts}
            />
    

  <h2>Edit Existing Products</h2>

  <div className="edit-products">
    {products.map((product)=>(
      <EditProductForm
        key={product.id}
        product={product}
        onUpdate={(updatedProduct)=>{
          setProducts(
            products.map((item)=>
              item.id === updatedProduct.id ? updatedProduct :item
            )
          );
        }}
      />
    ))}
  </div>

        </main>
    );
}
export default AdminPortal;