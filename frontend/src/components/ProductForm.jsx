import React, { useState } from 'react';
import { Plus } from 'lucide-react';

const ProductForm = ({ onAddProduct }) => {
  const [product, setProduct] = useState({ name: '', quantity: 1, price: 0 });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!product.name || product.quantity <= 0 || product.price < 0) return;
    
    onAddProduct({
      ...product,
      quantity: Number(product.quantity),
      price: Number(product.price),
      total: Number(product.quantity) * Number(product.price)
    });
    setProduct({ name: '', quantity: 1, price: 0 });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-gray-800 p-4 md:p-6 rounded-lg shadow-lg border border-gray-700 mb-6 flex flex-col md:flex-row gap-4 items-start md:items-end">
      <div className="flex-1 w-full relative">
        <label className="block text-gray-400 text-sm font-bold mb-2">Item Name</label>
        <input
          type="text"
          value={product.name}
          onChange={(e) => setProduct({ ...product, name: e.target.value })}
          className="w-full bg-gray-900 text-gray-100 border border-gray-700 rounded py-2 px-3 focus:outline-none focus:border-cyan-500 transition-colors"
          placeholder="e.g. Web Design Service"
          required
        />
      </div>
      <div className="w-full md:w-32">
        <label className="block text-gray-400 text-sm font-bold mb-2">Qty</label>
        <input
          type="number"
          min="1"
          value={product.quantity}
          onChange={(e) => setProduct({ ...product, quantity: e.target.value })}
          className="w-full bg-gray-900 text-gray-100 border border-gray-700 rounded py-2 px-3 focus:outline-none focus:border-cyan-500 transition-colors"
          required
        />
      </div>
      <div className="w-full md:w-32">
        <label className="block text-gray-400 text-sm font-bold mb-2">Price ($)</label>
        <input
          type="number"
          min="0"
          step="0.01"
          value={product.price}
          onChange={(e) => setProduct({ ...product, price: e.target.value })}
          className="w-full bg-gray-900 text-gray-100 border border-gray-700 rounded py-2 px-3 focus:outline-none focus:border-cyan-500 transition-colors"
          required
        />
      </div>
      <button
        type="submit"
        className="w-full md:w-auto bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 px-4 rounded transition-colors flex items-center justify-center gap-2 h-[42px]"
      >
        <Plus size={18} /> Add
      </button>
    </form>
  );
};

export default ProductForm;
