import { PaystackButton } from 'react-paystack';
import { useCart } from './CartContext';

export default function Checkout() {
  const { cart, clearCart } = useCart();
  
  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const publicKey = "pk_test_02c6a592c3b50d02dd480d7387ef2b0344e86251";
  const email = "customer@email.com"; 
  const amount = totalAmount * 100; 

  const componentProps = {
    email,
    amount,
    metadata: { cart },
    publicKey,
    text: "Pay Now 💳",
    onSuccess: () => {
      alert("Payment successful! 🎉");
      clearCart();
    },
    onClose: () => alert("Payment canceled!"),
  };

  const currency = "₦"; // because I'm using Naira in the cart

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-gray-50">
      <h1 className="text-3xl font-bold mb-4">Checkout</h1>

      {/* ✅ Format with commas */}
      <p className="text-lg mb-6">
        Total Amount: {currency}
        {totalAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
      </p>

      <PaystackButton
        {...componentProps}
        className="bg-green-600 hover:bg-green-700 text-black px-6 py-3 rounded-lg shadow-md"
      />
    </div>
  );
}
