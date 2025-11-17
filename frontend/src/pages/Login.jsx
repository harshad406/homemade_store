import { useState } from "react";
import API from "../api/axiosConfig";

export default function Login() {
  const [data, setData] = useState({ email: "", password: "" });

  const login = async () => {
    try {
      const res = await API.post("/auth/login", data);
      localStorage.setItem("token", res.data.token);
      window.location.href = "/";
    } catch {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Login</h1>

      <input
        type="email"
        placeholder="Email"
        className="p-3 border rounded w-full mb-3"
        onChange={(e) => setData({ ...data, email: e.target.value })}
      />

      <input
        type="password"
        placeholder="Password"
        className="p-3 border rounded w-full mb-3"
        onChange={(e) => setData({ ...data, password: e.target.value })}
      />

      <button
        onClick={login}
        className="bg-black text-white w-full py-3 rounded"
      >
        Login
      </button>
    </div>
  );
}
