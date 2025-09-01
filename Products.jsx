import React, { useState } from 'react';
import ProductInfo from './ProductInfo';
import { deleteProduct } from './ProductUtils';

const Products = () => {
  const [products, setProducts] = useState([
    { id: 1, name: 'Laptop', price: 15000 },
    { id: 2, name: 'Smartphone', price: 8000 },
    { id: 3, name: 'Headphones', price: 1200 },
  ]);

  const handleDelete = (id) => {
    const updatedProducts = deleteProduct(products, id);
    setProducts(updatedProducts);
  };

  return (
    <div>
      <h2>Products List</h2>
      <ProductInfo products={products} onDelete={handleDelete} />
    </div>
  );
};

export default Products;