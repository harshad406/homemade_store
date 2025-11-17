import { useState } from "react";
import API from "../api/axiosConfig";

export default function AddProduct() {
  const [data, setData] = useState({
    name: "",
    price: "",
    category: "",
    description: "",
  });
  const [image, setImage] = useState(null);

  const uploadImage = async () => {
    const form = new FormData();
    form.append("image", image);

    const res = await API.post("/upload", form, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    return res.data.url;
  };

  const submit = async () => {
    try {
      const url = await uploadImage();

      await API.post("/admin/add-product", {
        ...data,
        image: url,
      });

      alert("Product added");
      window.location.href = "/admin";
    } catch {
      alert("Failed");
    }
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-3xl font-bold mb-6">Add Product</h1>

      <input
        type="text"
        placeholder="Name"
        className="p-3 border w-full mb-3 rounded"
        onChange={(e) => setData({ ...data, name: e.target.value })}
      />

      <input
        type="number"
        placeholder="Price"
        className="p-3 border w-full mb-3 rounded"
        onChange={(e) => setData({ ...data, price: e.target.value })}
      />

      <input
        type="text"
        placeholder="Category"
        className="p-3 border w-full mb-3 rounded"
        onChange={(e) => setData({ ...data, category: e.target.value })}
      />

      <textarea
        placeholder="Description"
        className="p-3 border w-full mb-3 rounded"
        onChange={(e) => setData({ ...data, description: e.target.value })}
      ></textarea>

      <input
        type="file"
        className="mb-3"
        onChange={(e) => setImage(e.target.files[0])}
      />

      <button
        className="bg-black text-white w-full py-3 rounded"
        onClick={submit}
      >
        Add Product
      </button>
    </div>
  );
}
