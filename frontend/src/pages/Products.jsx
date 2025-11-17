import { useEffect, useState } from "react";
import API from "../api/axiosConfig";

export default function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    API.get("/products").then((res) => setProducts(res.data));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Products</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((p) => (
          <a
            key={p.id}
            href={`/product/${p.id}`}
            className="bg-white p-3 rounded shadow hover:scale-105 transition"
          >
            <img
              src={p.image}
              alt=""
              className="w-full h-40 object-cover rounded"
            />
            <h2 className="font-semibold mt-2">{p.name}</h2>
            <p className="opacity-70">₹ {p.price}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
