import React from "react";
import ProductRow from "./ProductRow";

const ProductTable = ({ products }) => {
  return (
    <table
      style={{
        width: "100%",
        borderCollapse: "collapse",
        marginTop: "20px",
      }}
    >
      <thead>
        <tr style={{ backgroundColor: "#f2f2f2" }}>
          <th style={cellStyle}>Product ID</th>
          <th style={cellStyle}>Product Name</th>
          <th style={cellStyle}>Description</th>
          <th style={cellStyle}>Price (₹)</th>
          <th style={cellStyle}>Available Sizes</th>
        </tr>
      </thead>
      <tbody>
        {products.map((product) => (
          <ProductRow key={product.productId} product={product} />
        ))}
      </tbody>
    </table>
  );
};

const cellStyle = {
  border: "1px solid #ccc",
  padding: "10px",
  textAlign: "left",
};

export default ProductTable;
