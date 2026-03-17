import React from 'react';
import { FileText, Calendar } from 'lucide-react';

const InvoicePreview = ({ invoiceData }) => {
  const { invoiceNumber, customer, items, subtotal, tax, discount, totalAmount, paymentStatus, notes } = invoiceData;

  const getStatusColor = (status) => {
    return status === 'Paid' ? 'bg-green-500/20 text-green-400 border-green-500/50' : 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
  };

  return (
    <div className="bg-gray-800 p-4 md:p-8 rounded-lg shadow-xl border border-gray-700 max-w-4xl mx-auto my-4 md:my-8 print:shadow-none print:border-none print:bg-white print:text-black">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-6 sm:gap-0 justify-between items-start mb-6 md:mb-10 pb-6 md:pb-8 border-b border-gray-700 print:border-gray-300">
        <div>
          <h1 className="text-4xl font-extrabold text-cyan-400 tracking-tight flex items-center gap-3 print:text-cyan-600">
            <FileText size={36} />
            INVOICE
          </h1>
          <p className="text-gray-400 mt-2 text-sm font-medium">#{invoiceNumber}</p>
        </div>
        <div className="text-right">
          <div className="flex items-center justify-end gap-2 text-gray-400 mb-2">
            <Calendar size={16} />
            <span className="text-sm font-medium">{new Date().toLocaleDateString()}</span>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${getStatusColor(paymentStatus)} print:border`}>
            {paymentStatus}
          </span>
        </div>
      </div>

      {/* Bill To */}
      <div className="mb-8">
        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-3 print:text-gray-400">Bill To</h3>
        <div className="bg-gray-900 p-5 rounded-lg border border-gray-700 inline-block w-full md:w-auto md:min-w-[300px] print:bg-gray-50 print:border-gray-200">
          <p className="text-xl font-bold text-gray-100 mb-1 print:text-gray-900">{customer?.name || 'Client Name'}</p>
          <p className="text-gray-400 text-sm mb-1">{customer?.email || 'email@example.com'}</p>
          <p className="text-gray-400 text-sm mb-1">{customer?.phone || '+1 234 567 890'}</p>
          <p className="text-gray-400 text-sm">{customer?.address || 'Client Address'}</p>
        </div>
      </div>

      {/* Items Table */}
      <div className="mb-8 md:mb-10 overflow-x-auto">
        <table className="w-full min-w-[500px] text-left">
          <thead>
            <tr className="border-b-2 border-cyan-500/30 text-cyan-400 print:border-cyan-600/30 print:text-cyan-700">
              <th className="py-3 px-2 text-sm font-bold uppercase tracking-wider w-1/2">Description</th>
              <th className="py-3 px-2 text-sm font-bold uppercase tracking-wider text-center">Qty</th>
              <th className="py-3 px-2 text-sm font-bold uppercase tracking-wider text-right">Price</th>
              <th className="py-3 px-2 text-sm font-bold uppercase tracking-wider text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="text-gray-300 print:text-gray-700">
            {items?.map((item, index) => (
              <tr key={index} className="border-b border-gray-700/50 print:border-gray-200">
                <td className="py-4 px-2">{item.name}</td>
                <td className="py-4 px-2 text-center">{item.quantity}</td>
                <td className="py-4 px-2 text-right">${item.price?.toFixed(2)}</td>
                <td className="py-4 px-2 text-right font-medium text-gray-100 print:text-black">${item.total?.toFixed(2)}</td>
              </tr>
            ))}
            {(!items || items.length === 0) && (
              <tr>
                <td colSpan="4" className="py-8 text-center text-gray-500 italic">No items in the invoice</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Totals */}
      <div className="flex justify-end mb-10">
        <div className="w-full md:w-1/2 lg:w-1/3">
          <div className="bg-gray-900 rounded-lg p-5 border border-gray-700 print:bg-gray-50 print:border-gray-200">
            <div className="flex justify-between py-2 text-gray-400 text-sm">
              <span>Subtotal:</span>
              <span className="text-gray-200">${subtotal?.toFixed(2) || '0.00'}</span>
            </div>
            <div className="flex justify-between py-2 text-gray-400 text-sm">
              <span>Tax (%):</span>
              <span className="text-gray-200">{tax || 0}%</span>
            </div>
            <div className="flex justify-between py-2 text-gray-400 text-sm">
              <span>Discount ($):</span>
              <span className="text-gray-200">-${discount?.toFixed(2) || '0.00'}</span>
            </div>
            <div className="flex justify-between py-3 mt-2 border-t border-gray-700 text-lg font-bold text-cyan-400 print:border-gray-300 print:text-cyan-700">
              <span>Total:</span>
              <span>${totalAmount?.toFixed(2) || '0.00'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Notes */}
      {notes && (
        <div className="pt-6 border-t border-gray-700 print:border-gray-300">
          <h4 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-2 print:text-gray-400">Notes & Terms</h4>
          <p className="text-gray-400 text-sm whitespace-pre-wrap leading-relaxed">{notes}</p>
        </div>
      )}
    </div>
  );
};

export default InvoicePreview;
