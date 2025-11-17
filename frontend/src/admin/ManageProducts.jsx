import { useEffect, useState } from "react";
import API from "../api/axiosConfig";

export default function ManageProducts() {
  const [products, setProducts] = useState([]);

  const load = () => {
    API.get("/admin/products").then((r) => setProducts(r.data));
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (id) => {
    await API.delete(`/admin/product/${id}`);
    load();
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Manage Products</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((p) => (
          <div key={p.id} className="bg-white p-3 shadow rounded">
            <img
              src={p.image}
              className="w-full h-40 object-cover rounded"
              alt=""
            />
            <h2 className="font-semibold mt-2">{p.name}</h2>
            <p>₹ {p.price}</p>

            <button
              onClick={() => remove(p.id)}
              className="bg-red-500 text-white w-full mt-3 py-1 rounded"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
