import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home">
      <h1>Handmade Artefacts</h1>
      <p>Jewellery • Home Decor • Resin Art</p>
      <Link to="/products" className="btn">Shop Now</Link>
    </div>
  );
}
