import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./Home";
import Products from "./Products";
import About from "./About";
import Contact from "./Contact";
import Carts from "./Carts";
import Checkout from './Checkout';
import { CartProvider } from './CartContext';
function App() {
  return (
    <CartProvider>
    <Router>
      <Navbar />
       
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/carts" element={<Carts />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>
    </Router>
    </CartProvider>
  );
}

export default App;
