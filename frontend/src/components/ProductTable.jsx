import React from 'react';
import { Trash2 } from 'lucide-react';

const ProductTable = ({ products, onRemoveProduct }) => {
  return (
    <div className="bg-gray-800 rounded-lg shadow-lg border border-gray-700 overflow-hidden mb-6">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[500px] text-left text-gray-300">
          <thead className="bg-gray-900 text-cyan-400">
            <tr>
              <th className="py-3 px-4 font-semibold text-sm w-1/2">Item Name</th>
              <th className="py-3 px-4 font-semibold text-sm">Qty</th>
              <th className="py-3 px-4 font-semibold text-sm">Price</th>
              <th className="py-3 px-4 font-semibold text-sm">Total</th>
              <th className="py-3 px-4 text-center font-semibold text-sm">Action</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan="5" className="py-8 text-center text-gray-500 italic">
                  No items added yet.
                </td>
              </tr>
            ) : (
              products.map((item, index) => (
                <tr key={index} className="border-b border-gray-700 hover:bg-gray-750 transition-colors">
                  <td className="py-3 px-4">{item.name}</td>
                  <td className="py-3 px-4">{item.quantity}</td>
                  <td className="py-3 px-4">${item.price.toFixed(2)}</td>
                  <td className="py-3 px-4 text-cyan-300 font-medium">${item.total.toFixed(2)}</td>
                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={() => onRemoveProduct(index)}
                      className="text-red-400 hover:text-red-300 transition-colors bg-red-400/10 hover:bg-red-400/20 p-2 rounded-full"
                      title="Remove Item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductTable;
