import React, { useState } from "react";
import ProductTable from "../components/ProductTable";

function HomePage() {
  const [filters, setFilters] = useState({ name: "", category: "", price: "" });

  // Mock data
  const products = [
    { id: 1, name: "Laptop", category: "Electronics", price: 1200.5 },
    { id: 2, name: "Mobile", category: "Electronics", price: 12900.5 }
  ];

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const filteredProducts = products.filter((p) => {
    return (
      (filters.name === "" ||
        p.name.toLowerCase().includes(filters.name.toLowerCase())) &&
      (filters.category === "" ||
        p.category.toLowerCase().includes(filters.category.toLowerCase())) &&
      (filters.price === "" || p.price === Number(filters.price))
    );
  });

  return (
    <div className="page-container">
      <div className="page-content">
        <h1 className="title">Product Catalog</h1>

        <form className="search-form">
          <input
            type="text"
            name="name"
            placeholder="Search by Name"
            value={filters.name}
            onChange={handleChange}
          />
          <input
            type="text"
            name="category"
            placeholder="Search by Category"
            value={filters.category}
            onChange={handleChange}
          />
          <input
            type="number"
            name="price"
            placeholder="Search by Price"
            value={filters.price}
            onChange={handleChange}
          />
        </form>

        <ProductTable products={filteredProducts} />
      </div>
    </div>
  );
}

export default HomePage;
