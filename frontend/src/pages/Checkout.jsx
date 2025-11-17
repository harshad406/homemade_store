import { useState, useEffect } from "react";
import API from "../api/axiosConfig";

export default function Checkout() {
  const [cart, setCart] = useState([]);
  const [address, setAddress] = useState("");

  useEffect(() => {
    setCart(JSON.parse(localStorage.getItem("cart") || "[]"));
  }, []);

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  const placeOrder = async () => {
    try {
      await API.post("/orders", {
        items: cart,
        totalAmount: total,
        address
      });

      localStorage.removeItem("cart");
      alert("Order placed successfully!");
      window.location.href = "/orders";
    } catch {
      alert("Login required");
    }
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-3xl font-bold mb-4">Checkout</h1>

      <textarea
        placeholder="Delivery Address"
        className="w-full p-3 border rounded mb-4"
        onChange={(e) => setAddress(e.target.value)}
      ></textarea>

      <div className="font-bold text-xl mb-4">
        Total: ₹ {total}
      </div>

      <button
        onClick={placeOrder}
        className="w-full py-3 bg-black text-white rounded"
      >
        Place Order
      </button>
    </div>
  );
}
