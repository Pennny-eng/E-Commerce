import { useCart } from "./CartContext";
import { Link } from "react-router-dom";

function Carts() {
  const { cart, removeFromCart, clearCart } = useCart();

  // Calculate total (converted price)
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold text-center mb-8">Your Cart 🛒</h1>

      {cart.length === 0 ? (
        <div className="text-center text-gray-600">
          <p>Your cart is empty.</p>
          <Link
            to="/products"
            className="text-blue-600 underline hover:text-blue-800"
          >
            Go back to shopping
          </Link>
        </div>
      ) : (
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-6">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between border-b border-gray-200 py-4"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 object-cover rounded-md"
                />
                <div>
                  <h2 className="font-semibold text-lg">{item.name}</h2>
                  
                  {/* ✅ Show currency dynamically */}
                  <p className="text-gray-500 text-sm">
                    {item.currency || "₦"}
                    {item.price.toLocaleString()} × {item.quantity}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <p className="font-semibold text-gray-700">
                  {item.currency || "₦"}
                  {(item.price * item.quantity).toLocaleString()}
                </p>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 text-sm hover:underline"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          {/* ✅ Total and Checkout */}
          <div className="mt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="text-xl font-semibold">
              Total: {cart[0]?.currency || "₦"}
              {total.toLocaleString()}
            </div>

            <div className="flex gap-3">
              <button
                onClick={clearCart}
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded-lg font-medium"
              >
                Clear Cart
              </button>

              <Link
                to="/checkout"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold"
              >
                Proceed to Checkout
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Carts;
