import { useState } from "react";
import ProductList from "../components/products/ProductList";
import { products } from "../data/products";

const Home = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">Our Products</h2>

      <input
        type="text"
        className="form-control mb-4"
        placeholder="Search for products..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <ProductList products={filtered} />
    </div>
  );
};

export default Home;