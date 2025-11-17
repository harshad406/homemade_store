import { useEffect, useState } from "react";
import API from "../api/axiosConfig";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    API.get("/admin/orders").then((res) => setOrders(res.data));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">All Orders</h1>

      <div className="space-y-4">
        {orders.map((o) => (
          <div key={o.id} className="p-4 bg-white rounded shadow">
            <p className="font-semibold">Order #{o.id}</p>
            <p>Total: ₹ {o.totalAmount}</p>
            <p>Status: {o.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
