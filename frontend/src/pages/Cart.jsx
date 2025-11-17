import { useEffect, useState } from "react";

export default function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    setCart(JSON.parse(localStorage.getItem("cart") || "[]"));
  }, []);

  const updateCart = (c) => {
    setCart(c);
    localStorage.setItem("cart", JSON.stringify(c));
  };

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-semibold mb-4">Your Cart</h1>

      {cart.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex items-center bg-white p-4 shadow rounded mb-3"
            >
              <img
                src={item.image}
                className="w-20 h-20 rounded object-cover"
                alt=""
              />
              <div className="ml-4 flex-1">
                <h2 className="font-semibold">{item.name}</h2>
                <p>₹ {item.price}</p>
              </div>

              <button
                className="px-3 py-1 bg-red-500 text-white rounded"
                onClick={() =>
                  updateCart(cart.filter((i) => i.id !== item.id))
                }
              >
                Remove
              </button>
            </div>
          ))}

          <h2 className="text-xl font-bold mt-4">Total: ₹ {total}</h2>

          <a
            href="/checkout"
            className="mt-4 inline-block bg-black text-white px-6 py-2 rounded"
          >
            Checkout
          </a>
        </>
      )}
    </div>
  );
}
