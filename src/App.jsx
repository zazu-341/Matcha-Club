import useProducts from './hooks/useProducts';
import { BrowserRouter,Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Shop from './pages/Shop';
import AdminPortal from './pages/AdminPortal';


function App() {
  const { products, setProducts } = useProducts();

  return (
    <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path="/shop" element={<Shop products={products}/>} />
      <Route
        path="/admin"
        element={
        <AdminPortal
        products={products}
        setProducts={setProducts}
    />
  }
/>
    </Routes>
    </BrowserRouter>
  );
}

export default App;
