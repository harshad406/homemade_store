import { useState } from "react";
import API from "../api/axiosConfig";

export default function Register() {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const register = async () => {
    try {
      await API.post("/auth/register", data);
      alert("Registered successfully");
      window.location.href = "/login";
    } catch {
      alert("Email already exists");
    }
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Register</h1>

      <input
        type="text"
        placeholder="Name"
        className="p-3 border rounded w-full mb-3"
        onChange={(e) => setData({ ...data, name: e.target.value })}
      />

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
        onClick={register}
        className="bg-black text-white w-full py-3 rounded"
      >
        Register
      </button>
    </div>
  );
}
