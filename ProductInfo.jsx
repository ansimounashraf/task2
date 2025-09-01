import React from 'react';

const ProductInfo = ({ products, onDelete }) => {
  return (
    <div>
      {products.length > 0 ? (
        <ul>
          {products.map(product => (
            <li key={product.id}>
              <strong>{product.name}</strong> - {product.price} EGP
              <button
                onClick={() => onDelete(product.id)}
                style={{ marginLeft: '10px', color: 'white', background: 'red' }}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p>No products available</p>
      )}
    </div>
  );
};

export default ProductInfo;