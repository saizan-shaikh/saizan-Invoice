import React, { useState, useEffect } from 'react';
import CustomerForm from '../components/CustomerForm';
import ProductForm from '../components/ProductForm';
import ProductTable from '../components/ProductTable';
import InvoicePreview from '../components/InvoicePreview';
import { createInvoice } from '../services/api';

const CreateInvoicePage = () => {
  const [customer, setCustomer] = useState({ name: '', address: '', phone: '', email: '' });
  const [items, setItems] = useState([]);
  const [tax, setTax] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [notes, setNotes] = useState('');
  const [paymentStatus, setPaymentStatus] = useState('Unpaid');
  const [loading, setLoading] = useState(false);
  
  // Computed values
  const subtotal = items.reduce((sum, item) => sum + item.total, 0);
  const taxAmount = (subtotal * (Number(tax) || 0)) / 100;
  const totalAmount = subtotal + taxAmount - (Number(discount) || 0);
  
  const [invoiceNumber] = useState(`INV-${Math.floor(Date.now() / 1000)}`);

  const handleAddItem = (item) => {
    setItems([...items, item]);
  };

  const handleRemoveItem = (index) => {
    const newItems = [...items];
    newItems.splice(index, 1);
    setItems(newItems);
  };

  const currentInvoiceData = {
    invoiceNumber,
    customer,
    items,
    subtotal,
    tax: Number(tax),
    discount: Number(discount),
    totalAmount,
    paymentStatus,
    notes
  };

  const handleSaveInvoice = async () => {
    if (!customer.name || items.length === 0) {
      alert('Please fill customer details and add at least one item.');
      return;
    }
    
    setLoading(true);
    try {
      await createInvoice(currentInvoiceData);
      alert('Invoice created successfully!');
      // Reset form or redirect (could add react-router navigation here)
      window.location.href = '/list';
    } catch (error) {
      console.error('Error saving invoice:', error);
      alert('Failed to save invoice. Ensure backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto grid xl:grid-cols-2 gap-8">
        
        {/* Left Column: Forms */}
        <div className="space-y-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold text-cyan-400">Create Invoice</h1>
            <span className="bg-gray-800 text-gray-300 py-1 px-3 rounded-full text-sm font-mono border border-gray-700">
              {invoiceNumber}
            </span>
          </div>

          <CustomerForm customer={customer} setCustomer={setCustomer} />
          
          <ProductForm onAddProduct={handleAddItem} />
          <ProductTable products={items} onRemoveProduct={handleRemoveItem} />

          {/* Invoice Summary Controls */}
          <div className="bg-gray-800 p-4 md:p-6 rounded-lg shadow-lg border border-gray-700 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-gray-400 text-sm font-bold mb-2">Tax Rate (%)</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={tax}
                  onChange={(e) => setTax(e.target.value)}
                  className="w-full bg-gray-900 text-gray-100 border border-gray-700 rounded py-2 px-3 focus:outline-none focus:border-cyan-500"
                />
              </div>
              <div>
                <label className="block text-gray-400 text-sm font-bold mb-2">Discount ($)</label>
                <input
                  type="number"
                  min="0"
                  value={discount}
                  onChange={(e) => setDiscount(e.target.value)}
                  className="w-full bg-gray-900 text-gray-100 border border-gray-700 rounded py-2 px-3 focus:outline-none focus:border-cyan-500"
                />
              </div>
              <div>
                <label className="block text-gray-400 text-sm font-bold mb-2">Payment Status</label>
                <select
                  value={paymentStatus}
                  onChange={(e) => setPaymentStatus(e.target.value)}
                  className="w-full bg-gray-900 text-gray-100 border border-gray-700 rounded py-2 px-3 focus:outline-none focus:border-cyan-500"
                >
                  <option value="Unpaid">Unpaid</option>
                  <option value="Paid">Paid</option>
                </select>
              </div>
            </div>
            
            <div>
              <label className="block text-gray-400 text-sm font-bold mb-2">Notes & Terms</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full h-32 bg-gray-900 text-gray-100 border border-gray-700 rounded py-2 px-3 focus:outline-none focus:border-cyan-500 resize-none"
                placeholder="Thank you for your business..."
              />
            </div>
          </div>

          <button
            onClick={handleSaveInvoice}
            disabled={loading}
            className={`w-full py-4 rounded-lg font-bold text-lg transition-all shadow-lg ${
              loading ? 'bg-gray-600 text-gray-400 cursor-not-allowed' : 'bg-cyan-600 hover:bg-cyan-500 text-white hover:shadow-cyan-500/25'
            }`}
          >
            {loading ? 'Saving...' : 'Save Invoice'}
          </button>
        </div>

        {/* Right Column: Live Preview */}
        <div className="xl:sticky top-8 h-fit">
          <div className="bg-gray-800 p-4 rounded-t-lg border border-gray-700 border-b-0 flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-200">Live Preview</h2>
            <button 
              onClick={() => window.print()}
              className="text-cyan-400 hover:text-cyan-300 text-sm font-medium transition-colors"
            >
              Print Preview
            </button>
          </div>
          <div className="bg-gray-900 border border-gray-700 rounded-b-lg overflow-y-auto max-h-[85vh] p-2 custom-scrollbar">
            <InvoicePreview invoiceData={currentInvoiceData} />
          </div>
        </div>

      </div>
    </div>
  );
};

export default CreateInvoicePage;
