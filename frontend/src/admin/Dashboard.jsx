export default function Dashboard() {
  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold mb-4">Admin Panel</h1>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        <a href="/admin/add-product" className="p-6 bg-white shadow rounded">
          Add Product
        </a>
        <a href="/admin/manage-products" className="p-6 bg-white shadow rounded">
          Manage Products
        </a>
        <a href="/admin/orders" className="p-6 bg-white shadow rounded">
          View Orders
        </a>
      </div>
    </div>
  );
}
