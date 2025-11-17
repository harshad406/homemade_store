import { useEffect, useState } from "react";
import API from "../api/axiosConfig";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    API.get("/orders/my-orders").then((res) => setOrders(res.data));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">My Orders</h1>

      <div className="space-y-4">
        {orders.map((o) => (
          <div className="p-4 bg-white shadow rounded" key={o.id}>
            <p className="font-semibold">Order #{o.id}</p>
            <p>Total: ₹ {o.totalAmount}</p>
            <p>Status: {o.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
