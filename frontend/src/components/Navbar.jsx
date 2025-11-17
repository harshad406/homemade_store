export default function Navbar() {
  return (
    <nav className="bg-white/70 backdrop-blur shadow p-4 flex justify-between items-center sticky top-0 z-50">
      <a href="/" className="text-2xl font-bold">
        Handmade Store
      </a>

      <div className="space-x-6 text-lg">
        <a href="/">Home</a>
        <a href="/products">Products</a>
        <a href="/cart">Cart</a>
        <a href="/login">Login</a>
      </div>
    </nav>
  );
}
