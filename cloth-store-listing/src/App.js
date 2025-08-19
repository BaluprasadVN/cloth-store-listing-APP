import React from "react";
import ProductTable from "./components/ProductTable";
import NoProducts from "./components/NoProduct";

const App = () => {

  const products = [
    {
      productId: 101,
      productName: "T-Shirt",
      description: "Cotton material",
      price: 499,
      sizes: ["S", "M", "L", "XL"],
    },
    {
      productId: 102,
      productName: "Jeans",
      description: "Slim fit denim",
      price: 1299,
      sizes: ["M", "L", "XL"],
    },
    {
      productId: 103,
      productName: "Jacket",
      description: "Winter collection",
      price: 2499,
      sizes: ["L", "XL"],
    },
  ];

  return (
    <div style={{ margin: "30px", fontFamily: "Arial, sans-serif" }}>
      <h2>Cloth Store Listing</h2>
      {products.length === 0 ? <NoProducts /> : <ProductTable products={products} />}
    </div>
  );
};

export default App;
