import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axiosConfig";

export default function ProductDetails() {
  const { id } = useParams();
  const [p, setP] = useState(null);

  useEffect(() => {
    API.get(`/products/${id}`).then((res) => setP(res.data));
  }, [id]);

  if (!p) return <div className="p-6">Loading...</div>;

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    cart.push({ ...p, qty: 1 });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart!");
  };

  return (
    <div className="p-6">
      <img src={p.image} className="w-full max-w-md rounded shadow" alt="" />

      <h1 className="text-3xl font-bold mt-4">{p.name}</h1>
      <p className="opacity-70 mt-2">{p.description}</p>

      <h2 className="text-2xl font-semibold mt-4">₹ {p.price}</h2>

      <button
        onClick={addToCart}
        className="mt-4 px-6 py-2 bg-black text-white rounded"
      >
        Add to Cart
      </button>
    </div>
  );
}
