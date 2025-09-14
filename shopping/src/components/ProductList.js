import React from "react";

function ProductList({ products, onAdd }) {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <div key={product.id} className="product-card">
          <h4>{product.name}</h4>
          <p>{product.price}</p>
          <button className="add-btn" onClick={() => onAdd(product)}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
