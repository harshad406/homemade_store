export default function Home() {
  return (
    <div className="p-6 text-center">
      <h1 className="text-5xl font-bold mb-4">Premium Handmade Products</h1>
      <p className="text-lg opacity-70 mb-6">
        Jewellery • Resin Art • Home Decor
      </p>

      <a
        href="/products"
        className="inline-block bg-black text-white px-6 py-3 rounded"
      >
        Shop Now
      </a>
    </div>
  );
}
