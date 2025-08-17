import React, { useState } from "react";
import ProductForm from "../components/ProductForm";
import ProductTable from "../components/ProductTable";

function AdminPage() {
  const [products, setProducts] = useState([
    { id: 1, name: "Laptop", category: "Electronics", price: 1200.5 },
    { id: 2, name: "Mobile", category: "Electronics", price: 12900.5 }
  ]);

  const addProduct = (newProduct) => {
    setProducts([
      ...products,
      { ...newProduct, id: products.length + 1, price: Number(newProduct.price) }
    ]);
  };

  const deleteProduct = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div className="page-container">
      <div className="page-content">
        <h1 className="title">Admin Dashboard</h1>
        <ProductForm onSubmit={addProduct} />
        <ProductTable products={products} isAdmin={true} onDelete={deleteProduct} />
      </div>
    </div>
  );
}

export default AdminPage;
