import React from "react";

const ProductRow = ({ product }) => {
  return (
    <tr>
      <td style={cellStyle}>{product.productId}</td>
      <td style={cellStyle}>{product.productName}</td>
      <td style={cellStyle}>{product.description}</td>
      <td style={{ ...cellStyle, textAlign: "right" }}>₹{product.price}</td>
      <td style={cellStyle}>{product.sizes.join(", ")}</td>
    </tr>
  );
};

const cellStyle = {
  border: "1px solid #ccc",
  padding: "10px",
  textAlign: "left",
};

export default ProductRow;
