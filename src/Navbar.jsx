import { useState } from "react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex items-center justify-between">
      {/* Logo */}
      <h1 className="text-2xl font-bold">Mobile Store</h1>

      {/* Menu button (for mobile) */}
      <button
        className="lg:hidden text-3xl"
        onClick={() => setIsOpen(!isOpen)}
      >
        ☰
      </button>

      {/* Links */}
      <ul
        className={`${
          isOpen ? "block" : "hidden"
        } lg:flex lg:items-center lg:gap-8 absolute lg:static bg-blue-600 w-full lg:w-auto top-16 left-0 text-center lg:text-left`}
      >
        <li className="py-2 lg:py-0 hover:text-gray-300 cursor-pointer">Home</li>
        <li className="py-2 lg:py-0 hover:text-gray-300 cursor-pointer">Products</li>
        <li className="py-2 lg:py-0 hover:text-gray-300 cursor-pointer">About</li>
        <li className="py-2 lg:py-0 hover:text-gray-300 cursor-pointer">Contact</li>
      </ul>
    </nav>
  );
}

export default Navbar;
