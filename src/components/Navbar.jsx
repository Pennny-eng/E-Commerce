import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, Search, Menu, X } from "lucide-react";
import { useCart } from "../CartContext";

function Navbar() {
  const { cart } = useCart(); // ✅ use cart directly instead of getCartCount()
  const cartCount = cart.length;

  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery("");
    }
  };

  return (
    <nav className="bg-white text-black px-6 py-4 flex items-center justify-between shadow-md relative">
      {/* Logo */}
      <Link
        to="/"
        className="text-2xl font-extrabold text-blue-600 tracking-wide"
      >
        P<span className="text-gray-800">G</span>
      </Link>

      {/* Search bar */}
      <form
        onSubmit={handleSearch}
        className="hidden md:flex items-center bg-gray-100 rounded-full px-3 py-1 w-1/3"
      >
        <Search className="text-gray-500 w-5 h-5" />
        <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="bg-transparent outline-none px-2 w-full text-sm"
        />
      </form>

      {/* Icons */}
      <div className="flex items-center gap-4">
        {/* Cart Icon with count */}
        <Link to="/carts" className="relative">
          <ShoppingCart className="w-6 h-6 text-gray-700 hover:text-blue-600" />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </Link>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-3xl text-gray-700"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Dropdown Menu (Mobile) */}
      {isOpen && (
        <ul className="absolute top-16 left-0 w-full bg-white shadow-md text-center lg:hidden z-50">
          <li className="py-2 hover:bg-gray-100">
            <Link to="/">Home</Link>
          </li>
          <li className="py-2 hover:bg-gray-100">
            <Link to="/products">Products</Link>
          </li>
          <li className="py-2 hover:bg-gray-100">
            <Link to="/categories">Categories</Link>
          </li>
          <li className="py-2 hover:bg-gray-100">
            <Link to="/contact">Contact</Link>
          </li>
        </ul>
      )}

      {/* Desktop Menu */}
      <ul className="hidden lg:flex items-center gap-8">
        <li className="hover:text-blue-600">
          <Link to="/">Home</Link>
        </li>
        <li className="relative group py-2 hover:bg-gray-100">
          <Link to="/products">Products</Link>
          {/* Dropdown */}
          <ul className="absolute hidden group-hover:block bg-white shadow-md mt-2 rounded-lg text-left min-w-[150px]">
            <li className="px-4 py-2 hover:bg-gray-100">
              <Link to="/phones">Phones</Link>
            </li>
            <li className="px-4 py-2 hover:bg-gray-100">
              <Link to="/accessories">Laptops</Link>
            </li>
            <li className="px-4 py-2 hover:bg-gray-100">
              <Link to="/tablets">Tablets</Link>
            </li>
          </ul>
        </li>
        <li className="hover:text-blue-600">
          <Link to="/contact">Contact</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
